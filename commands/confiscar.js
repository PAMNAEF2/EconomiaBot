const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'confiscar',
  alias: ["confiscar"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const Inv = require("../models/inventario.js")
    const Objeto = require("../models/objeto.js")
    const autor = message.mentions.users.first()
    if (message.member.roles.cache.find(rol => rol.id === "708810667657920570") || message.member.roles.cache.find(rol => rol.id === "1007464308231376899") || message.member.roles.cache.find(rol => rol.id === "1072597220764950589")) {
      if (!autor) {
        const user = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":no_entry_sign: `Error` `|`  🔫 Confiscar")
          .setDescription("Debe mencionar a un usuario al que le desea confiscar un arma. \n `s/confiscar <user mencion> [nombre arma]`")
          .setColor("RED")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [user] })
      }
      if (!args) {
        const sac0 = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":no_entry_sign: `Error` `|`  🔫 Confiscar")
          .setDescription("Debe poner el arma que desea confiscar.\n s/confiscar <user mencion> [nombre arma]")
          .setColor("RED")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [sac0] })
      }
      let bal = await Inv.findOne({ userid: autor.id }).exec()
      let bals = await Objeto.findOne({ objeto: args.slice(1).join(" ") }).exec()
      const s4 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  🔫 Confiscar")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      if (!bal) {
        s4.setDescription(`El usuario ${autor} no posee en su inventario en objeto ${args.slice(1).join(" ")}.`)
        return message.channel.send({ embeds: [s4] })
      }
      if (!bal.items.includes(args.slice(1).join(" "))) {
        s4.setDescription(`El usuario ${autor} no posee en su inventario en objeto ${args.slice(1).join(" ")}.`)
        return message.channel.send({ embeds: [s4] })
      }
      if (bals.data.tipo != "arma") {
        s4.setDescription(`El objeto ${args.slice(1).join(" ")} no es un arma.`)
        return message.channel.send({ embeds: [s4] })
      }
      var index = bal.items.indexOf(args.slice(1).join(" "))
      bal.items.splice(index, 1)
      bal.save()
      s4.setTitle("🔫 Confiscar")
      s4.setDescription(`Se le ha removido con exito al usuario ${autor} el arma ${args.slice(1).join(" ")}.`)
        .setColor("RANDOM")
        const logs = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        s4.setTitle("🔫 Confiscar")
        .setDescription(`**El usuario ${message.author} a confiscado al usuario ${autor}** el arma ${args.slice(1).join(" ")}.`)
        .setColor("RANDOM")
        .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
        client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})
      message.channel.send({ embeds: [s4] })
    } else {
      const s5 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  🔫 Confiscar")
        .setDescription(`Necesitas ser CNP, GC o Local para usar este comando.`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [s5] })
    }
  }
};