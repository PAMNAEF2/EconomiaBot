const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');
module.exports = {
  name: 'sacar',
  alias: ["sac"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autor = message.author
    const Banco = require("../models/banco.js")
    let bal = await Banco.findOne({ user_id: autor.id })
    const sacar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🚫 `Error` `|`  🪙  Sacar")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    /*if(!message.member.roles.cache.find(rol => rol.id === '748160726228533248')){
      sacar.setDescription(`Para usar este comando necesitas el rol <@&748160726228533248>.`)
      return message.channel.send({embeds:[sacar]}) 
    }*/
    if (!args[0]) {
      sacar.setDescription(`Debe seleccionar la cantidad exacta para el retiro, si desea retirar todo su dinero de su cuenta bancaria escriba: todo`)
      return message.channel.send({ embeds: [sacar] })
    } if (isNaN(args[0])) {
      if (args[0] == "todo") {
        if (0 >= bal.banco) {
          sacar.setDescription(`Usted no cuenta con la cantidad necesaria en su cuenta bancaria.`)
          return message.channel.send({ embeds: [sacar] })
        }
        const incre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `${bal.banco}` } })
        incre2.save()
        const decre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { banco: `-${bal.banco}` } })
        decre2.save()
        sacar.setTitle("🪙  Sacar")
        sacar.setColor("RANDOM")
        sacar.setDescription("Usted a retirado la cantidad de " + bal.banco + "€ de su cuenta bancaria a efectivo.")
        const logs = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("🪙  Sacar")
        .setDescription(`**El usuario ${message.author} ha retirado la cantidad de ${bal.banco}€`)
        .setColor("RANDOM")
        .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
        client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})        
        return message.channel.send({ embeds: [sacar] })
      }
      sacar.setDescription("Debe poner un numero.\n `s/sacar [cantidad de dinero]`")
      return message.channel.send({ embeds: [sacar] })
    }
    if (args[0] > bal.banco) {
      sacar.setDescription(`Usted no cuenta con la cantidad necesaria en su cuenta bancaria.`)
      return message.channel.send({ embeds: [sacar] })
    }
    if (args[0] <= 0) {
      sacar.setDescription(`No se puede sacar un numero inferior a cero de su cuenta.`)
      return message.channel.send({ embeds: [sacar] })
    }
    const incre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: Math.round(args[0]) } })
    incre.save()
    const decre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { banco: `-${Math.round(args[0])}` } })
    decre.save()
    sacar.setTitle("🪙  Sacar")
    sacar.setColor("RANDOM")
    sacar.setDescription("Usted a retirado la cantidad de " + Math.round(args[0]) + "€ de su cuenta bancaria a efectivo.")
    const logs = new Discord.MessageEmbed()
    .setAuthor(message.member.displayName, message.author.displayAvatarURL())
    .setTitle("🪙  Sacar")
    .setDescription(`**El usuario ${message.author} ha retirado la cantidad de ${Math.round(args[0])}€`)
    .setColor("RANDOM")
    .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
    .setTimestamp()
    client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})        
    message.channel.send({ embeds: [sacar] })

  }
};