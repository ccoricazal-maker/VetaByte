const express = require('express');
const db = require('../database/db');

const router = express.Router();

// GET /api/clientes - listar clientes
router.get('/', (req, res) => {
  try {
    const clientes = db.prepare(`
      SELECT idCliente, nombre, telefono, correo
      FROM CLIENTE
      ORDER BY idCliente DESC
    `).all();

    res.json(clientes);
  } catch (error) {
    console.error('Error al consultar clientes:', error);
    res.status(500).json({ error: 'No se pudieron consultar los clientes.' });
  }
});

// POST /api/clientes - registrar un cliente
router.post('/', (req, res) => {
  const nombre = typeof req.body.nombre === 'string' ? req.body.nombre.trim() : '';
  const telefono = typeof req.body.telefono === 'string' ? req.body.telefono.trim() : '';
  const correo = typeof req.body.correo === 'string' ? req.body.correo.trim() : '';

  if (!nombre) {
    return res.status(400).json({ error: 'El nombre del cliente es obligatorio.' });
  }

  try {
    const resultado = db.prepare(`
      INSERT INTO CLIENTE (nombre, telefono, correo)
      VALUES (?, ?, ?)
    `).run(nombre, telefono || null, correo || null);

    const nuevoCliente = db.prepare(`
      SELECT idCliente, nombre, telefono, correo
      FROM CLIENTE
      WHERE idCliente = ?
    `).get(resultado.lastInsertRowid);

    res.status(201).json(nuevoCliente);
  } catch (error) {
    console.error('Error al registrar cliente:', error);
    res.status(500).json({ error: 'No se pudo registrar el cliente.' });
  }
});

module.exports = router;
