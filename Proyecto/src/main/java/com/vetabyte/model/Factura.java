package com.vetabyte.model;

public class Factura {
    private int id;
    private int clienteId;
    private int pacienteId;
    private String concepto;
    private double monto;
    private String fecha;
    private String estado;

    public Factura() {}

    public Factura(int clienteId, int pacienteId, String concepto, double monto, String fecha, String estado) {
        this.clienteId = clienteId;
        this.pacienteId = pacienteId;
        this.concepto = concepto;
        this.monto = monto;
        this.fecha = fecha;
        this.estado = estado;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getClienteId() { return clienteId; }
    public void setClienteId(int clienteId) { this.clienteId = clienteId; }
    public int getPacienteId() { return pacienteId; }
    public void setPacienteId(int pacienteId) { this.pacienteId = pacienteId; }
    public String getConcepto() { return concepto; }
    public void setConcepto(String concepto) { this.concepto = concepto; }
    public double getMonto() { return monto; }
    public void setMonto(double monto) { this.monto = monto; }
    public String getFecha() { return fecha; }
    public void setFecha(String fecha) { this.fecha = fecha; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}
