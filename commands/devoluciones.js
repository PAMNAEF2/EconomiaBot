const Refund = require("../models/devolucion.js");
const Discord = require("discord.js");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: "verdevoluciones",
  description: "Ver las devoluciones realizadas",
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    try {
      const devoluciones = await Refund.find({ user_id: message.author.id });
      if (!devoluciones.length) {
        const noDevoluciones = new Discord.MessageEmbed()
          .setTitle("Devoluciones")
          .setDescription(`No se han encontrado devoluciones para este usuario.`)
          .setColor("RANDOM")
          .setTimestamp();
        return message.channel.send({ embeds: [noDevoluciones] });
      }
      const devolucionesEmbed = new Discord.MessageEmbed()
        .setTitle(`Devoluciones de ${message.author.tag}`)
        .setDescription(`Estas son las devoluciones que has realizado:`)
        .setColor("RANDOM")
        .setTimestamp();
      devoluciones.forEach((devolucion) => {
        const fecha = new Date(devolucion.date_requested);
        devolucionesEmbed.addField(
          `Devolución #${devolucion.id}`,
          `Cantidad devuelta: ${devolucion.refund_amount}€ \nFecha: ${fecha.toLocaleString()}`
        );
      });
      return message.channel.send({ embeds: [devolucionesEmbed] });
    } catch (error) {
      console.error(error);
      const errorEmbed = new Discord.MessageEmbed()
        .setTitle("Error")
        .setDescription(`Ha ocurrido un error al buscar las devoluciones. Por favor, intenta de nuevo más tarde.`)
        .setColor("RANDOM")
        .setTimestamp();
      return message.channel.send({ embeds: [errorEmbed] });
    }
  },
};
