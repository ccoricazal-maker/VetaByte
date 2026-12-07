package com.vetabyte.model;

public class HistorialClinico {
    private int id;
    private int pacienteId;
    private String fecha;
    private String diagnostico;
    private String observaciones;
    private int veterinarioId;

    public HistorialClinico() {}

    public HistorialClinico(int pacienteId, String fecha, String diagnostico, String observaciones, int veterinarioId) {
        this.pacienteId = pacienteId;
        this.fecha = fecha;
        this.diagnostico = diagnostico;
        this.observaciones = observaciones;
        this.veterinarioId = veterinarioId;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getPacienteId() { return pacienteId; }
    public void setPacienteId(int pacienteId) { this.pacienteId = pacienteId; }
    public String getFecha() { return fecha; }
    public void setFecha(String fecha) { this.fecha = fecha; }
    public String getDiagnostico() { return diagnostico; }
    public void setDiagnostico(String diagnostico) { this.diagnostico = diagnostico; }
    public String getObservaciones() { return observaciones; }
    public void setObservaciones(String observaciones) { this.observaciones = observaciones; }
    public int getVeterinarioId() { return veterinarioId; }
    public void setVeterinarioId(int veterinarioId) { this.veterinarioId = veterinarioId; }
}
