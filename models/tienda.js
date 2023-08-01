const { Schema , model } = require("mongoose")
const productSchema = new Schema ({
    objeto: { type: String, unique: true },
    nombre: String,
    data: {
     precio: Number,
     descripcion: Schema.Types.Mixed // String = Tiene Descripcion || Null = No Tiene Descripcion
    },
    stock: Schema.Types.Mixed // Number = Stock || Null = Infinito
  })
module.exports = model("tienda", productSchema)