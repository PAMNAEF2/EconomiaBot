const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'depositar',
  alias: ["dep"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.author
    const Banco = require("../models/banco.js")
    let bal = await Banco.findOne({ user_id: autor.id })
    const userdep = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :classical_building:  Depositar")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    /*if(!message.member.roles.cache.find(rol => rol.id === '748160726228533248')){
      userdep.setDescription(`Para usar este comando necesitas el rol <@&748160726228533248>.`)
      return message.channel.send({embeds:[userdep]})
    }*/
    if (!args[0]) {
      const dep = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  :classical_building:  Depositar")
        .setDescription("Debe seleccionar la cantidad exacta para depositar en su cuenta bancaria, si desea depositar todo su dinero de su cuenta bancaria escriba: todo\n `s/depositar [cantidad de dinero]`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [dep] })
    }
    if (isNaN(args[0])) {
      if (args[0] == "todo") {
        if (0 >= bal.efectivo) {
          userdep.setDescription(`Usted no cuenta con la cantidad necesaria en su cuenta bancaria.`)
          return message.channel.send({ embeds: [userdep] })
        }
        const incre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { banco: `${bal.efectivo}` } }).exec()
        incre2.save()
        const decre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `-${bal.efectivo}` } }).exec()
        decre2.save()
        const todo = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":classical_building:  Depositar")
          .setDescription("Usted a depositado la cantidad de " + bal.efectivo + "€ en su cuenta bancaria.")
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [todo] })
      }
      const deps = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  :classical_building:  Depositar")
        .setDescription("Debe poner un numero. \n `s/depositar [cantidad de dinero]`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [deps] })
    } if (args[0] > bal.efectivo) {
      const di = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  :classical_building:  Depositar")
        .setDescription(`Usted no cuenta con la cantidad necesaria en efectivo.`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [di] })
    }
    if (args[0] <= 0) {
      const menos = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  :classical_building:  Depositar")
        .setDescription(`No se puede depositar un numero inferior a cero en su cuenta.`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [menos] })
    }
    const incre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { banco: Math.round(args[0]) } }).exec()
    incre.save()
    const decre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `-${Math.round(args[0])}` } }).exec()
    decre.save()
    let embedfinal = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":classical_building:  Depositar")
      .setDescription("Usted a depositado la cantidad de " + Math.round(args[0]) + "€ en su cuenta bancaria.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      const logs = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":classical_building:  Depositar")
      .setDescription(`**El usuario ${message.author} ha depositado en su cuenta bancaria **` + Math.round(args[0]))
      .setColor("RANDOM")
      .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})
  
    message.channel.send({ embeds: [embedfinal] })
  }
};