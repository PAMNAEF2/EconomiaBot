const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    user_id: {
      type: String
    },
    multa: {
        type: String
    },
    articulo: {
        type: String
    },
    multa_dinero: {
        type: Number,
        default: 0
    },
    vigente: {
        type: Boolean,
        default: true
    },
})

module.exports = model("Multas", productSchema)