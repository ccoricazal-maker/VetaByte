const sesion = requireSesion();
if (!sesion) {
  throw new Error('sin sesión');
}

// Clientes cargados desde SQLite
let clientesSQL = [];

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
document.getElementById('btnCerrarSesion')
  .addEventListener('click', cerrarSesion);

// Menú lateral móvil
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');

if (menuToggle) {
  menuToggle.addEventListener('click', () =>
    sidebar.classList.toggle('show')
  );
}

if (closeSidebar) {
  closeSidebar.addEventListener('click', () =>
    sidebar.classList.remove('show')
  );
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
  menuItems.forEach(m =>
    m.classList.toggle('active', m.dataset.view === name)
  );

  views.forEach(v =>
    v.classList.toggle('active', v.id === 'view-' + name)
  );

  viewTitle.textContent = titles[name] || name;
  sidebar.classList.remove('show');
}

menuItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showView(item.dataset.view);
  });
});

// Obtener nombre del cliente desde SQL
function obtenerNombreClientePorPaciente(nombrePaciente) {
  const paciente = getCollection('pacientes')
    .find(p => p.nombre === nombrePaciente);

  if (!paciente || !paciente.clienteId) return '—';

  const cliente = clientesSQL.find(
    c => Number(c.id) === Number(paciente.clienteId)
  );

  return cliente ? cliente.nombre : '—';
}

// Mostrar pacientes
function renderPacientes() {
  const tbody = document.getElementById('tablaPacientes');
  const items = getCollection('pacientes');
  const clientes = clientesSQL;

  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No hay pacientes registrados.</td></tr>';
    return;
  }

  tbody.innerHTML = items.map(p => {
    const dueno = clientes.find(
      c => c.id === Number(p.clienteId)
    );

    return `
      <tr>
        <td>${p.nombre}</td>
        <td>${p.especie}</td>
        <td>${p.raza || '—'}</td>
        <td>${dueno ? dueno.nombre : '—'}</td>
        <td>${p.necesidades || '—'}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger"
            onclick="eliminarPaciente(${p.id})">
            Eliminar
          </button>
        </td>
      </tr>`;
  }).join('');
}

// Mostrar clientes desde SQL
function renderClientes() {
  const tbody = document.getElementById('tablaClientes');
  const items = clientesSQL;

  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No hay clientes registrados.</td></tr>';
    return;
  }

  tbody.innerHTML = items.map(c => `
    <tr>
      <td>${c.nombre}</td>
      <td>${c.telefono || '—'}</td>
      <td>${c.correo || '—'}</td>
      <td>
        <button class="btn btn-sm btn-outline-danger"
          onclick="eliminarCliente(${c.id})">
          Eliminar
        </button>
      </td>
    </tr>`).join('');
}

// Mostrar citas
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
      <td>
        <span class="badge text-bg-success">${c.estado}</span>
      </td>
      <td>
        <button class="btn btn-sm btn-outline-danger"
          onclick="eliminarCita(${c.id})">
          Eliminar
        </button>
      </td>
    </tr>`).join('');
}

// Mostrar citas del día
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
      <td>
        <span class="badge text-bg-success">${c.estado}</span>
      </td>
    </tr>`).join('');
}

// Llenar selector de pacientes
function llenarSelectPacientes() {
  const select = document.getElementById('citaPaciente');
  const items = getCollection('pacientes');

  select.innerHTML = items.length
    ? items.map(p =>
        `<option value="${p.nombre}">${p.nombre}</option>`
      ).join('')
    : '<option value="">Sin pacientes registrados</option>';
}

// Llenar selector de clientes desde SQL
function llenarSelectClientes() {
  const select = document.getElementById('pacCliente');

  if (!select) return;

  const items = clientesSQL;

  select.innerHTML = items.length
    ? items.map(c =>
        `<option value="${c.id}">${c.nombre}</option>`
      ).join('')
    : '<option value="">Sin clientes registrados</option>';
}

// Estadísticas
function renderStats() {
  document.getElementById('statPacientes').textContent =
    getCollection('pacientes').length;

  document.getElementById('statCitas').textContent =
    getCollection('citas').length;

  document.getElementById('statMedicamentos').textContent =
    getCollection('medicamentos').length;

  document.getElementById('statFacturado').textContent = 'S/ 0.00';
}

// Eliminar paciente
function eliminarPaciente(id) {
  setCollection(
    'pacientes',
    getCollection('pacientes').filter(p => p.id !== id)
  );

  renderPacientes();
  renderCitasHoy();
  renderStats();
  llenarSelectPacientes();
}

// Eliminar cliente desde SQL
async function eliminarCliente(id) {

  const tienePacientes = getCollection('pacientes').some(
    p => Number(p.clienteId) === Number(id)
  );

  if (tienePacientes) {
    alert('No se puede eliminar el cliente porque tiene pacientes registrados.');
    return;
  }

  if (!confirm('¿Deseas eliminar este cliente?')) return;

  try {
    const respuesta = await fetch(`/api/clientes/${id}`, {
      method: 'DELETE'
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.error || 'No se pudo eliminar el cliente.');
    }

    await cargarClientes();

  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    alert(error.message || 'No se pudo eliminar el cliente.');
  }
}

// Eliminar cita
function eliminarCita(id) {
  setCollection(
    'citas',
    getCollection('citas').filter(c => c.id !== id)
  );

  renderCitas();
  renderCitasHoy();
  renderStats();
}

// Registrar paciente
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

// Registrar cliente en SQL
document.getElementById('formCliente').addEventListener('submit', async e => {
  e.preventDefault();

  const cliente = {
    nombre: document.getElementById('cliNombre').value.trim(),
    telefono: document.getElementById('cliTelefono').value.trim(),
    correo: document.getElementById('cliCorreo').value.trim()
  };

  try {
    const respuesta = await fetch('/api/clientes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cliente)
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.error || 'No se pudo registrar el cliente.');
    }

    e.target.reset();

    await cargarClientes();

  } catch (error) {
    console.error('Error al registrar cliente:', error);
    alert(error.message || 'No se pudo registrar el cliente.');
  }
});

// Registrar cita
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

// Cargar clientes desde SQL
async function cargarClientes() {
  const tbody = document.getElementById('tablaClientes');

  tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">Cargando clientes...</td></tr>';

  try {
    const respuesta = await fetch('/api/clientes');
    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.error || 'No se pudieron cargar los clientes.');
    }

    clientesSQL = datos;

    renderClientes();
    renderPacientes();
    renderCitasHoy();
    llenarSelectClientes();

  } catch (error) {
    console.error('Error al cargar clientes:', error);

    tbody.innerHTML = '<tr><td colspan="4" class="text-center text-danger py-4">No se pudieron cargar los clientes.</td></tr>';
  }
}

// Inicialización de pantalla
llenarSelectPacientes();
renderPacientes();
renderCitas();
renderCitasHoy();
renderStats();

cargarClientes();
