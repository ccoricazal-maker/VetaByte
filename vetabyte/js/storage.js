const STORAGE_KEY = 'vetabyte_data';

// Lee todos los datos; devuelve null si aún no existen o si están corruptos
function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

// Guarda todos los datos
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Devuelve una colección (pacientes, clientes, citas...)
function getCollection(name) {
  const data = loadData();
  return data && Array.isArray(data[name]) ? data[name] : [];
}

// Reemplaza una colección completa
function setCollection(name, items) {
  const data = loadData() || {};
  data[name] = items;
  saveData(data);
}

// Devuelve el siguiente id disponible para una lista
function nextId(items) {
  return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
}
