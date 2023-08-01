const { client, MessageEmbed } = require('discord.js');
const  Banco = require ("../models/banco.js")
const  {minprivado} = require ("../info.json")

async function verificariniciativaprivada(user, message){
  let bot = await Banco.findOne({user_id: user})
  if(bot.efectivo <= minprivado){
    const sindineroiniciativa = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  Banco Nacional De SCS")
      .setDescription("Vaya al parecer en la iniciativa privada no tiene el suficiente dinero para ejecutar este comando.") .setImage("https://cdn.discordapp.com/attachments/846820362398072853/911618535334232144/IMG_5207.png")
      .setColor("RED") 
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    message.channel.send({embeds: [sindineroiniciativa]})
    return true;
  }else{
    return false;
  }
}

async function verificariniciativapublica(user, message){
  let bot = await Banco.findOne({user_id: user})
  if(bot.banco <= minprivado){
    const sindineroiniciativa = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  Banco Nacional De SCS")
      .setDescription("Vaya al parecer en la iniciativa publica no tiene el suficiente dinero para ejecutar este comando.")   .setImage("https://cdn.discordapp.com/attachments/846820362398072853/911618535334232144/IMG_5207.png")
      .setColor("RED") 
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    message.channel.send({embeds: [sindineroiniciativa]})
    return true;
  }else{
    return false;
  }
}

module.exports = {
    verificariniciativaprivada,
    verificariniciativapublica
}