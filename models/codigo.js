const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    articulo: {
      type: String,
      unique: true
    },
    descripcion: {
        type: String,
        unique: true
    },
    dinero: {
        type: Number
    },
})

module.exports = model("Codigo Penal", productSchema)