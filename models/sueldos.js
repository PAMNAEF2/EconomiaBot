const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    servidor_id: {
      type: String
    },
    rol: {
        type: String,
        unique: true
    },
    dinero: {
        type: Number,
    },
    tiempo: {
        type: Number,
        default: 72
    }
})
module.exports = model("Sueldos", productSchema)