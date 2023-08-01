const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'delmulta',
	alias: ["delmulta"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.mentions.users.first() ||message.author
  const  MultaUser = require ("../models/multas.js")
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
  if(!args[0]){
    const sinarg = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Multa Eliminar")
      .setDescription("Tiene que poner la id de la multa. \n `s/delmulta [id]`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinarg]})
  }
  if(!args[0] || args[0].length < 24 || args[0].length > 24){
    const s16 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Multa Eliminar")
      .setDescription(`La id  || ${args[0] || "No Definido"} ||  tiene que ser una cadena de 24 caracteres.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s16]})
  }
  let multas = await MultaUser.findOne({_id: args[0]})
  if(!multas){
    const s6 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Multa Eliminar")
      .setDescription(`La id  || ${args[0] || "No Definido"} || no tiene asignado ninguna multa.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s6]})
  }
  const s7 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`📝 Multa Eliminada`)
      .setDescription(`- Nombre Del Infractor: <@${multas.user_id}>\n- Multa: Artículo ${multas.articulo} ${multas.multa}\n- Dinero De La Multa: ${multas.multa_dinero}€`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()

      
  message.channel.send({embeds:[s7]})
  const products = await MultaUser.findByIdAndDelete(args[0])
	}
};