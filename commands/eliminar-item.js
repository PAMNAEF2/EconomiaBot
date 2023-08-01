const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'eliminar-item',
	alias: ["eliminar-item"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  if(message.author.bot) return;
  const autor = message.mentions.users.first()
  const Inv = require ("../models/inventario.js")
  var perms = message.member.permissions.has("MANAGE_ROLES");   
  if(!perms) {
      const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`🗑️ Eliminar Objeto`)
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinperms]})
  }  
    if(!args){
    const s3 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("️🗑️ Eliminar Objeto")
      .setDescription("`s/eliminar-item <user mencion> <cantidad> [nombre item]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s3]})
  }
  if(!autor){
    const s4 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🗑️ Eliminar Objeto")
      .setDescription("Usted no mencionó a la persona a la quiere quitarle un objeto. \n`s/eliminar-item <user mencion> <cantidad> [nombre item]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s4]})
  }
  let bal = await Inv.findOne({userid: autor.id})
  if(!args[1]){
    const s5 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🗑️ Eliminar Objeto")
      .setDescription("Usted no ha puesto la cantidad de objetos que va ha eliminar.\n`s/eliminar-item <user mencion> <cantidad> [nombre item]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s5]})
  }
  const inv = bal.items
  if(args[1] > inv.filter(x => x == args.slice(2).join(" ")).length){
    const s6 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🗑️ Eliminar Objeto")
      .setDescription("El usuario no cuenta con la cantidad necesaria en su inventario.\n`s/eliminar-item <user mencion> <cantidad> [nombre item]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s6]})
  }
  if(!bal.items.includes(args.slice(2).join(" "))){
    const s7 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🗑️ Eliminar Objeto")
      .setDescription(`El usuario no tiene en su inventario ningun objeto que se llame ${args.slice(2).join("")}.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s7]})
  }
  if(args[1] <= 0){
    const menos = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🗑️ Eliminar Objeto")
      .setDescription(`No se puede quitar un numero inferior a cero de objetos a un usario.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[menos]})
    }
  var index = bal.items.indexOf(args.slice(2).join(" "))
    bal.items.splice(index, args[1])
    bal.save()
  const s8 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🗑️ Eliminar Objeto")
      .setDescription(`Al usuario ${autor} se le ha removido el objeto ${args[1]}x ${args.slice(2).join(" ")} de su inventario.`) 
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s8]})
	}
};