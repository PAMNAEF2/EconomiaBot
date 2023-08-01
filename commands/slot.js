const Discord = require("discord.js")
const mongoose = require('mongoose');
const Banco = require('../models/banco');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'slots',
  description: 'Juega a los slots y gana dinero',
  usage: '<cantidad>',
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const vender = new Discord.MessageEmbed()
    .setAuthor(message.member.displayName, message.author.displayAvatarURL())
    .setTitle("🎰 Casino")
    .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
    .setTimestamp()

    const apuesta = parseInt(args[0]);
    if (!apuesta || apuesta <= 99) {
        vender.setDescription(`Debes especificar una cantidad válida para apostar` || `Debe ser una apuesta mayor que a 100`)
      return message.channel.send({ embeds: [vender] })

    }
    
    const usuario = await Banco.findOne({ user_id: message.author.id });
    if (usuario.efectivo < apuesta) {
        vender.setDescription(`No tienes suficiente dinero para apostar esa cantidad`)
      return message.channel.send({ embeds: [vender] })

    }
    const resultados = ['🍇', '🍊', '🍐', '🍒', '🍋', '🍎'];
    const resultado1 = resultados[Math.floor(Math.random() * resultados.length)];
    const resultado2 = resultados[Math.floor(Math.random() * resultados.length)];
    const resultado3 = resultados[Math.floor(Math.random() * resultados.length)];
    if (resultado1 === resultado2 && resultado2 === resultado3) {
      const ganancia = apuesta * (Math.floor(Math.random() * 41) + 10) / 100;
      await Banco.updateOne({ user_id: message.author.id }, { $inc: { efectivo: ganancia } });
      vender.setDescription(`¡Ganaste ${ganancia}€! \n\ \n\ **Le salio:** \n\ [${resultado1}] [${resultado2}] [${resultado3}]`)
      return message.channel.send({ embeds: [vender] })
    } else {
      await Banco.updateOne({ user_id: message.author.id }, { $inc: { efectivo: -apuesta } });
      vender.setDescription(`Perdiste ${apuesta}€! \n\ \n\ **Le salio:** \n\ [${resultado1}] [${resultado2}] [${resultado3}]`)
      return message.channel.send({ embeds: [vender] })
    }
  },
};