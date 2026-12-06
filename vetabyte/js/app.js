const sesion = requireSesion();
if (!sesion) {
  throw new Error('sin sesión');
}

// Clientes cargados desde SQLite
let clientesSQL = [];

// Mostrar datos del usuario autenticado
document.getElementById('nombreUsuario').textContent = sesion.nombre;

document.getElementById('rolUsuario').textContent = sesion.rol;
const welcomeName = document.getElementById('welcomeName');
if (welcomeName) welcomeName.textContent = sesion.nombre.split(' ')[0];
const welcomeDate = document.getElementById('welcomeDate');
if (welcomeDate) welcomeDate.textContent = new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()).toUpperCase();
const footerYear = document.getElementById('footerYear');
if (footerYear) footerYear.textContent = new Date().getFullYear();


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

  const facturado = getCollection('facturas').filter(f => f.estado === 'Pagado').reduce((a, f) => a + Number(f.monto || 0), 0);
  document.getElementById('statFacturado').textContent = moneda(facturado);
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
    if (typeof refrescarSelectoresModulos === 'function') refrescarSelectoresModulos();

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


// ========================= MÓDULOS COMPLEMENTARIOS =========================
// Estos módulos usan el almacenamiento local del navegador, igual que pacientes y citas.
// Para uso multiusuario real, se recomienda migrarlos posteriormente a la API/SQLite.
function moneda(valor) {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(Number(valor) || 0);
}
function textoSeguro(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function nombrePaciente(id) {
  const p = getCollection('pacientes').find(x => Number(x.id) === Number(id));
  return p ? p.nombre : 'Paciente eliminado';
}
function nombreVeterinario(id) {
  const v = getCollection('veterinarios').find(x => Number(x.id) === Number(id));
  return v ? v.nombre : 'No asignado';
}
function nombreCliente(id) {
  const c = clientesSQL.find(x => Number(x.id) === Number(id));
  return c ? c.nombre : 'Cliente no disponible';
}
function llenarSelectComun(id, items, placeholder) {
  const el = document.getElementById(id);
  if (!el) return;
  const actual = el.value;
  el.innerHTML = `<option value="">${textoSeguro(placeholder)}</option>` + items.map(x => `<option value="${x.id}">${textoSeguro(x.nombre)}</option>`).join('');
  if (items.some(x => String(x.id) === actual)) el.value = actual;
}
function refrescarSelectoresModulos() {
  const pacientes = getCollection('pacientes');
  const vets = getCollection('veterinarios');
  llenarSelectComun('hisPaciente', pacientes, 'Selecciona paciente');
  llenarSelectComun('traPaciente', pacientes, 'Selecciona paciente');
  llenarSelectComun('hisVeterinario', vets, 'Sin asignar');
  llenarSelectComun('traVeterinario', vets, 'Sin asignar');
  llenarSelectComun('facCliente', clientesSQL, 'Selecciona cliente');
}
function renderHistorial() {
  const el = document.getElementById('tablaHistorial'); if (!el) return;
  const rows = getCollection('historial').slice().sort((a,b) => b.fecha.localeCompare(a.fecha));
  el.innerHTML = rows.length ? rows.map(x => `<tr><td>${textoSeguro(x.fecha)}</td><td>${textoSeguro(nombrePaciente(x.pacienteId))}</td><td>${textoSeguro(nombreVeterinario(x.veterinarioId))}</td><td>${textoSeguro(x.motivo)}</td><td>${textoSeguro(x.diagnostico || '—')}</td><td><button class="btn btn-sm btn-outline-danger" onclick="eliminarRegistro('historial',${x.id})">Eliminar</button></td></tr>`).join('') : '<tr><td colspan="6" class="text-center text-muted py-4">Sin consultas registradas.</td></tr>';
}
function renderTratamientos() {
  const el = document.getElementById('tablaTratamientos'); if (!el) return;
  const rows = getCollection('tratamientos');
  el.innerHTML = rows.length ? rows.map(x => `<tr><td>${textoSeguro(nombrePaciente(x.pacienteId))}</td><td><strong>${textoSeguro(x.nombre)}</strong><div class="small text-muted">${textoSeguro(x.veterinarioId ? nombreVeterinario(x.veterinarioId) : 'Sin responsable')}</div></td><td>${textoSeguro(x.inicio)} – ${textoSeguro(x.fin || 'Sin fecha')}</td><td>${textoSeguro(x.dosis || '—')}</td><td><span class="badge ${x.estado === 'Completado' ? 'text-bg-success' : x.estado === 'Suspendido' ? 'text-bg-secondary' : 'text-bg-warning'}">${textoSeguro(x.estado)}</span></td><td><button class="btn btn-sm btn-outline-danger" onclick="eliminarRegistro('tratamientos',${x.id})">Eliminar</button></td></tr>`).join('') : '<tr><td colspan="6" class="text-center text-muted py-4">Sin tratamientos registrados.</td></tr>';
}
function renderInventario() {
  const el = document.getElementById('tablaInventario'); if (!el) return;
  const rows = getCollection('medicamentos');
  el.innerHTML = rows.length ? rows.map(x => { const bajo = Number(x.stock) <= Number(x.minimo || 0); const vencido = x.vencimiento && x.vencimiento < new Date().toISOString().slice(0,10); return `<tr><td><strong>${textoSeguro(x.nombre)}</strong><div class="small text-muted">${textoSeguro(x.notas || '')}</div></td><td>${textoSeguro(x.categoria || 'Medicamento')}</td><td>${Number(x.stock)}</td><td>${Number(x.minimo || 0)}</td><td>${moneda(x.precio || 0)}</td><td>${textoSeguro(x.vencimiento || '—')}</td><td><span class="badge ${vencido ? 'text-bg-danger' : bajo ? 'text-bg-warning' : 'text-bg-success'}">${vencido ? 'Vencido' : bajo ? 'Stock bajo' : 'Disponible'}</span></td><td><button class="btn btn-sm btn-outline-primary me-1" onclick="ajustarStock(${x.id})">± Stock</button><button class="btn btn-sm btn-outline-danger" onclick="eliminarRegistro('medicamentos',${x.id})">Eliminar</button></td></tr>`; }).join('') : '<tr><td colspan="8" class="text-center text-muted py-4">Inventario vacío.</td></tr>';
}
function renderVeterinarios() {
  const el = document.getElementById('tablaVeterinarios'); if (!el) return;
  const rows = getCollection('veterinarios');
  el.innerHTML = rows.length ? rows.map(x => `<tr><td><strong>${textoSeguro(x.nombre)}</strong></td><td>${textoSeguro(x.colegiatura || '—')}</td><td>${textoSeguro(x.especialidad || '—')}</td><td>${textoSeguro(x.telefono || '—')}<div class="small text-muted">${textoSeguro(x.correo || '')}</div></td><td>${textoSeguro(x.horario || '—')}</td><td><button class="btn btn-sm btn-outline-danger" onclick="eliminarRegistro('veterinarios',${x.id})">Eliminar</button></td></tr>`).join('') : '<tr><td colspan="6" class="text-center text-muted py-4">Sin veterinarios registrados.</td></tr>';
}
function renderFacturas() {
  const el = document.getElementById('tablaFacturas'); if (!el) return;
  const rows = getCollection('facturas').slice().sort((a,b) => b.fecha.localeCompare(a.fecha));
  const total = rows.filter(x => x.estado === 'Pagado').reduce((a,x) => a + Number(x.monto), 0);
  const pendiente = rows.filter(x => x.estado === 'Pendiente').reduce((a,x) => a + Number(x.monto), 0);
  document.getElementById('factTotal').textContent = moneda(total);
  document.getElementById('factPendiente').textContent = moneda(pendiente);
  document.getElementById('factCantidad').textContent = rows.length;
  el.innerHTML = rows.length ? rows.map(x => `<tr><td>VB-${String(x.id).padStart(5,'0')}</td><td>${textoSeguro(x.fecha)}</td><td>${textoSeguro(nombreCliente(x.clienteId))}</td><td>${textoSeguro(x.concepto)}</td><td>${textoSeguro(x.metodo)}</td><td><span class="badge ${x.estado === 'Pagado' ? 'text-bg-success' : 'text-bg-warning'}">${textoSeguro(x.estado)}</span></td><td>${moneda(x.monto)}</td><td>${x.estado === 'Pendiente' ? `<button class="btn btn-sm btn-outline-success me-1" onclick="marcarFacturaPagada(${x.id})">Cobrar</button>` : ''}<button class="btn btn-sm btn-outline-danger" onclick="eliminarRegistro('facturas',${x.id})">Eliminar</button></td></tr>`).join('') : '<tr><td colspan="8" class="text-center text-muted py-4">Sin comprobantes.</td></tr>';
}
function eliminarRegistro(coleccion, id) {
  if (!confirm('¿Seguro que deseas eliminar este registro?')) return;
  setCollection(coleccion, getCollection(coleccion).filter(x => Number(x.id) !== Number(id)));
  renderModulos(); renderStats();
}
function ajustarStock(id) {
  const producto = getCollection('medicamentos').find(x => Number(x.id) === Number(id));
  if (!producto) return;
  const cambio = prompt(`Stock actual: ${producto.stock}. Ingresa el ajuste (ej. 5 o -2):`, '0');
  if (cambio === null) return;
  const n = Number(cambio);
  if (!Number.isInteger(n) || Number(producto.stock) + n < 0) return alert('Ingresa un número entero válido. El stock no puede ser negativo.');
  producto.stock = Number(producto.stock) + n;
  setCollection('medicamentos', getCollection('medicamentos').map(x => x.id === id ? producto : x));
  renderInventario(); renderStats();
}
function marcarFacturaPagada(id) {
  setCollection('facturas', getCollection('facturas').map(x => Number(x.id) === Number(id) ? {...x, estado:'Pagado'} : x));
  renderFacturas(); renderStats();
}
function renderModulos() {
  renderHistorial(); renderTratamientos(); renderInventario(); renderVeterinarios(); renderFacturas(); refrescarSelectoresModulos();
}

document.getElementById('formHistorial').addEventListener('submit', e => {
  e.preventDefault(); const rows = getCollection('historial');
  rows.push({id:nextId(rows), pacienteId:Number(document.getElementById('hisPaciente').value), fecha:document.getElementById('hisFecha').value, veterinarioId:Number(document.getElementById('hisVeterinario').value)||null, motivo:document.getElementById('hisMotivo').value.trim(), diagnostico:document.getElementById('hisDiagnostico').value.trim(), observaciones:document.getElementById('hisObservaciones').value.trim()});
  setCollection('historial',rows); e.target.reset(); renderHistorial();
});
document.getElementById('formTratamiento').addEventListener('submit', e => {
  e.preventDefault(); const rows=getCollection('tratamientos');
  rows.push({id:nextId(rows),pacienteId:Number(document.getElementById('traPaciente').value),nombre:document.getElementById('traNombre').value.trim(),veterinarioId:Number(document.getElementById('traVeterinario').value)||null,inicio:document.getElementById('traInicio').value,fin:document.getElementById('traFin').value,dosis:document.getElementById('traDosis').value.trim(),estado:document.getElementById('traEstado').value,indicaciones:document.getElementById('traIndicaciones').value.trim()});
  setCollection('tratamientos',rows); e.target.reset(); renderTratamientos();
});
document.getElementById('formInventario').addEventListener('submit', e => {
  e.preventDefault(); const rows=getCollection('medicamentos');
  rows.push({id:nextId(rows),nombre:document.getElementById('invNombre').value.trim(),categoria:document.getElementById('invCategoria').value,stock:Number(document.getElementById('invStock').value),minimo:Number(document.getElementById('invMinimo').value)||0,precio:Number(document.getElementById('invPrecio').value)||0,vencimiento:document.getElementById('invVencimiento').value,notas:document.getElementById('invNotas').value.trim()});
  setCollection('medicamentos',rows); e.target.reset(); renderInventario(); renderStats();
});
document.getElementById('formVeterinario').addEventListener('submit', e => {
  e.preventDefault(); const rows=getCollection('veterinarios');
  rows.push({id:nextId(rows),nombre:document.getElementById('vetNombre').value.trim(),colegiatura:document.getElementById('vetColegiatura').value.trim(),especialidad:document.getElementById('vetEspecialidad').value.trim(),telefono:document.getElementById('vetTelefono').value.trim(),correo:document.getElementById('vetCorreo').value.trim(),horario:document.getElementById('vetHorario').value.trim()});
  setCollection('veterinarios',rows); e.target.reset(); renderVeterinarios(); refrescarSelectoresModulos();
});
document.getElementById('formFactura').addEventListener('submit', e => {
  e.preventDefault(); const rows=getCollection('facturas');
  rows.push({id:nextId(rows),clienteId:Number(document.getElementById('facCliente').value),concepto:document.getElementById('facConcepto').value.trim(),monto:Number(document.getElementById('facMonto').value),fecha:document.getElementById('facFecha').value,metodo:document.getElementById('facMetodo').value,estado:document.getElementById('facEstado').value});
  setCollection('facturas',rows); e.target.reset(); renderFacturas(); renderStats();
});

// Enriquecer los módulos al cargar clientes (los selectores de facturación usan SQL).
const cargarClientesOriginal = cargarClientes;

renderModulos();
