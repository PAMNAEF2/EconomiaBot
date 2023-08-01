const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'pagar-negro',
  alias: ["pagar-negro"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autors = message.mentions.users.first()
    const autor = message.author
    const Banco = require("../models/banco.js")
    let bal = await Banco.findOne({ user_id: autor.id })
    const pagarerror = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Pagar Dinero Negro")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!autors) {
      pagarerror.setDescription("Usted no mencionó a la persona que se le va a realizar el pago.\n `s/pagar-negro <user mencion> [cantidad de dinero]`")
      return message.channel.send({ embeds: [pagarerror] })
    }
    if (autors.id == message.author.id) {
      pagarerror.setDescription(`Usted no puede pagarse a si mismo.`)
      return message.channel.send({ embeds: [pagarerror] })
    }
    let usuario = await Banco.findOne({ user_id: autors.id }).exec()
    if (!usuario) {
      pagarerror.setDescription(`El usuario no posee una cuenta bancaria.`)
      return message.channel.send({ embeds: [pagarerror] })
    }
    if (!args[1]) {
      pagarerror.setDescription(`Debe seleccionar la cantidad exacta para dar a otro usuario, si desea dar todo su dinero en negro escriba: todo`)
      return message.channel.send({ embeds: [pagarerror] })
    }
    if (isNaN(args[1])) {
      if (args[1] == "todo") {
        if (0 >= bal.dinero_negro) {
          pagarerror.setDescription(`Usted no cuenta con la cantidad necesaria en negro.`)
          return message.channel.send({ embeds: [pagarerror] })
        }
        const incre = await Banco.findOneAndUpdate({ user_id: autors.id }, { $inc: { dinero_negro: `${bal.dinero_negro}` } })
        incre.save()
        const decre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `-${bal.dinero_negro}` } })
        decre.save()
        const todo = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":euro:  Pagar Dinero Negro")
          .setDescription(`Usted a pagado la cantidad de ${bal.dinero_negro}€ de dinero negro al usuario ${autors}`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
          const logs = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":euro:  Pagar Dinero Negro")
          .setDescription(`**El usuario ${message.author} le a pagado al usuario ${autors}** la cantidad de ${bal.dinero_negro}€ de dinero negro`)
          .setColor("RANDOM")
          .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
          client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})      
        return message.channel.send({ embeds: [todo] })
      }
      pagarerror.setDescription("Debe poner un numero. \n `s/pagar-negro <user mencion> [cantidad de dinero]`")
      return message.channel.send({ embeds: [pagarerror] })
    } if (args[1] > bal.dinero_negro) {
      pagarerror.setDescription(`Usted no cuenta con la cantidad necesaria en negro.`)
      return message.channel.send({ embeds: [pagarerror] })
    }
    if (args[1] <= 0) {
      pagarerror.setDescription(`No se puede pagar un numero inferior a cero a un usuario.`)
      return message.channel.send({ embeds: [pagarerror] })
    }
    const incre1 = await Banco.findOneAndUpdate({ user_id: autors.id }, { $inc: { dinero_negro: `${Math.round(args[1])}` } }).exec()
    incre1.save()
    const decre1 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `-${Math.round(args[1])}` } }).exec()
    decre1.save()
    const pay = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Pagar Dinero Negro")
      .setDescription(`Usted a pagado la cantidad de ${Math.round(args[1])}€ de dinero negro al usuario ${autors}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      const logs = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Pagar Dinero Negro")
      .setDescription(`**El usuario ${message.author} le a pagado al usuario ${autors}** la cantidad de ${Math.round(args[1])}€ de dinero negro`)
      .setColor("RANDOM")
      .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})      
    return message.channel.send({ embeds: [pay] })
  }
};