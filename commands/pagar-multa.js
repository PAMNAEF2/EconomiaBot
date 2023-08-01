const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'pagar-multa',
	alias: ["pagar-multa"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  if(message.author.bot) return;
  const autor = message.author
  const  MultaUser = require ("../models/multas.js")
  const  Banco = require ("../models/banco.js")
  let bal = await Banco.findOne({user_id: autor.id})
  if(!args[0] || args[0].length < 24 || args[0].length > 24){
    const s16 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Pagar Multa")
      .setDescription(`La id  || ${args[0] || "No Definido"} ||  tiene que ser una cadena de 24 caracteres.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s16]})
  }
  const algo = args[0].trim()
  let multa = await MultaUser.findOne({_id: algo})
  if(!multa){
    const s11 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Pagar Multa")
      .setDescription(`La id  || ${algo || "No Definido"} ||  no tiene asignado ninguna multa.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s11]})
  }
  if(multa.user_id != autor.id){
    const s13 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Pagar Multa")
      .setDescription(`La id  || ${algo} ||  no esta en su historial de multas.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s13]})
  }
  if(!multa.vigente){
    const s14 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Pagar Multa")
      .setDescription(`La id  || ${args[0]} ||  pertenece ha una multa que no esta vigente.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s14]})
  }
  if(multa.multa_dinero > bal.efectivo){
      const di = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📝 Pagar Multa")
      .setDescription(`Usted no cuenta con la cantidad necesaria en efectivo.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[di]})
    }
    const decre = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${multa.multa_dinero}`}})
    decre.save()
    const incre = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {banco: `${multa.multa_dinero}`}})
    incre.save()
  const s12 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`📝 Multa Paga`)
      .setDescription(`- Multa: Artículo ${multa.articulo} ${multa.multa}\n- Dinero De La Multa: ${multa.multa_dinero}€\n La transacción fue realizada con exito`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      const logs = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`📝 Multa Paga`)
      .setDescription(`**El usuario ${message.author} ha pagado la** Multa: Artículo ${multa.articulo} ${multa.multa}\n- Dinero De La Multa: ${multa.multa_dinero}€`)
      .setColor("RANDOM")
      .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})  
  message.channel.send({embeds:[s12]})
  //const products = await MultaUser.findByIdAndDelete(algo)
  const product = await MultaUser.findByIdAndUpdate({_id: algo}, {$set: {vigente: false}})
    product.save()
	}
};