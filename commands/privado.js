const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'privado',
  alias: ["privado"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autors = message.mentions.users.first()
    const Banco = require("../models/banco.js")
    const iniciativa = require("../funciones/iniciativas.js")
    if (await iniciativa.verificariniciativaprivada(client.user.id, message)) return;
    const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Privado")
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const errorprivado = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Privado")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const pays = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Privado")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    var perms = message.member.permissions.has("MANAGE_ROLES");
    if (!perms) {
      const sinperms = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  :euro:  Privado")
        .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [sinperms] })
    }  /*
  var ids = ['658665268423163925','679100345992871962'];
	if (!ids.includes(message.author.id)) return message.channel.send({embeds: [sinperms]})
  */
    if (!autors) {
      errorprivado.setDescription("Debe mencionar a un usuario para darle el dinero. \n `s/privado <user mencion> <tipo> [cantidad]`")
      return message.channel.send({ embeds: [errorprivado] })
    }
    if (!args[1]) {
      errorprivado.setDescription("Debe elegir el tipo efectivo / negro. \n `s/privado <user mencion> <tipo> [cantidad]`")
      return message.channel.send({ embeds: [errorprivado] })
    }
    if (isNaN(args[2])) {
      errorprivado.setDescription("La cantidad de dinero debe ser un numero. \n `s/privado <user mencion> <tipo> [cantidad]`")
      return message.channel.send({ embeds: [errorprivado] })
    }
    if (args[2] <= 0) {
      errorprivado.setDescription(`No se puede dar un numero igual o inferior 0€.`)
      return message.channel.send({ embeds: [errorprivado] })
    }

    if (args[1] == "efectivo") {
      pays.setDescription(`Se le ha añadido ${Math.round(args[2])}€ de dinero efectivo al usuario ${autors}`)
      const incre = await Banco.findOneAndUpdate({ user_id: autors.id }, { $inc: { efectivo: `${Math.round(args[2])}` } })
      incre.save()
      const incre2 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${Math.round(args[2])}` } })
      incre2.save()
    } else if (args[1] == "negro") {
      pays.setDescription(`Se le ha añadido ${Math.round(args[2])}€ de dinero negro al usuario ${autors}`)

      const incre = await Banco.findOneAndUpdate({ user_id: autors.id }, { $inc: { dinero_negro: `${Math.round(args[2])}` } })
      incre.save()
      const incre2 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${Math.round(args[2])}` } })
      incre2.save()
    } else {
      errorprivado.setDescription("Valor no valido, el tipo tiene que ser efectivo / negro. \n `s/privado <user mencion> <tipo> [cantidad]`")
      return message.channel.send({ embeds: [errorprivado] })
    }

    return message.channel.send({ embeds: [pays] })
  }
};