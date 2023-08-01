const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');
const MultasUser = require("../models/incautacion.js"); // Asegúrate de que el modelo esté correctamente definido

module.exports = {
  name: 'incautar',
  alias: ["incautar"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }
    if (message.author.bot) return;
    if (!message.member.roles.cache.has("746801011250823190")) {
      return message.channel.send("No tienes los permisos necesarios para usar este comando.");
    }
    const autor = message.mentions.users.first();
    const matricula = args[1];
    const totalAPagar = args[2];
    const razon = args.slice(3).join(" ");
    if (!message.attachments.size || !message.attachments.first().height) {
      return message.channel.send("Debes adjuntar una foto para ejecutar el comando.");
    }
    if (!autor || !matricula || !totalAPagar || !razon) {
      return message.channel.send("Uso incorrecto del comando. Uso: s/incautar @user [matricula] [Dinero A pagar] [Razón]");
    }
    const embed = new MessageEmbed()
      .setColor("#FF0000")
      .setTitle("Incautación de bienes")
      .setDescription(`El usuario ${autor} ha sido incautado.`)
      .addFields(
        { name: "Matrícula", value: matricula },
        { name: "Total a pagar", value: totalAPagar },
        { name: "Razón", value: razon }
      )
      .setImage(message.attachments.first().url)
      .setTimestamp()
      .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
      try {
      const incautacionData = new MultasUser({
        userID: autor.id,
        matricula,
        totalAPagar,
        razon,
        timestamp: new Date()
      });
      await incautacionData.save();
      client.channels.cache.get('738157208394792981').send({ embeds: [embed] });
      message.delete();
    } catch (error) {
      console.error("Error al guardar la incautación en la base de datos:", error);
      message.channel.send("Ha ocurrido un error al guardar la incautación en la base de datos.");
    }
  }
};
