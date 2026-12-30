// Formulario de contacto compartido por la portada, Plataforma Chat y Nexo.
(function () {
  "use strict";
  var form = document.querySelector("[data-contact-form]");
  if (!form) return;
  var status = form.querySelector("[data-form-status]");
  var button = form.querySelector("button[type=submit]");
  var textos = {
    es: {
      enviando: "Enviando…",
      ok: "¡Gracias! Recibimos tu solicitud y te responderemos por correo.",
      campos: "Revisa los campos marcados.",
      limite: "Hiciste varios envíos seguidos. Espera un minuto e inténtalo de nuevo.",
      falla: "No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos a contacto@innovasoftgt.com."
    },
    en: {
      enviando: "Sending…",
      ok: "Thank you! We received your request and will reply by email.",
      campos: "Please check the highlighted fields.",
      limite: "Too many attempts. Wait a minute and try again.",
      falla: "We couldn't send your request. Try again or write to contacto@innovasoftgt.com."
    }
  };
  var idioma = function () { return document.documentElement.lang.slice(0, 2) === "en" ? "en" : "es"; };

  function avisar(clave, tipo) {
    status.textContent = clave ? textos[idioma()][clave] : "";
    status.dataset.kind = tipo || "";
  }
  function marcar(campos) {
    ["nombre", "empresa", "correo", "telefono", "mensaje"].forEach(function (n) {
      var campo = form.elements[n];
      if (campos.indexOf(n) >= 0) campo.setAttribute("aria-invalid", "true");
      else campo.removeAttribute("aria-invalid");
    });
    if (campos.length) form.elements[campos[0]].focus();
  }

  // Los botones de un producto dejan elegido ese producto en el formulario.
  document.querySelectorAll("[data-interes]").forEach(function (enlace) {
    enlace.addEventListener("click", function () { form.elements.interes.value = enlace.dataset.interes; });
  });

  form.addEventListener("input", function (e) { e.target.removeAttribute("aria-invalid"); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (button.disabled) return;
    var datos = Object.fromEntries(new FormData(form));
    datos.idioma = idioma();
    button.disabled = true;
    marcar([]);
    avisar("enviando");
    fetch("/api/contacto", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(datos)
    }).then(function (r) {
      return r.json().then(function (cuerpo) {
        if (r.ok && cuerpo.ok) {
          form.reset();
          avisar("ok", "ok");
        } else if (r.status === 422) {
          avisar("campos", "error");
          marcar(cuerpo.campos);
        } else {
          avisar(r.status === 429 ? "limite" : "falla", "error");
        }
      });
    }).catch(function () {
      avisar("falla", "error");
    }).finally(function () {
      button.disabled = false;
    });
  });
})();
