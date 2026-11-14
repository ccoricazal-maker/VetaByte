(function initData() {
  if (loadData()) return; // ya existen datos, no sobrescribir

  saveData({
    pacientes: [
      { id: 1, nombre: 'Luna',   especie: 'Perro', raza: 'Golden Retriever', fechaNacimiento: '2021-03-10', necesidades: 'Alergia alimentaria' },
      { id: 2, nombre: 'Michi',  especie: 'Gato',  raza: 'Siamés',           fechaNacimiento: '2020-07-22', necesidades: '' }
    ],
    clientes: [
      { id: 1, nombre: 'María Pérez', telefono: '999 111 222', correo: 'maria@correo.com' }
    ],
    citas: [
      { id: 1, paciente: 'Luna', fecha: '2026-11-13', hora: '10:00', motivo: 'Vacuna', especialidad: 'General', estado: 'Programada' }
    ]
  });
})();
