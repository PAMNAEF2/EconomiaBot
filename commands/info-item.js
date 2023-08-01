const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'informacion-item',
	alias: ["info-item"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  if(message.author.bot) return;
  const autor = message.mentions.users.first() ||message.author
  const  Objetos = require ("../models/objeto.js")
  const  Tienda = require ("../models/tienda.js")
  let bal = await Objetos.findOne({objeto: args.join(" ")}).exec()
  let bals = await Tienda.findOne({objeto: args.join(" ")}).exec() 
  var perms = message.member.permissions.has("MANAGE_CHANNELS");   
  if(!perms) {
      const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro: Informacion Articulo`)
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinperms]})
  }  
  const s4 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro: Informacion Articulo")
      .setDescription(`El objeto ${args.join(" ")} no existe en la tienda.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  if(!bals) return message.channel.send({embeds:[s4]})
    let bal1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setTitle(`Informacion Item ${args.join(" ")}`)
      .addField(`Precio`, `${bals.data.precio}€` , true)
      .addField(`Stock`,`${(bals.stock == null)?`Ilimitado`:`${bals.stock}`}`, true)
      .addField(`Rol Necesitas`,`${(bal.data.roles_necesitas == 0)?`Ninguno`:`<@&${bal.data.roles_necesitas}>`}`, true)
      .addField(`Rol Dar`,`${(bal.data.roles_dar == 0)?`Ninguno`:`<@&${bal.data.roles_dar}>`}`, true)
      .addField(`Rol Quita`,`${(bal.data.roles_quitar == 0)?`Ninguno`:`<@&${bal.data.roles_quitar}>`}`, true)
      .addField(`Usable`,`${(bal.data.usable == true)?`Si`:`No`}`, true)
      .addField(`Ilegal`,`${(bal.data.ilegal == true)?`Si`:`No`}`, true)
      .addField(`Tipo`,`${bal.data.tipo}`, true)
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      if(bal.data.tipo == "propiedad_mediana" || bal.data.tipo == "propiedad_grande" || bal.data.tipo == "propiedad_pequeña"){
        bal1.addField(`Arma/Propiedad`,`${(bal.data.ubicacion == null)?`Ninguna`:`${bal.data.ubicacion}`}`, true)
      }
     message.channel.send({embeds:[bal1]})
	}
};