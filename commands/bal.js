const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'bal',
	alias: ["bal"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.mentions.users.first() || message.author
  const  Banco = require ("../models/banco.js")
  let bal = await Banco.find({user_id: autor.id})
  if(autor.id == client.user.id){
    let bal2 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setTitle(`Fondos Banco Nacional De SCS`)
      .addField(`Iniciativa Pública`, `${bal.map(x => x.banco)}€` , true)
      .addField(`Iniciativa Privada`, `${bal.map(x => x.efectivo)}€` , true)
      .addField(`Reserva Nacional`, `${bal.map(x => x.dinero_negro)}€`, true)
      .setImage("https://cdn.discordapp.com/attachments/846820362398072853/911618535334232144/IMG_5207.png")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[bal2]})
  }
    let bal1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setThumbnail("https://cdn.discordapp.com/attachments/709536584298397767/911636787754045510/IMG_5194.png")
      .setTitle((message.author == autor)?`Su dinero ${autor.username}`:`Dinero de ${autor.username}`)
      .addField(`Banco`, `${bal.map(x => x.banco)}€` , true)
      .addField(`Efectivo`,`${bal.map(x => x.efectivo)}€`, true)
      .addField(`Dinero Negro`, `${bal.map(x => x.dinero_negro)}€`, true)
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
     message.channel.send({embeds:[bal1]})
	}
};