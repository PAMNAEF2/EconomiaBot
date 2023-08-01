const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    user_id: {
      type: Number
    },
    fecha: {
        type: Date,
        default: new Date()
    },
    puntos: {
        type: Number,
        default: 0
    },
    itv_azul: {
        type: Boolean,
        default: true
    },
    itv_rojo: {
        type: Boolean,
        default: true
    },
    itv_amarillo: {
        type: Boolean,
        default: true
    },
    itv_verde: {
        type: Boolean,
        default: true
    },
    perm_b: {
        type: Boolean,
        default: true
    },
    perm_c1: {
        type: Boolean,
        default: true
    },
    perm_c: {
        type: Boolean,
        default: true
    },
    perm_d1: {
        type: Boolean,
        default: true
    },
    perm_de: {
        type: Boolean,
        default: true
    },
})

module.exports = model("carnetconducir", productSchema)