const { Schema , model } = require("mongoose")

const productSchema = new Schema ({
    objeto: { type: String, unique: true },
    data: {
        usable: Boolean,
        ilegal: Boolean,    
        tipo: String, // Aca iria lo de propiedad_mediana, grande, arma, coche, etc...
        roles_dar: {String, default: 0},
        roles_quitar: {String, default: 0},
        roles_necesitas: {String, default: 0},
        ubicacion: { type: Schema.Types.Mixed, default: null } // Null si no es propiedad | String con la ubicacion
   }
})
module.exports = model("Objeto", productSchema)