const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');
module.exports = {
	name: 'remover-item',
	alias: ["remover-item"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.mentions.users.first() ||message.author
  const  Objeto = require ("../models/tienda.js")
  const remo = message.content.slice(`${prefix}remover-item`.length).trim().split(/ +/g);
  var perms =  message.member.permissions.has("MANAGE_ROLES");  
  if(!perms) {
      const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro:  Remover Articulo`)
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinperms]})
  }  
   if(!remo){
    const args1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :shopping_cart:  Remover Articulo")
      .setDescription("No ha especificado el nombre del objeto. \n`s/remover-item [nombre item]`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[args1]})
   } 
    let bal = await Objeto.findOne({objeto: remo.join(" ")})
    if(!bal){
      const s5 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :shopping_cart:  Remover Articulo")
      .setDescription(`El articulo **${remo.join("") == ""?"no definido":remo.join("")}** no existe en la tienda.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s5]})
    }
  async function deleteproduct() {
    const products = await Objeto.deleteOne({objeto: remo.join(" ")})
  }
  deleteproduct();
    const s4 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":shopping_cart:  Remover Articulo")
      .setDescription(`Usted a removido el articulo **${remo.join(" ")}** de la tienda.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	message.channel.send({embeds:[s4]})
	}
};
