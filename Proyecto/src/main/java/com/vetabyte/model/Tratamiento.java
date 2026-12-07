package com.vetabyte.model;

public class Tratamiento {
    private int id;
    private int pacienteId;
    private int medicamentoId;
    private String descripcion;
    private String dosis;
    private String fechaInicio;
    private String fechaFin;
    private String estado;

    public Tratamiento() {}

    public Tratamiento(int pacienteId, int medicamentoId, String descripcion, String dosis, String fechaInicio, String fechaFin, String estado) {
        this.pacienteId = pacienteId;
        this.medicamentoId = medicamentoId;
        this.descripcion = descripcion;
        this.dosis = dosis;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.estado = estado;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getPacienteId() { return pacienteId; }
    public void setPacienteId(int pacienteId) { this.pacienteId = pacienteId; }
    public int getMedicamentoId() { return medicamentoId; }
    public void setMedicamentoId(int medicamentoId) { this.medicamentoId = medicamentoId; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getDosis() { return dosis; }
    public void setDosis(String dosis) { this.dosis = dosis; }
    public String getFechaInicio() { return fechaInicio; }
    public void setFechaInicio(String fechaInicio) { this.fechaInicio = fechaInicio; }
    public String getFechaFin() { return fechaFin; }
    public void setFechaFin(String fechaFin) { this.fechaFin = fechaFin; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}
