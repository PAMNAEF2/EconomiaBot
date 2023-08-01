const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'remover-dinero',
	alias: ["rem-din"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autors = message.mentions.users.first() 
  var perms = message.member.permissions.has("MANAGE_ROLES");
  const  Banco = require ("../models/banco.js")
  if(!perms) {
      const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Remover Dinero")
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinperms]})
  }  
  if(!autors){
    const user = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Remover Dinero")
      .setDescription("Debe mencionar a un usuario para remover el dinero.\n`s/remover-dinero <user mencion> <tipo> [cantidad]`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[user]})
  }
  if(!args[1]){
      const sac1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Remover Dinero")
      .setDescription("Debe seleccionar si es negro/efectivo/banco.\n`s/remover-dinero <user mencion> <tipo> [cantidad]` \n **Ejemplo:** s/remover-dinero @nel negro 100")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sac1]})
    }
  if(!args[2]){
      const sa = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Remover Dinero")
      .setDescription("Debe seleccionar la cantidad exacta para remover a otro usuario.\n`s/remover-dinero <user mencion> <tipo> [cantidad]` \n **Ejemplo:** s/remover-dinero @nel negro 100")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sa]})
  }  if(isNaN(args[2])){
      const s = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Remover Dinero")
      .setDescription("Debe poner un numero.\n`s/remover-dinero <user mencion> <tipo> [cantidad]` \n **Ejemplo:** s/remover-dinero @nel negro 100")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[s]})
    } 
    let bal = await Banco.findOne({user_id: autors.id})
    const max = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Remover Dinero")
      .setDescription(`Parace que ha sucedido un error, la cantidad de dinero de un usuario no puede inferior los 0€`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const negativo = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Remover Dinero")
      .setDescription(`¿? La cantidad no puede ser igual o inferior a 0€`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if(args[1] == "efectivo"){
      if((args[2])<=0) return message.channel.send({embeds:[negativo]})
      if((bal.efectivo -args[2])<0) return message.channel.send({embeds:[max]})
      const incre = await Banco.findOneAndUpdate({user_id: autors.id}, {$inc: {efectivo: `-${Math.round(args[2])}`}})
      incre.save()
      const pays = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Remover Dinero")
      .setDescription(`Se le ha removido ${Math.round(args[2])}€ de dinero efectivo al usuario ${autors}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[pays]})
    } if(args[1] == "negro"){
      if((args[2])<=0) return message.channel.send({embeds:[negativo]})
      if((bal.dinero_negro -args[2])<0) return message.channel.send({embeds:[max]})
      const incre1 = await Banco.findOneAndUpdate({user_id: autors.id}, {$inc: {dinero_negro: `-${Math.round(args[2])}`}})
      incre1.save()
      const payn = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Remover Dinero")
      .setDescription(`Se le ha removido ${Math.round(args[2])}€ de dinero negro al usuario ${autors}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[payn]})
    }
    if(args[1] == "banco"){
      if((args[2])<=0) return message.channel.send({embeds:[negativo]})
      if((bal.banco -args[2])<0) return message.channel.send({embeds:[max]})
      const incre2 = await Banco.findOneAndUpdate({user_id: autors.id}, {$inc: {banco: `-${Math.round(args[2])}`}})
      incre2.save()
      const payn = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Remover Dinero")
      .setDescription(`Se le ha removido ${Math.round(args[2])}€ de dinero de la cuenta bancaria al usuario ${autors}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[payn]})
    }
	}
};