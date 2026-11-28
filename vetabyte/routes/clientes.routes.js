const express = require('express');
const db = require('../database/db');

const router = express.Router();

// GET /api/clientes - listar clientes
router.get('/', (req, res) => {
  try {
    const clientes = db.prepare(`
      SELECT idCliente AS id, nombre, telefono, correo
      FROM CLIENTE
      ORDER BY idCliente DESC
    `).all();

    res.json(clientes);
  } catch (error) {
    console.error('Error al consultar clientes:', error);
    res.status(500).json({
      error: 'No se pudieron consultar los clientes.'
    });
  }
});

// POST /api/clientes - registrar un cliente
router.post('/', (req, res) => {
  const nombre = typeof req.body.nombre === 'string'
    ? req.body.nombre.trim() : '';

  const telefono = typeof req.body.telefono === 'string'
    ? req.body.telefono.trim() : '';

  const correo = typeof req.body.correo === 'string'
    ? req.body.correo.trim() : '';

  if (!nombre) {
    return res.status(400).json({
      error: 'El nombre del cliente es obligatorio.'
    });
  }

  try {
    const resultado = db.prepare(`
      INSERT INTO CLIENTE (nombre, telefono, correo)
      VALUES (?, ?, ?)
    `).run(nombre, telefono || null, correo || null);

    const nuevoCliente = db.prepare(`
      SELECT idCliente AS id, nombre, telefono, correo
      FROM CLIENTE
      WHERE idCliente = ?
    `).get(resultado.lastInsertRowid);

    res.status(201).json(nuevoCliente);

  } catch (error) {
    console.error('Error al registrar cliente:', error);
    res.status(500).json({
      error: 'No se pudo registrar el cliente.'
    });
  }
});

// DELETE /api/clientes/:id - eliminar cliente
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID de cliente inválido.'
    });
  }

  try {
    const resultado = db.prepare(`
      DELETE FROM CLIENTE
      WHERE idCliente = ?
    `).run(id);

    if (resultado.changes === 0) {
      return res.status(404).json({
        error: 'Cliente no encontrado.'
      });
    }

    res.json({
      mensaje: 'Cliente eliminado correctamente.'
    });

  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    res.status(500).json({
      error: 'No se pudo eliminar el cliente.'
    });
  }
});

module.exports = router;
