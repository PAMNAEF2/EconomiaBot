const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  user_id: {
    type: String,
    required: true
  },
  item: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  devuelto: {
    type: Boolean,
    default: false
  }

});

module.exports = mongoose.model('historial', purchaseSchema);
