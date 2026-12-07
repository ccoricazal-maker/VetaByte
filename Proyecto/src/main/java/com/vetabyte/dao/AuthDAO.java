package com.vetabyte.dao;

import com.vetabyte.db.Database;
import java.sql.*;

public class AuthDAO {
    public record User(int id, String nombre, String usuario, String rol) {}

    public User login(String usuario, String clave) throws SQLException {
        String sql = "SELECT id,nombre,usuario,clave,rol FROM usuarios WHERE usuario=?";
        try (Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement(sql)) {
            ps.setString(1, usuario);
            try (ResultSet rs=ps.executeQuery()) {
                if (!rs.next() || !PasswordUtil.verify(clave, rs.getString("clave"))) return null;
                // Actualiza automáticamente contraseñas antiguas almacenadas en texto plano.
                if (!rs.getString("clave").startsWith("PBKDF2$")) {
                    try (PreparedStatement up=c.prepareStatement("UPDATE usuarios SET clave=? WHERE id=?")) {
                        up.setString(1, PasswordUtil.hash(clave)); up.setInt(2, rs.getInt("id")); up.executeUpdate();
                    }
                }
                return new User(rs.getInt("id"),rs.getString("nombre"),rs.getString("usuario"),rs.getString("rol"));
            }
        }
    }

    public void register(String nombre, String usuario, String clave, String rol) throws SQLException {
        if (nombre == null || usuario == null || clave == null || rol == null || nombre.isBlank()
                || usuario.trim().length()<4 || clave.length()<8
                || !java.util.Set.of("recepcion", "veterinario").contains(rol))
            throw new IllegalArgumentException("Complete los datos. El usuario requiere 4 caracteres, la clave al menos 8 y el rol debe ser Recepción o Veterinario. El rol administrador solo puede asignarse desde una cuenta administradora.");
        String sql="INSERT INTO usuarios(nombre,usuario,clave,rol) VALUES(?,?,?,?)";
        try(Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement(sql)){
            ps.setString(1,nombre.trim()); ps.setString(2,usuario.trim()); ps.setString(3,PasswordUtil.hash(clave)); ps.setString(4,rol); ps.executeUpdate();
        }
    }
}
