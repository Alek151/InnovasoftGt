// Worker de www.innovasoftgt.com: sirve el sitio y recibe el formulario de contacto.
const DESTINO = "contacto@innovasoftgt.com";
const REMITENTE = { email: "formulario@avisos.innovasoftgt.com", name: "Sitio INNOVASOFT GT" };
const INTERESES = ["Nexo", "Plataforma Chat", "Software a la medida", "Otro"];
const LIMITES = { nombre: 100, empresa: 120, correo: 160, telefono: 30, mensaje: 3000 };
const MAX_BYTES = 16 * 1024;

const json = (cuerpo, status = 200) =>
  Response.json(cuerpo, { status, headers: { "cache-control": "no-store" } });

function limpiar(valor, campo) {
  let texto = typeof valor === "string" ? valor.normalize("NFC") : "";
  // Solo el mensaje conserva saltos de línea; el resto de controles se quita.
  texto = campo === "mensaje"
    ? texto.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ")
    : texto.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ");
  return texto.trim();
}

export function validar(datos) {
  const limpio = {};
  const errores = [];
  for (const campo of Object.keys(LIMITES)) {
    limpio[campo] = limpiar(datos[campo], campo);
    if (limpio[campo].length > LIMITES[campo]) errores.push(campo);
  }
  if (limpio.nombre.length < 2) errores.push("nombre");
  if (!/^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"().]{2,}$/.test(limpio.correo)) errores.push("correo");
  if (limpio.telefono && !/^[0-9+()\-. ]{6,30}$/.test(limpio.telefono)) errores.push("telefono");
  if (limpio.mensaje.length < 5) errores.push("mensaje");
  limpio.interes = INTERESES.includes(datos.interes) ? datos.interes : "Otro";
  limpio.idioma = datos.idioma === "en" ? "en" : "es";
  return { limpio, errores: [...new Set(errores)] };
}

async function avisar(env, s) {
  try {
    await env.EMAIL.send({
      from: REMITENTE,
      to: DESTINO,
      replyTo: s.correo,
      subject: `Solicitud #${s.id}: ${s.interes} · ${s.empresa || s.nombre}`,
      text: [
        `Interés: ${s.interes}`,
        `Nombre: ${s.nombre}`,
        `Empresa: ${s.empresa || "-"}`,
        `Correo: ${s.correo}`,
        `Teléfono: ${s.telefono || "-"}`,
        `Idioma: ${s.idioma === "en" ? "inglés" : "español"}`,
        "",
        s.mensaje,
        "",
        "Al responder este correo le contestas directamente a la persona.",
      ].join("\n"),
    });
    await env.DB.prepare("UPDATE solicitudes SET avisado_en = strftime('%Y-%m-%dT%H:%M:%SZ', 'now') WHERE id = ?").bind(s.id).run();
  } catch (error) {
    // La solicitud ya está guardada; la tarea programada vuelve a intentar el aviso.
    console.error("No se pudo avisar de la solicitud", s.id, error?.code ?? error?.name, error?.message);
  }
}

async function recibir(request, env, ctx) {
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { allow: "POST" } });
  }
  if (request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "origen" }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return json({ error: "formato" }, 415);
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return json({ error: "tamano" }, 413);

  const { success } = await env.LIMITE.limit({ key: request.headers.get("cf-connecting-ip") ?? "local" });
  if (!success) return json({ error: "limite" }, 429);

  let datos;
  try {
    const texto = await request.text();
    if (texto.length > MAX_BYTES) return json({ error: "tamano" }, 413);
    datos = JSON.parse(texto);
  } catch {
    return json({ error: "formato" }, 400);
  }
  if (!datos || typeof datos !== "object") return json({ error: "formato" }, 400);

  // Campo invisible para las personas: si viene lleno, lo llenó un robot.
  if (datos.sitio_web) return json({ ok: true });

  const { limpio, errores } = validar(datos);
  if (errores.length) return json({ error: "campos", campos: errores }, 422);

  let fila;
  try {
    fila = await env.DB.prepare(
      "INSERT INTO solicitudes (nombre, empresa, correo, telefono, interes, mensaje, idioma) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id"
    ).bind(limpio.nombre, limpio.empresa, limpio.correo, limpio.telefono, limpio.interes, limpio.mensaje, limpio.idioma).first();
  } catch (error) {
    console.error("No se pudo guardar la solicitud", error?.message);
    return json({ error: "servidor" }, 500);
  }
  ctx.waitUntil(avisar(env, { ...limpio, id: fila.id }));
  return json({ ok: true }, 201);
}

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname === "/api/contacto") return recibir(request, env, ctx);
    return env.ASSETS.fetch(request);
  },

  // Cada hora reintenta los avisos que no salieron. Espera 5 minutos para no duplicar uno en curso.
  async scheduled(_evento, env) {
    const { results } = await env.DB.prepare(
      "SELECT * FROM solicitudes WHERE avisado_en IS NULL AND creada_en < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-5 minutes') ORDER BY id LIMIT 20"
    ).all();
    for (const solicitud of results) await avisar(env, solicitud);
  },
};
