const mongoose = require('mongoose');

const incautacionSchema = new mongoose.Schema({
  userID: {
    type: String,
    required: true,
  },
  matricula: {
    type: String,
    required: true,
  },
  totalAPagar: {
    type: Number,
    required: true,
  },
  razon: {
    type: String,
    required: true,
  },
  pagado: {
    type: Boolean,
    default: false,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const MultasUser = mongoose.model('incautaciones', incautacionSchema);

module.exports = MultasUser;
