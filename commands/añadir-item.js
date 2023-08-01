const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'añadir-item',
  alias: ["añadir-item"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autor = message.mentions.users.first()
    const Inv = require("../models/inventario.js")
    const Objeto = require("../models/objeto.js")
    var perms = message.member.permissions.has("MANAGE_ROLES");
    if (!perms) {
      const sinperms = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(`📦 Añadir Objeto`)
        .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [sinperms] })
    }
    if (!args) {
      const s3 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("️📦 Añadir Objeto")
        .setDescription("`s/añadir-item <user mencion> <cantidad> [nombre item]`")
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [s3] })
    }
    if (!autor) {
      const s4 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("📦 Añadir Objeto")
        .setDescription("Usted no mencionó a la persona a la quiere añadir un objeto. \n`s/añadir-item <user mencion> <cantidad> [nombre item]`")
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [s4] })
    }
    let bal = await Inv.findOne({ userid: autor.id })
    if (!args[1]) {
      const s5 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("📦 Añadir Objeto")
        .setDescription("Usted no ha puesto la cantidad de objetos que va ha añadir.\n`s/añadir-item <user mencion> <cantidad> [nombre item]`")
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [s5] })
    }
    if (args[1] > 10) {
      const s6 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("📦 Añadir Objeto")
        .setDescription("No se puede añadir más de 10 objetos a un usuario.\n`s/añadir-item <user mencion> <cantidad> [nombre item]`")
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [s6] })
    }
    if (args[1] <= 0) {
      const menos = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("📦 Añadir Objeto")
        .setDescription(`No se puede añadir un numero inferior a cero de objetos a un usario.`)
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [menos] })
    }
    argsitem = args.slice(2).join(" ")
    let bals = await Objeto.findOne({ objeto: argsitem }).exec()
    if (!bals) {
      const noexiste = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("📦 Añadir Objeto")
        .setDescription(`El objeto ${argsitem} no existe.`)
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [noexiste] })
    }
    if (!bal) {
      const nuevo_inv = new Inv({
        userid: autor.id,
        items: argsitem
      })

      nuevo_inv.save((err, document) => {
        if (err) console.log(err);
        console.log(document)
      })
      if (args[1] > 1) {
        let copias = bal.items.slice();
        for (i = 0; i < args[1]; i++) {
          copias.push(argsitem)
        }
        const incresoss = await Inv.updateOne({ userid: autor.id }, {
          $set: {
            items: copias
          }
        }).exec()
        //incresoss.save()
      }
    } else {
      let copia = bal.items.slice();
      for (i = 0; i < args[1]; i++) {
        copia.push(argsitem)
      }
      const incres = await Inv.updateOne({ userid: autor.id }, {
        $set: {
          items: copia
        }
      }).exec()
      //incres.save();
    }
    const s8 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("📦 Añadir Objeto")
      .setDescription(`Al usuario ${autor} se le ha añadido el objeto ${args[1]}x ${args.slice(2).join(" ")} a su inventario.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({ embeds: [s8] })
  }
};