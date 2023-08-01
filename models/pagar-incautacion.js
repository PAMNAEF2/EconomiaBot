const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');
const mongoose = require('mongoose');
const MultasUser = require("../models/incautacion.js"); // Asegúrate de que el modelo esté correctamente definido

module.exports = {
  name: 'pagar-incautacion',
  alias: ["pagar-incautacion"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }
    if (message.author.bot) return;
    const incautacionID = args[0];
    if (!incautacionID) {
      return message.channel.send("Debes proporcionar el ID de la incautación que deseas marcar como pagada.");
    }

    try {
      // Convertir el ID en un objeto ObjectId
      const objID = mongoose.Types.ObjectId(incautacionID);

      // Buscar la incautación en la base de datos por su ID
      const incautacion = await MultasUser.findById(objID);

      if (!incautacion) {
        return message.channel.send("No se encontró ninguna incautación con ese ID.");
      }

      // Verificar si la incautación ya está pagada
      if (incautacion.pagado) {
        return message.channel.send("La incautación ya está marcada como pagada.");
      }

      // Marcar la incautación como pagada y guardar los cambios en la base de datos
      incautacion.pagado = true;
      await incautacion.save();

      // Enviar mensaje de texto para mostrar la confirmación de pago
      message.channel.send(`La incautación con ID ${incautacionID} ha sido marcada como pagada.`);
    } catch (error) {
      console.error("Error al marcar la incautación como pagada:", error);
      message.channel.send("Ha ocurrido un error al marcar la incautación como pagada.");
    }
  }
};
