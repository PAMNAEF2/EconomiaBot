const { Schema, model } = require('mongoose');

const sugerenciaSchema = new Schema({
  autor: {
    type: String,
    required: true,
  },
  contenido: {
    type: String,
    required: true,
  },
  respuesta: {
    type: String,
    default: null,
  },
  aprobada: {
    type: String,
    default: null,
  },
  quienAprueba: {
    type: String,
    default: null,
  },
  reaccionesSi: {
    type: Number,
    default: 0,
  },
  reaccionesNo: {
    type: Number,
    default: 0,
  },
  messageId: {
    type: String,
    default: null,
  },
  fotoUsuario: {
    type: String,
    default: null,
  },
});

module.exports = model('Sugerencia', sugerenciaSchema);
