const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    user_id: {
      type: String,
      unique: true
    },
    data: {
      objetoalquiler: {
        type: String,
        unique: true
      },
      pago: Number
    }
})
module.exports = model("Alquiler", productSchema)