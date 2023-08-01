const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'ruleta',
  alias: ["ruleta"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autor = message.mentions.users.first() || message.author
    const Banco = require("../models/banco.js")
    const iniciativa = require("../funciones/iniciativas.js")
    if (await iniciativa.verificariniciativaprivada(client.user.id, message)) return;
    let bal = await Banco.findOne({ user_id: autor.id })
    let bot = await Banco.findOne({ user_id: client.user.id })
    const { apuestaganancia, impuestoscasino } = require("../info.json")
    if (!args[0]) {
      const dep = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  🎰 Casino")
        .setDescription("Debe seleccionar la cantidad exacta para apostar.\n `s/ruleta [cantidad de dinero] [color/numero]`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [dep] })
    }
    if (!args[1]) {
      const dep1 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  🎰 Casino")
        .setDescription("Valor no valido, solo se puede apostar al rojo o al negro / tambien puede apostar con numeros entre el 0 y el 37. \n `s/ruleta [cantidad de dinero] [color/numero]`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [dep1] })
    }
    if (isNaN(args[0])) {
      const deps = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  🎰 Casino")
        .setDescription("Debe poner un numero. \n `s/ruleta [cantidad de dinero] [color/numero]`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [deps] })
    }
    if (args[0] > bal.efectivo) {
      const di = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  🎰 Casino")
        .setDescription(`Usted no cuenta con la cantidad necesaria en efectivo.`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [di] })
    }
    if (args[0] > 5000 || args[0] < 100) {
      const di2 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  🎰 Casino")
        .setDescription((args[0] > 5000) ? `Lo maximo que se puede apostar son 5000€` : `Lo minimo que se puede apostar son 100€`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [di2] })
    }
    const numero = Math.floor(Math.random() * (37 - 0)) + 0
    if (!isNaN(args[1])) {
      if (args[1] < 0 || args[1] > 37) {
        const di1 = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":no_entry_sign: `Error` `|`  🎰 Casino")
          .setDescription("Solo puedes apostar con numeros entre el 0 y el 37. \n `s/ruleta [cantidad de dinero] [color/numero]`")
          .setColor("RED")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [di1] })
      }
      const decre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `-${args[0]}` } })
      decre.save()
      let colornumero = "rojo"
      if (numero == 0 || numero == 37) {
        colornumero = "verde"
      } else if (numero % 2 == 0) {
        colornumero = "negro"
      }
      const casino = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("🎰 Casino")
        .setDescription((numero == args[1]) ? `Has realizado una apuestaganancia de ${args[0]}€ al ${args[1]}.\nLa pelota aterrizó en: **${colornumero} ${numero}**\n Has ganado ${Math.round(args[0] * 2) - args[0]}€ | impuestoscasino:- ${Math.round((args[0] * 2) * impuestoscasino)}€` : `Has realizado una apuestaganancia de ${args[0]}€ al ${args[1]}.\nLa pelota aterrizó en: **${colornumero} ${numero}**\n No has ganado :(`)
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      if (numero == args[1]) {
        const incre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `${Math.round(args[0] * 2 - ((args[0] * 2) * impuestoscasino))}` } })
        incre.save()
        const incre7 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { banco: `${Math.round((args[0] * 2) * impuestoscasino)}` } })
        incre7.save()
        const increpro10 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${Math.round(args[0] * 2)}` } })
        increpro10.save()
      } else {
        const incre2 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `${Math.round(args[0] - (args[0] * impuestoscasino))}` } })
        incre2.save()
        const incre4 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { banco: `${Math.round(args[0] * impuestoscasino)}` } })
        incre4.save()
      }
      return message.channel.send({ embeds: [casino] })
    } else {
      if (args[1] == "negro" || args[1] == "rojo" || args[1] == "verde") {
        const decre1 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `-${args[0]}` } })
        decre1.save()
        let color = "rojo"
        if (numero == 0 || numero == 37) {
          color = "verde"
        } else if (numero % 2 == 0) {
          color = "negro"
        }
        const casino = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle("🎰 Casino")
          .setDescription((color == args[1]) ? `Has realizado una apuestaganancia de ${args[0]}€ al ${args[1]}.\nLa pelota aterrizó en: **${color} ${numero}**\n Has ganado ${Math.round(args[0] * apuestaganancia) - args[0]}€ | impuestoscasino:- ${Math.round((args[0] * apuestaganancia) * impuestoscasino)}€ ` : `Has realizado una apuestaganancia de ${args[0]}€ al ${args[1]}.\nLa pelota aterrizó en: **${color} ${numero}**\n No has ganado :(`)
          //(numero%2==0)?"Negro":"Rojo"
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        if (color == args[1]) {
          const incre3 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `${Math.round(args[0] * apuestaganancia - ((args[0] * apuestaganancia) * impuestoscasino))}` } })
          incre3.save()
          const incre6 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { banco: `${Math.round((args[0] * apuestaganancia) * impuestoscasino)}` } })
          incre6.save()
          const increpro11 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${Math.round(args[0] * apuestaganancia)}` } })
          increpro11.save()
        } else {
          const incre5 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `${Math.round(args[0] - (args[0] * impuestoscasino))}` } })
          incre5.save()
          const incre6 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { banco: `${Math.round(args[0] * impuestoscasino)}` } })
          incre6.save()
        }
        return message.channel.send({ embeds: [casino] })
      } else {
        const casino1 = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":no_entry_sign: `Error` `|`  🎰 Casino")
          .setDescription("Valor no valido, solo se puede apostar al rojo o al negro o al verde.\n `s/ruleta [cantidad de dinero] [color/numero]`")
          .setColor("RED")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [casino1] })
      }
    }
  }
};