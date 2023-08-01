const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');
const mongoose = require('mongoose');
const MultasUser = require("../models/incautacion.js"); // Asegúrate de que el modelo esté correctamente definido
const Bancos = require("../models/banco.js"); // Asegúrate de que el modelo de banco esté correctamente definido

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

      // Obtener la información bancaria del usuario que paga la incautación
      const userID = message.author.id;
      const banco = await Bancos.findOne({ user_id: userID });
      if (!banco) {
        return message.channel.send("No se encontró la información bancaria del usuario.");
      }

      // Verificar si el usuario tiene suficiente dinero en efectivo
      const totalAPagar = incautacion.totalAPagar;
      if (banco.efectivo < totalAPagar) {
        return message.channel.send("No tienes suficiente dinero en efectivo para pagar esta incautación.");
      }

      // Marcar la incautación como pagada y guardar los cambios en la base de datos
      incautacion.pagado = true;
      await incautacion.save();

      // Transferir el dinero al usuario con la ID 754319202617131068
      const receptorID = "754319202617131068";
      const receptorBanco = await Bancos.findOne({ user_id: receptorID });
      if (!receptorBanco) {
        return message.channel.send("No se encontró la información bancaria del receptor.");
      }
      receptorBanco.efectivo += totalAPagar;
      await receptorBanco.save();

      // Actualizar el efectivo del usuario que paga la incautación
      banco.efectivo -= totalAPagar;
      await banco.save();

      // Crear un embed para mostrar la confirmación de pago
      const embed = new MessageEmbed()
        .setColor("#00FF00")
        .setTitle("Pago de Incautación")
        .setDescription(`La incautación con ID ${incautacionID} ha sido marcada como pagada. El dinero ha sido transferido al usuario con la ID ${receptorID}.`)
        .addFields(
            { name: "Matrícula", value: incautacion.matricula },
            { name: "Total a pagar", value: incautacion.totalAPagar.toString() },
            { name: "Razón", value: incautacion.razon },
            { name: "Fecha", value: incautacion.timestamp.toISOString() }
          )
        .setTimestamp()
        .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
      
      message.channel.send({ embeds: [embed] });
    } catch (error) {
      console.error("Error al marcar la incautación como pagada:", error);
      message.channel.send("Ha ocurrido un error al marcar la incautación como pagada.");
    }
  }
};
