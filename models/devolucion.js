const mongoose = require('mongoose');

const refundSchema = new mongoose.Schema({
  user_id: {
    type: String,
    required: true
  },
  date_requested: {
    type: Date,
    default: Date.now
  },
  refund_amount: {
    type: Number,
    required: true
  },
});

module.exports = mongoose.model('devolucion', refundSchema);
