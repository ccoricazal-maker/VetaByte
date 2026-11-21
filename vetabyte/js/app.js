const sesion = requireSesion();
if (sesion) {
  document.getElementById('nombreUsuario').textContent = sesion.nombre;
}

Luego encima del showView esto:
const sesion = requireSesion();   // si no hay sesión, redirige y devuelve null
if (sesion) {
  document.getElementById('nombreUsuario').textContent = sesion.nombre;
}


en el index.html coloquen debajo del <aside>:
<div class="mt-auto p-3 border-top border-light">
  <div class="small opacity-75">Sesión</div>
  <div class="fw-semibold" id="nombreUsuario">—</div>
  <button class="btn btn-sm btn-outline-light mt-2 w-100" onclick="cerrarSesion()">Salir</button>
</div>

const menuItems = document.querySelectorAll('.menu-item');
const views = document.querySelectorAll('.view');
const viewTitle = document.getElementById('viewTitle');

const titles = {
  dashboard: 'Panel', pacientes: 'Pacientes', clientes: 'Clientes',
  citas: 'Citas', historial: 'Historial clínico', tratamientos: 'Tratamientos',
  inventario: 'Inventario', facturacion: 'Facturación', veterinarios: 'Veterinarios'
};

function showView(name) {
  menuItems.forEach(m => m.classList.toggle('active', m.dataset.view === name));
  views.forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  viewTitle.textContent = titles[name] || name;
}

menuItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showView(item.dataset.view);
  });
});


function renderPacientes() {
  const tbody = document.getElementById('tablaPacientes');
  const items = getCollection('pacientes');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No hay pacientes registrados.</td></tr>';
    return;
  }
  tbody.innerHTML = items.map(p => `
    <tr>
      <td>${p.nombre}</td>
      <td>${p.especie}</td>
      <td>${p.raza || '—'}</td>
      <td>${p.necesidades || '—'}</td>
      <td><button class="btn btn-sm btn-outline-danger" onclick="eliminarPaciente(${p.id})">Eliminar</button></td>
    </tr>`).join('');
}

function renderClientes() {
  const tbody = document.getElementById('tablaClientes');
  const items = getCollection('clientes');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted py-4">No hay clientes registrados.</td></tr>';
    return;
  }
  tbody.innerHTML = items.map(c => `
    <tr>
      <td>${c.nombre}</td>
      <td>${c.telefono || '—'}</td>
      <td>${c.correo || '—'}</td>
    </tr>`).join('');
}

function renderCitas() {
  const tbody = document.getElementById('tablaCitas');
  const items = getCollection('citas');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No hay citas registradas.</td></tr>';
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
      <td>—</td>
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


function renderStats() {
  document.getElementById('statPacientes').textContent = getCollection('pacientes').length;
  document.getElementById('statCitas').textContent = getCollection('citas').length;
  document.getElementById('statMedicamentos').textContent = getCollection('medicamentos').length;
  document.getElementById('statFacturado').textContent = 'S/ 0.00';
}


function eliminarPaciente(id) {
  setCollection('pacientes', getCollection('pacientes').filter(p => p.id !== id));
  renderPacientes();
  renderStats();
  llenarSelectPacientes();
}


document.getElementById('formPaciente').addEventListener('submit', e => {
  e.preventDefault();
  const items = getCollection('pacientes');
  items.push({
    id: nextId(items),
    nombre: document.getElementById('pacNombre').value.trim(),
    especie: document.getElementById('pacEspecie').value,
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
});

document.getElementById('formCita').addEventListener('submit', e => {
  e.preventDefault();
  const items = getCollection('citas');
  items.push({
    id: nextId(items),
    paciente: document.getElementById('citaPaciente').value,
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

renderPacientes();
renderClientes();
renderCitas();
renderCitasHoy();
renderStats();
llenarSelectPacientes();

