const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'editar-articulo',
	alias: ["editar-articulo"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  if(message.author.bot) return;
  const autor = message.mentions.users.first() ||message.author  
  if(message.author.bot) return;
  var perms = message.member.permissions.has("MANAGE_CHANNELS"); 
  if(!perms) return message.channel.send(":no_entry_sign: `Error` `|` No tienes permisos para usar este comando.");
  const multa = message.content.slice("s/editar-articulo".length).trim().split(/ +/g);
  if(!multa[0]) return message.channel.send("No ha especificado el articulo de la multa.")
  if(!multa[1]) return message.channel.send("No ha especificado el importe de la multa.")
  if(isNaN(multa[1])) return message.channel.send("El importe tiene que ser un valor numerico.")
  const  MultasUser = require ("../models/codigo")
  const pro = await MultasUser.findOneAndUpdate({articulo: multa[0]}, {dinero: multa[1]}) 
  pro.save()
  let mul = await MultasUser.findOne({articulo: multa[0]})
     const codigopenal = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`Codigo Penal`)
      .setDescription(`El Artículo se ha sido modificado con existo dentro del Codigo Penal. Artículo ${multa[0]} ${multa[1]}€ ${mul.descripcion}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[codigopenal]})
	}
};