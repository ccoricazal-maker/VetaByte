const SESION_KEY = 'vetabyte_sesion';
const USUARIOS_KEY = 'vetabyte_usuarios';

const USUARIOS_BASE = [
  { usuario: 'admin',     clave: 'admin123', nombre: 'Administrador',   rol: 'admin' },
  { usuario: 'recepcion', clave: 'recep123', nombre: 'Recepción',       rol: 'recepcion' },
  { usuario: 'vet',       clave: 'vet123',   nombre: 'Dr. Veterinario', rol: 'veterinario' }
];

const VISTAS_POR_ROL = {
  admin: ['dashboard', 'pacientes', 'clientes', 'citas', 'historial', 'tratamientos', 'inventario', 'facturacion', 'veterinarios'],
  recepcion: ['dashboard', 'pacientes', 'clientes', 'citas', 'facturacion'],
  veterinario: ['dashboard', 'pacientes', 'citas', 'historial', 'tratamientos', 'inventario']
};

function obtenerUsuarios() {
  let guardados = [];
  const raw = localStorage.getItem(USUARIOS_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) guardados = parsed;
    } catch (e) {
      guardados = [];
    }
  }
  return [...USUARIOS_BASE, ...guardados];
}

function registrarUsuario({ nombre, usuario, clave, clave2, rol }) {
  if (usuario.length < 4) {
    return { ok: false, mensaje: 'El usuario debe tener al menos 4 caracteres.' };
  }
  if (clave.length < 6) {
    return { ok: false, mensaje: 'La contraseña debe tener al menos 6 caracteres.' };
  }
  if (clave !== clave2) {
    return { ok: false, mensaje: 'Las contraseñas no coinciden.' };
  }
  const todos = obtenerUsuarios();
  if (todos.some(u => u.usuario.toLowerCase() === usuario.toLowerCase())) {
    return { ok: false, mensaje: 'El nombre de usuario ya está registrado.' };
  }

  let guardados = [];
  try {
    const raw = localStorage.getItem(USUARIOS_KEY);
    if (raw) guardados = JSON.parse(raw) || [];
  } catch (e) {
    guardados = [];
  }

  guardados.push({ nombre, usuario, clave, rol });
  localStorage.setItem(USUARIOS_KEY, JSON.stringify(guardados));
  return { ok: true, mensaje: 'Cuenta creada correctamente. Ya puedes iniciar sesión.' };
}

function iniciarSesion(usuario, clave) {
  const u = obtenerUsuarios().find(x => x.usuario === usuario && x.clave === clave);
  if (!u) return null;
  const sesion = { usuario: u.usuario, nombre: u.nombre, rol: u.rol };
  localStorage.setItem(SESION_KEY, JSON.stringify(sesion));
  return sesion;
}

function sesionActual() {
  const raw = localStorage.getItem(SESION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    localStorage.removeItem(SESION_KEY);
    return null;
  }
}

function cerrarSesion() {
  localStorage.removeItem(SESION_KEY);
  location.href = 'login.html';
}

// Bloquea la página si no hay sesión
function requireSesion() {
  const s = sesionActual();
  if (!s) {
    location.href = 'login.html';
    return null;
  }
  return s;
}

function aplicarPermisosRol(rol) {
  const permitidas = VISTAS_POR_ROL[rol] || VISTAS_POR_ROL.admin;
  document.querySelectorAll('.menu-item').forEach(item => {
    const vista = item.dataset.view;
    const li = item.closest('li');
    if (li) {
      li.classList.toggle('d-none', !permitidas.includes(vista));
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const formLogin = document.getElementById('formLogin');
  const formRegistro = document.getElementById('formRegistro');
  const cardTitulo = document.getElementById('cardTitulo');
  const irRegistro = document.getElementById('irRegistro');
  const irLogin = document.getElementById('irLogin');

  if (!formLogin) return;

  // Si ya hay sesión activa, ir directo al panel
  if (sesionActual()) {
    location.href = 'index.html';
    return;
  }

  if (irRegistro && formRegistro) {
    irRegistro.addEventListener('click', e => {
      e.preventDefault();
      formLogin.classList.add('d-none');
      formRegistro.classList.remove('d-none');
      cardTitulo.textContent = 'Crear cuenta';
      document.getElementById('loginError').classList.add('d-none');
    });
  }

  if (irLogin && formRegistro) {
    irLogin.addEventListener('click', e => {
      e.preventDefault();
      formRegistro.classList.add('d-none');
      formLogin.classList.remove('d-none');
      cardTitulo.textContent = 'Iniciar sesión';
      document.getElementById('registroError').classList.add('d-none');
      document.getElementById('registroOk').classList.add('d-none');
    });
  }

  formLogin.addEventListener('submit', e => {
    e.preventDefault();
    const usuario = document.getElementById('loginUsuario').value.trim();
    const clave = document.getElementById('loginClave').value;
    if (iniciarSesion(usuario, clave)) {
      location.href = 'index.html';
    } else {
      const err = document.getElementById('loginError');
      err.textContent = 'Usuario o contraseña incorrectos.';
      err.classList.remove('d-none');
    }
  });

  if (formRegistro) {
    formRegistro.addEventListener('submit', e => {
      e.preventDefault();
      const err = document.getElementById('registroError');
      const ok = document.getElementById('registroOk');
      err.classList.add('d-none');
      ok.classList.add('d-none');

      const resultado = registrarUsuario({
        nombre: document.getElementById('regNombre').value.trim(),
        usuario: document.getElementById('regUsuario').value.trim(),
        clave: document.getElementById('regClave').value,
        clave2: document.getElementById('regClave2').value,
        rol: document.getElementById('regRol').value
      });

      if (!resultado.ok) {
        err.textContent = resultado.mensaje;
        err.classList.remove('d-none');
        return;
      }

      formRegistro.reset();
      ok.textContent = resultado.mensaje;
      ok.classList.remove('d-none');
    });
  }
});
