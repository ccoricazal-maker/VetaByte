package com.vetabyte.model;

public class Paciente {
    private int id;
    private String nombre;
    private String especie;
    private String raza;
    private int clienteId;
    private String fechaNacimiento;
    private String necesidades;

    public Paciente() {}

    public Paciente(String nombre, String especie, String raza, int clienteId, String fechaNacimiento, String necesidades) {
        this.nombre = nombre;
        this.especie = especie;
        this.raza = raza;
        this.clienteId = clienteId;
        this.fechaNacimiento = fechaNacimiento;
        this.necesidades = necesidades;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getEspecie() { return especie; }
    public void setEspecie(String especie) { this.especie = especie; }
    public String getRaza() { return raza; }
    public void setRaza(String raza) { this.raza = raza; }
    public int getClienteId() { return clienteId; }
    public void setClienteId(int clienteId) { this.clienteId = clienteId; }
    public String getFechaNacimiento() { return fechaNacimiento; }
    public void setFechaNacimiento(String fechaNacimiento) { this.fechaNacimiento = fechaNacimiento; }
    public String getNecesidades() { return necesidades; }
    public void setNecesidades(String necesidades) { this.necesidades = necesidades; }
}
