const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'añadir-dinero',
	alias: ["añadir-dinero"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autors = message.mentions.users.first() 
  const autor = message.author
  var perms = message.member.permissions.has("ADMINISTRATOR"); 
  const  Banco = require ("../models/banco.js")
  const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Añadir Dinero")
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  if(!perms) return message.channel.send({embeds:[sinperms]}) 
  var ids = ['658665268423163925','679100345992871962'];
	if (!ids.includes(message.author.id)) return message.channel.send({embeds:[sinperms]})
  if(!autors){
    const user = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Añadir Dinero")
      .setDescription("Debe mencionar a un usuario para darle el dinero. \n `s/añadir-dinero <user mencion> <tipo> [cantidad]`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[user]})
  }
  if(!args[1]){
      const sac0 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Añadir Dinero")
      .setDescription("Debe seleccionar si es negro/efectivo.\n`s/añadir-dinero <user mencion> <tipo> [cantidad]`\n **Ejemplo:** s/añadir-dinero @nel negro 100")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sac0]})
    }
  if(!args[2]){
      const sa = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Añadir Dinero")
      .setDescription("Debe seleccionar la cantidad exacta para dar a otro usuario. \n`s/añadir-dinero <user mencion> <tipo> [cantidad]`\n **Ejemplo:** s/añadir-dinero @nel negro 100")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sa]})
  }  if(isNaN(args[2])){
      const s = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Añadir Dinero")
      .setDescription("Debe poner un numero.\n`s/añadir-dinero <user mencion> <tipo> [cantidad]` \n **Ejemplo:** s/añadir-dinero @nel negro 100")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[s]})
    } 
    let bal = await Banco.findOne({user_id: autors.id}).exec()
      const max = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro:  Añadir Dinero")
      .setDescription(`Parace que ha sucedido un error, la cantidad de dinero de un usuario no puede sobrepasar los 1000000000€`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if(args[1] == "banco"){
      const incr3 = await Banco.findOneAndUpdate({user_id: autors.id}, {$inc: {banco: `${args[2]}`}}).exec()
      incr3.save()  
      const paysb = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Añadir Dinero")
      .setDescription(`Se le ha añadido ${args[2]}€ de dinero efectivo al usuario ${autors}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[paysb]})
    } 
    if(args[1] == "efectivo"){
      const incre = await Banco.findOneAndUpdate({user_id: autors.id}, {$inc: {efectivo: `${Math.round(args[2])}`}}).exec()
      incre.save()
      const pays = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Añadir Dinero")
      .setDescription(`Se le ha añadido ${Math.round(args[2])}€ de dinero efectivo al usuario ${autors}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[pays]})
    } if(args[1] == "negro"){
      const incre2 = await Banco.findOneAndUpdate({user_id: autors.id}, {$inc: {dinero_negro: `${Math.round(args[2])}`}}).exec()
      incre2.save()
      const payn = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Añadir Dinero")
      .setDescription(`Se le ha añadido ${Math.round(args[2])}€ de dinero negro al usuario ${autors}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[payn]})
    }
  } 
};