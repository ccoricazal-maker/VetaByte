package com.vetabyte.ui;

public record ModuleConfig(String title, String table, String[] columns, String[] labels, String roles) {
    public static final ModuleConfig[] ALL = {
        new ModuleConfig("Clientes","clientes",new String[]{"nombre","telefono","correo"},new String[]{"Nombre","Teléfono","Correo"},"admin,recepcion"),
        new ModuleConfig("Pacientes","pacientes",new String[]{"nombre","especie","raza","cliente_id","fecha_nacimiento","necesidades"},new String[]{"Nombre","Especie","Raza","ID cliente","Fecha nacimiento (AAAA-MM-DD)","Necesidades médicas"},"admin,recepcion,veterinario"),
        new ModuleConfig("Veterinarios","veterinarios",new String[]{"nombre","colegiatura","especialidad","telefono","horario"},new String[]{"Nombre","N.º colegiatura","Especialidad","Teléfono","Horario"},"admin"),
        new ModuleConfig("Citas","citas",new String[]{"paciente_id","veterinario_id","fecha","hora","motivo","especialidad","estado"},new String[]{"ID paciente","ID veterinario","Fecha (AAAA-MM-DD)","Hora","Motivo","Especialidad","Estado"},"admin,recepcion,veterinario"),
        new ModuleConfig("Historial clínico","historial",new String[]{"paciente_id","fecha","diagnostico","observaciones","veterinario_id"},new String[]{"ID paciente","Fecha","Diagnóstico","Observaciones","ID veterinario"},"admin,veterinario"),
        new ModuleConfig("Tratamientos","tratamientos",new String[]{"paciente_id","medicamento_id","descripcion","dosis","fecha_inicio","fecha_fin","estado"},new String[]{"ID paciente","ID medicamento","Descripción","Dosis","Fecha inicio","Fecha fin","Estado"},"admin,veterinario"),
        new ModuleConfig("Inventario","medicamentos",new String[]{"nombre","stock","stock_minimo","vencimiento","precio"},new String[]{"Medicamento","Stock","Stock mínimo","Vencimiento","Precio S/"},"admin,veterinario"),
        new ModuleConfig("Facturación","facturas",new String[]{"cliente_id","paciente_id","concepto","monto","fecha","estado"},new String[]{"ID cliente","ID paciente","Concepto","Monto S/","Fecha","Estado"},"admin,recepcion")
    };
}
