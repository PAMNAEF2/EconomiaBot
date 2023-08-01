const { Schema , model } = require("mongoose")
const productSchema = new Schema ({
    userid: { type: String, unique: true },
    items: Array
})
module.exports = model("Inventario", productSchema)