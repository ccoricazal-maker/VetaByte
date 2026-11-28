(function initData() {
  if (loadData()) return; // ya existen datos, no sobrescribir

  saveData({
    clientes: [
      { id: 1, nombre: 'María Pérez', telefono: '999 111 222', correo: 'maria@correo.com' }
    ],
    pacientes: [
      { id: 1, nombre: 'Luna',  especie: 'Perro', raza: 'Golden Retriever', clienteId: 1, fechaNacimiento: '2021-03-10', necesidades: 'Alergia alimentaria' },
      { id: 2, nombre: 'Michi', especie: 'Gato',  raza: 'Siamés',           clienteId: 1, fechaNacimiento: '2020-07-22', necesidades: '' }
    ],
    citas: [
      { id: 1, paciente: 'Luna', fecha: '2026-11-28', hora: '10:00', motivo: 'Vacuna', especialidad: 'General', estado: 'Programada' }
    ],
    medicamentos: [
      { id: 1, nombre: 'Amoxicilina 250mg', stock: 24 },
      { id: 2, nombre: 'Antiparasitario interno', stock: 15 }
    ]
  });
})();
