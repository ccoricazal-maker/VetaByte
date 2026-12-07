package com.vetabyte.model;

public class Veterinario {
    private int id;
    private String nombre;
    private String colegiatura;
    private String especialidad;
    private String telefono;
    private String horario;

    public Veterinario() {}

    public Veterinario(String nombre, String colegiatura, String especialidad, String telefono, String horario) {
        this.nombre = nombre;
        this.colegiatura = colegiatura;
        this.especialidad = especialidad;
        this.telefono = telefono;
        this.horario = horario;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getColegiatura() { return colegiatura; }
    public void setColegiatura(String colegiatura) { this.colegiatura = colegiatura; }
    public String getEspecialidad() { return especialidad; }
    public void setEspecialidad(String especialidad) { this.especialidad = especialidad; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public String getHorario() { return horario; }
    public void setHorario(String horario) { this.horario = horario; }
}
