package com.vetabyte.db;

import java.sql.*;
import java.nio.file.*;
import com.vetabyte.dao.PasswordUtil;

public final class Database {
    private static final String DB_URL = "jdbc:sqlite:vetabyte.db";
    private Database() {}

    public static Connection getConnection() throws SQLException {
        Connection c = DriverManager.getConnection(DB_URL);
        try (Statement st = c.createStatement()) {
            st.execute("PRAGMA foreign_keys = ON");
        }
        return c;
    }

    public static void initialize() throws SQLException {
        String[] sql = {
            "CREATE TABLE IF NOT EXISTS usuarios(id INTEGER PRIMARY KEY AUTOINCREMENT,nombre TEXT NOT NULL,usuario TEXT NOT NULL UNIQUE,clave TEXT NOT NULL,rol TEXT NOT NULL CHECK(rol IN ('admin','recepcion','veterinario')))",
            "CREATE TABLE IF NOT EXISTS clientes(id INTEGER PRIMARY KEY AUTOINCREMENT,nombre TEXT NOT NULL,telefono TEXT,correo TEXT)",
            "CREATE TABLE IF NOT EXISTS pacientes(id INTEGER PRIMARY KEY AUTOINCREMENT,nombre TEXT NOT NULL,especie TEXT,raza TEXT,cliente_id INTEGER,fecha_nacimiento TEXT,necesidades TEXT,FOREIGN KEY(cliente_id) REFERENCES clientes(id) ON DELETE SET NULL)",
            "CREATE TABLE IF NOT EXISTS veterinarios(id INTEGER PRIMARY KEY AUTOINCREMENT,nombre TEXT NOT NULL,colegiatura TEXT,especialidad TEXT,telefono TEXT,horario TEXT)",
            "CREATE TABLE IF NOT EXISTS citas(id INTEGER PRIMARY KEY AUTOINCREMENT,paciente_id INTEGER,veterinario_id INTEGER,fecha TEXT,hora TEXT,motivo TEXT,especialidad TEXT,estado TEXT,FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL,FOREIGN KEY(veterinario_id) REFERENCES veterinarios(id) ON DELETE SET NULL)",
            "CREATE TABLE IF NOT EXISTS historial(id INTEGER PRIMARY KEY AUTOINCREMENT,paciente_id INTEGER,fecha TEXT,diagnostico TEXT,observaciones TEXT,veterinario_id INTEGER,FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL,FOREIGN KEY(veterinario_id) REFERENCES veterinarios(id) ON DELETE SET NULL)",
            "CREATE TABLE IF NOT EXISTS tratamientos(id INTEGER PRIMARY KEY AUTOINCREMENT,paciente_id INTEGER,medicamento_id INTEGER,descripcion TEXT,dosis TEXT,fecha_inicio TEXT,fecha_fin TEXT,estado TEXT,FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL,FOREIGN KEY(medicamento_id) REFERENCES medicamentos(id) ON DELETE SET NULL)",
            "CREATE TABLE IF NOT EXISTS medicamentos(id INTEGER PRIMARY KEY AUTOINCREMENT,nombre TEXT NOT NULL,stock INTEGER DEFAULT 0,stock_minimo INTEGER DEFAULT 5,vencimiento TEXT,precio REAL DEFAULT 0)",
            "CREATE TABLE IF NOT EXISTS facturas(id INTEGER PRIMARY KEY AUTOINCREMENT,cliente_id INTEGER,paciente_id INTEGER,concepto TEXT,monto REAL DEFAULT 0,fecha TEXT,estado TEXT,FOREIGN KEY(cliente_id) REFERENCES clientes(id) ON DELETE SET NULL,FOREIGN KEY(paciente_id) REFERENCES pacientes(id) ON DELETE SET NULL)"
        };
        try (Connection c = getConnection(); Statement st = c.createStatement()) {
            for (String q : sql) st.execute(q);
            // Compatibilidad con bases existentes creadas antes de declarar la FK del medicamento.
            st.execute("CREATE TRIGGER IF NOT EXISTS validar_medicamento_tratamiento_insert BEFORE INSERT ON tratamientos WHEN NEW.medicamento_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM medicamentos WHERE id=NEW.medicamento_id) BEGIN SELECT RAISE(ABORT,'El medicamento indicado no existe'); END");
            st.execute("CREATE TRIGGER IF NOT EXISTS validar_medicamento_tratamiento_update BEFORE UPDATE OF medicamento_id ON tratamientos WHEN NEW.medicamento_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM medicamentos WHERE id=NEW.medicamento_id) BEGIN SELECT RAISE(ABORT,'El medicamento indicado no existe'); END");
            seedUsers(c);
            seedExamples(c);
        }
    }

    private static void seedUsers(Connection c) throws SQLException {
        String[][] users = {
            {"Administrador","admin","admin123","admin"},
            {"Recepción","recepcion","recep123","recepcion"},
            {"Dr. Veterinario","vet","vet123","veterinario"}
        };
        try (PreparedStatement ps = c.prepareStatement(
                "INSERT OR IGNORE INTO usuarios(nombre,usuario,clave,rol) VALUES(?,?,?,?)")) {
            for (String[] u : users) {
                ps.setString(1,u[0]); ps.setString(2,u[1]); ps.setString(3,PasswordUtil.hash(u[2])); ps.setString(4,u[3]);
                ps.addBatch();
            }
            ps.executeBatch();
        }
    }

    private static void seedExamples(Connection c) throws SQLException {
        try (Statement st = c.createStatement()) {
            st.executeUpdate("INSERT INTO clientes(nombre,telefono,correo) SELECT 'María Pérez','999 111 222','maria@correo.com' WHERE NOT EXISTS(SELECT 1 FROM clientes)");
            st.executeUpdate("INSERT INTO pacientes(nombre,especie,raza,cliente_id,fecha_nacimiento,necesidades) SELECT 'Luna','Perro','Golden Retriever',1,'2021-03-10','Alergia alimentaria' WHERE NOT EXISTS(SELECT 1 FROM pacientes)");
            st.executeUpdate("INSERT INTO medicamentos(nombre,stock,stock_minimo,vencimiento,precio) SELECT 'Amoxicilina 250mg',24,5,'2027-12-31',12.50 WHERE NOT EXISTS(SELECT 1 FROM medicamentos)");
            st.executeUpdate("INSERT INTO medicamentos(nombre,stock,stock_minimo,vencimiento,precio) SELECT 'Antiparasitario interno',15,5,'2027-06-30',18.00 WHERE (SELECT COUNT(*) FROM medicamentos)<2");
        }
    }
}
