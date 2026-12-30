CREATE TABLE solicitudes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creada_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  nombre TEXT NOT NULL,
  empresa TEXT NOT NULL DEFAULT '',
  correo TEXT NOT NULL,
  telefono TEXT NOT NULL DEFAULT '',
  interes TEXT NOT NULL,
  mensaje TEXT NOT NULL,
  idioma TEXT NOT NULL DEFAULT 'es',
  avisado_en TEXT
);
CREATE INDEX solicitudes_sin_avisar ON solicitudes (id) WHERE avisado_en IS NULL;
