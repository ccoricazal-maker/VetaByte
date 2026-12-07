-- Esquema de base de datos de VetaByte (SQLite)
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS usuarios (
 id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL,
 usuario TEXT NOT NULL UNIQUE, clave TEXT NOT NULL,
 rol TEXT NOT NULL CHECK(rol IN ('admin','recepcion','veterinario'))
);
CREATE TABLE IF NOT EXISTS clientes (
 id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL,
 telefono TEXT, correo TEXT
);
CREATE TABLE IF NOT EXISTS pacientes (
 id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL,
 especie TEXT, raza TEXT, cliente_id INTEGER, fecha_nacimiento TEXT, necesidades TEXT,
 FOREIGN KEY(cliente_id) REFERENCES clientes(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS veterinarios (
 id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL,
 colegiatura TEXT, especialidad TEXT, telefono TEXT, horario TEXT
);
CREATE TABLE IF NOT EXISTS medicamentos (
 id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL,
 stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0),
 stock_minimo INTEGER NOT NULL DEFAULT 5 CHECK(stock_minimo >= 0),
 vencimiento TEXT, precio REAL NOT NULL DEFAULT 0 CHECK(precio >= 0)
);
CREATE TABLE IF NOT EXISTS citas (
 id INTEGER PRIMARY KEY AUTOINCREMENT, paciente_id INTEGER, veterinario_id INTEGER,
 fecha TEXT, hora TEXT, motivo TEXT, especialidad TEXT, estado TEXT,
 FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL,
 FOREIGN KEY(veterinario_id) REFERENCES veterinarios(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS historial (
 id INTEGER PRIMARY KEY AUTOINCREMENT, paciente_id INTEGER, fecha TEXT,
 diagnostico TEXT, observaciones TEXT, veterinario_id INTEGER,
 FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL,
 FOREIGN KEY(veterinario_id) REFERENCES veterinarios(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS tratamientos (
 id INTEGER PRIMARY KEY AUTOINCREMENT, paciente_id INTEGER, medicamento_id INTEGER,
 descripcion TEXT, dosis TEXT, fecha_inicio TEXT, fecha_fin TEXT, estado TEXT,
 FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL,
 FOREIGN KEY(medicamento_id) REFERENCES medicamentos(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS facturas (
 id INTEGER PRIMARY KEY AUTOINCREMENT, cliente_id INTEGER, paciente_id INTEGER,
 concepto TEXT, monto REAL NOT NULL DEFAULT 0 CHECK(monto >= 0), fecha TEXT, estado TEXT,
 FOREIGN KEY(cliente_id) REFERENCES clientes(id) ON DELETE SET NULL,
 FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL
);
