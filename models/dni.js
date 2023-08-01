const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    user_id: {
      type: String,
      required: true
    },
    nombre: {
        type: String
    },
    apellido1: {
        type: String
    },
    apellido2: {
        type: String
    },
    edad: {
        type: String
    },
    nacionalidad: {
        type: String
    },
    sexo: {
        type: String
    }
})
module.exports = model("userdnisv2", productSchema)