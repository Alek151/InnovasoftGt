# INNOVASOFT GT

Repositorio oficial del sitio corporativo de INNOVASOFT GT.

## Desarrollo local

```bash
npm install
npm run lint
npm run build
```

La version compilada se genera en `dist/`.

## Publicación

Sitio: https://www.innovasoftgt.com

Este repo publica solo el Worker `innovasoftgt` de Cloudflare, desde la rama `main`.
La landing de Nómada vive en otro repo, `landing-nomada`.

## Formulario de contacto

`server/index.js` recibe `POST /api/contacto`, guarda la solicitud en la base D1 `innovasoft-contactos`
y avisa por correo a contacto@innovasoftgt.com desde `avisos.innovasoftgt.com`.
Si el aviso falla, la solicitud queda guardada y se reintenta cada hora.

Probarlo en local, con una base local y sin enviar correos reales:

```bash
npm run build
npx wrangler d1 migrations apply innovasoft-contactos --local
npx wrangler dev
```

Ver las últimas solicitudes reales:

```bash
npx wrangler d1 execute innovasoft-contactos --remote --command "SELECT * FROM solicitudes ORDER BY id DESC LIMIT 20"
```
