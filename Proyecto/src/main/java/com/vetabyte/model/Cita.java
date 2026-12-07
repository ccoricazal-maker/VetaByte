package com.vetabyte.model;

public class Cita {
    private int id;
    private int pacienteId;
    private int veterinarioId;
    private String fecha;
    private String hora;
    private String motivo;
    private String especialidad;
    private String estado;

    public Cita() {}

    public Cita(int pacienteId, int veterinarioId, String fecha, String hora, String motivo, String especialidad, String estado) {
        this.pacienteId = pacienteId;
        this.veterinarioId = veterinarioId;
        this.fecha = fecha;
        this.hora = hora;
        this.motivo = motivo;
        this.especialidad = especialidad;
        this.estado = estado;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getPacienteId() { return pacienteId; }
    public void setPacienteId(int pacienteId) { this.pacienteId = pacienteId; }
    public int getVeterinarioId() { return veterinarioId; }
    public void setVeterinarioId(int veterinarioId) { this.veterinarioId = veterinarioId; }
    public String getFecha() { return fecha; }
    public void setFecha(String fecha) { this.fecha = fecha; }
    public String getHora() { return hora; }
    public void setHora(String hora) { this.hora = hora; }
    public String getMotivo() { return motivo; }
    public void setMotivo(String motivo) { this.motivo = motivo; }
    public String getEspecialidad() { return especialidad; }
    public void setEspecialidad(String especialidad) { this.especialidad = especialidad; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}
