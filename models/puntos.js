const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    user_id: {
      type: String
    },
    puntos: {
      type: Number
    }
})
module.exports = model("PuntosModeracion", productSchema)