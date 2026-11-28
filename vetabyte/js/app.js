const sesion = requireSesion();
if (!sesion) {
  throw new Error('sin sesión');
}

// Mostrar datos del usuario autenticado
document.getElementById('nombreUsuario').textContent = sesion.nombre;
document.getElementById('rolUsuario').textContent = sesion.rol;
const iniciales = sesion.nombre
  .split(' ')
  .filter(Boolean)
  .slice(0, 2)
  .map(p => p[0].toUpperCase())
  .join('');
document.getElementById('avatarIniciales').textContent = iniciales || 'VB';

// Filtrar menú lateral según el rol
aplicarPermisosRol(sesion.rol);

// Botón cerrar sesión
document.getElementById('btnCerrarSesion').addEventListener('click', cerrarSesion);

// Menú lateral móvil
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');

if (menuToggle) {
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('show'));
}
if (closeSidebar) {
  closeSidebar.addEventListener('click', () => sidebar.classList.remove('show'));
}

// Navegación entre vistas
const menuItems = document.querySelectorAll('.menu-item');
const views = document.querySelectorAll('.view');
const viewTitle = document.getElementById('viewTitle');

const titles = {
  dashboard: 'Panel',
  pacientes: 'Pacientes',
  clientes: 'Clientes',
  citas: 'Citas',
  historial: 'Historial clínico',
  tratamientos: 'Tratamientos',
  inventario: 'Inventario',
  facturacion: 'Facturación',
  veterinarios: 'Veterinarios'
};

function showView(name) {
  menuItems.forEach(m => m.classList.toggle('active', m.dataset.view === name));
  views.forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  viewTitle.textContent = titles[name] || name;
  sidebar.classList.remove('show');
}

menuItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showView(item.dataset.view);
  });
});

function obtenerNombreClientePorPaciente(nombrePaciente) {
  const paciente = getCollection('pacientes').find(p => p.nombre === nombrePaciente);
  if (!paciente || !paciente.clienteId) return '—';
  const cliente = getCollection('clientes').find(c => c.id === Number(paciente.clienteId));
  return cliente ? cliente.nombre : '—';
}

function renderPacientes() {
  const tbody = document.getElementById('tablaPacientes');
  const items = getCollection('pacientes');
  const clientes = getCollection('clientes');

  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No hay pacientes registrados.</td></tr>';
    return;
  }

  tbody.innerHTML = items.map(p => {
    const dueno = clientes.find(c => c.id === Number(p.clienteId));
    return `
      <tr>
        <td>${p.nombre}</td>
        <td>${p.especie}</td>
        <td>${p.raza || '—'}</td>
        <td>${dueno ? dueno.nombre : '—'}</td>
        <td>${p.necesidades || '—'}</td>
        <td><button class="btn btn-sm btn-outline-danger" onclick="eliminarPaciente(${p.id})">Eliminar</button></td>
      </tr>`;
  }).join('');
}

function renderClientes() {
  const tbody = document.getElementById('tablaClientes');
  const items = getCollection('clientes');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No hay clientes registrados.</td></tr>';
    return;
  }
  tbody.innerHTML = items.map(c => `
    <tr>
      <td>${c.nombre}</td>
      <td>${c.telefono || '—'}</td>
      <td>${c.correo || '—'}</td>
      <td><button class="btn btn-sm btn-outline-danger" onclick="eliminarCliente(${c.id})">Eliminar</button></td>
    </tr>`).join('');
}

function renderCitas() {
  const tbody = document.getElementById('tablaCitas');
  const items = getCollection('citas');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">No hay citas registradas.</td></tr>';
    return;
  }
  tbody.innerHTML = items.map(c => `
    <tr>
      <td>${c.paciente}</td>
      <td>${c.fecha}</td>
      <td>${c.hora}</td>
      <td>${c.motivo || '—'}</td>
      <td>${c.especialidad}</td>
      <td><span class="badge text-bg-success">${c.estado}</span></td>
      <td><button class="btn btn-sm btn-outline-danger" onclick="eliminarCita(${c.id})">Eliminar</button></td>
    </tr>`).join('');
}

