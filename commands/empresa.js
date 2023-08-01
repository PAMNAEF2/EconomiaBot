/*const Discord = require("discord.js")
const client = new Discord.Client();
const {Client , MessageEmbed} = require("discord.js")

module.exports = {
	name: 'bal',
	alias: ["bal"],
	async execute(client, message, args) {
  if(message.author.bot) return;
  const autor = message.mentions.users.first()
  const  Banco = require ("../models/banco.js")
  let bal = await Banco.find({user_id: autor.id})
    if(!autors){
    const user = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`🏬  Empresas`)
      .setDescription("Debe mencionar a un usuario para darle el dinero. \n `s/empresa <user mencion> [nombre empresa]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send(user)
  }
  if(!args){
      const sac0 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`🏬  Empresas`)
      .setDescription("Debe seleccionar si es negro/efectivo.\n`s/empresa <user mencion> [nombre empresa]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send(sac0)
    }
	}
};*/