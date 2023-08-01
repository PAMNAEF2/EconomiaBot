const {Schema , model} = require("mongoose")

const deuda = new Schema ({
    user_id: {
        type: String,
        unique: true,
        required: true
    },
    empresa: {
        type: String,
        required: true
    },
    data: {
      razon: {
        type: String,
        required: true
      },
      cantidad: {
        type: Number,
        required: true
      }
    }
})

module.exports = model("Deudas", deuda)