package com.vetabyte.model;

public class Usuario {
    private int id;
    private String nombre;
    private String usuario;
    private String rol;

    public Usuario() {}

    public Usuario(String nombre, String usuario, String rol) {
        this.nombre = nombre;
        this.usuario = usuario;
        this.rol = rol;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getUsuario() { return usuario; }
    public void setUsuario(String usuario) { this.usuario = usuario; }
    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }
}
