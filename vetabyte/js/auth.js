const SESION_KEY = 'vetabyte_sesion';

const USUARIOS = [
  { usuario: 'admin',    clave: 'admin123', nombre: 'Administrador', rol: 'admin' },
  { usuario: 'recepcion', clave: 'recep123', nombre: 'Recepción',     rol: 'recepcion' },
  { usuario: 'vet',      clave: 'vet123',   nombre: 'Dr. Veterinario', rol: 'veterinario' }
];

function iniciarSesion(usuario, clave) {
  const u = USUARIOS.find(x => x.usuario === usuario && x.clave === clave);
  if (!u) return null;
  const sesion = { usuario: u.usuario, nombre: u.nombre, rol: u.rol };
  localStorage.setItem(SESION_KEY, JSON.stringify(sesion));
  return sesion;
}

function sesionActual() {
  const raw = localStorage.getItem(SESION_KEY);
  return raw ? JSON.parse(raw) : null;
}

function cerrarSesion() {
  localStorage.removeItem(SESION_KEY);
  location.href = 'login.html';
}

// Bloquea la página si no hay sesión
function requireSesion() {
  const s = sesionActual();
  if (!s) { location.href = 'login.html'; return null; }
  return s;
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formLogin');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const usuario = document.getElementById('loginUsuario').value.trim();
    const clave = document.getElementById('loginClave').value;
    if (iniciarSesion(usuario, clave)) location.href = 'index.html';
    else {
      const err = document.getElementById('loginError');
      err.textContent = 'Usuario o contraseña incorrectos.';
      err.classList.remove('d-none');
    }
  });
});