function renderCitasHoy() {
  const tbody = document.getElementById('citasHoy');
  const items = getCollection('citas');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">Aún no hay citas registradas.</td></tr>';
    return;
  }
  tbody.innerHTML = items.map(c => `
    <tr>
      <td>${c.paciente}</td>
      <td>${obtenerNombreClientePorPaciente(c.paciente)}</td>
      <td>${c.fecha}</td>
      <td>${c.hora}</td>
      <td>${c.especialidad}</td>
      <td><span class="badge text-bg-success">${c.estado}</span></td>
    </tr>`).join('');
}

function llenarSelectPacientes() {
  const select = document.getElementById('citaPaciente');
  const items = getCollection('pacientes');
  select.innerHTML = items.length
    ? items.map(p => `<option value="${p.nombre}">${p.nombre}</option>`).join('')
    : '<option value="">Sin pacientes registrados</option>';
}

function llenarSelectClientes() {
  const select = document.getElementById('pacCliente');
  if (!select) return;
  const items = getCollection('clientes');
  select.innerHTML = items.length
    ? items.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('')
    : '<option value="">Sin clientes registrados</option>';
}

function renderStats() {
  document.getElementById('statPacientes').textContent = getCollection('pacientes').length;
  document.getElementById('statCitas').textContent = getCollection('citas').length;
  document.getElementById('statMedicamentos').textContent = getCollection('medicamentos').length;
  document.getElementById('statFacturado').textContent = 'S/ 0.00';
}

function eliminarPaciente(id) {
  setCollection('pacientes', getCollection('pacientes').filter(p => p.id !== id));
  renderPacientes();
  renderCitasHoy();
  renderStats();
  llenarSelectPacientes();
}

function eliminarCliente(id) {
  setCollection('clientes', getCollection('clientes').filter(c => c.id !== id));
  renderClientes();
  renderPacientes();
  renderCitasHoy();
  llenarSelectClientes();
}

function eliminarCita(id) {
  setCollection('citas', getCollection('citas').filter(c => c.id !== id));
  renderCitas();
  renderCitasHoy();
  renderStats();
}

document.getElementById('formPaciente').addEventListener('submit', e => {
  e.preventDefault();
  const items = getCollection('pacientes');
  items.push({
    id: nextId(items),
    nombre: document.getElementById('pacNombre').value.trim(),
    especie: document.getElementById('pacEspecie').value,
    clienteId: Number(document.getElementById('pacCliente').value) || null,
    raza: document.getElementById('pacRaza').value.trim(),
    fechaNacimiento: document.getElementById('pacFecha').value,
    necesidades: document.getElementById('pacNecesidades').value.trim()
  });
  setCollection('pacientes', items);
  e.target.reset();
  renderPacientes();
  renderStats();
  llenarSelectPacientes();
});

document.getElementById('formCliente').addEventListener('submit', e => {
  e.preventDefault();
  const items = getCollection('clientes');
  items.push({
    id: nextId(items),
    nombre: document.getElementById('cliNombre').value.trim(),
    telefono: document.getElementById('cliTelefono').value.trim(),
    correo: document.getElementById('cliCorreo').value.trim()
  });
  setCollection('clientes', items);
  e.target.reset();
  renderClientes();
  llenarSelectClientes();
});

document.getElementById('formCita').addEventListener('submit', e => {
  e.preventDefault();
  const paciente = document.getElementById('citaPaciente').value;
  if (!paciente) return;

  const items = getCollection('citas');
  items.push({
    id: nextId(items),
    paciente,
    fecha: document.getElementById('citaFecha').value,
    hora: document.getElementById('citaHora').value,
    motivo: document.getElementById('citaMotivo').value.trim(),
    especialidad: document.getElementById('citaEspecialidad').value,
    estado: 'Programada'
  });
  setCollection('citas', items);
  e.target.reset();
  renderCitas();
  renderCitasHoy();
  renderStats();
});

// Inicialización de pantalla
llenarSelectClientes();
llenarSelectPacientes();
renderPacientes();
renderClientes();
renderCitas();
renderCitasHoy();
renderStats();
