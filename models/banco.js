const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    user_id: {
      type: String,
      unique: true
    },
    efectivo: {
        type: Number,
         default: 0
    },
    banco: {
        type: Number,
        default: 4000
    },
    dinero_negro: {
        type: Number,
         default: 0
    },
    heredero: {
        type: String,
          default: null
    }
})
module.exports = model("Bancos", productSchema)