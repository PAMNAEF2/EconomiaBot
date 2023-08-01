const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'bormulta',
  alias: ["bormulta"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.mentions.users.first() || message.author;
    const MultaUser = require("../models/multas.js");
    var perms = message.member.permissions.has("MANAGE_ROLES");
    if(!perms) {
        const sinperms = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  📝 Multa Eliminar")
        .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({embeds:[sinperms]})
    }    
    if (!args[0]) {
      const sinarg = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  📝 Borrar Multa")
        .setDescription("Tiene que mencionar al usuario que quieras borrarle la/s multa/s. \n `s/delmulta @[usuario]`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp();
      return message.channel.send({ embeds: [sinarg] });
    }

    if (!autor) {
      const s16 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  📝 Borrar Multa")
        .setDescription(`El usuario ${args[0] || "No definido"} no es un usuario válido.`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp();
      return message.channel.send({ embeds: [s16] });
    }

    const userId = autor.id;
    let multas = await MultaUser.findOne({ user_id: args[0] });

    const s7 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`📝 Multa Eliminada`)
      .setDescription(`Se le han eliminado todas las multas a ${autor}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();

    message.channel.send({ embeds: [s7] });
    await MultaUser.deleteMany({ user_id: userId });
  }
};
