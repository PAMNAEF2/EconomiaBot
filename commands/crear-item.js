const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'crear-item',
	alias: ["crear-item"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.mentions.users.first() ||message.author
  const  Objeto = require ("../models/objeto.js")
  const  Tienda = require ("../models/tienda.js")
  const com = message.content.slice(`${prefix}crear-item`.length).trim().split(/ +/g);
  var perms = message.member.permissions.has("MANAGE_CHANNELS");   
  if(!perms) {
      const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro:  Crear Articulo`)
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinperms]})
  }  
   if(!com){
    const args1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":shopping_cart:  Crear Articulo")
      .setDescription("No ha especificado el nombre del objeto. \n`s/crear-item <precio> [nombre item]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[args1]})
   } if(!com[0]){
    const args2 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":shopping_cart:  Crear Articulo")
      .setDescription("No ha especificado el precio del objeto. \n`s/crear-item <precio> [nombre item]`")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[args2]})
   }
   if(isNaN(com[0])){
    const args0 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":shopping_cart:  Crear Articulo")
      .setDescription(`Debe poner un numero.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[args0]})
	 } 
   let bal = await Objeto.findOne({objeto: com.slice(1).join(" ")}).exec()
    if(bal){
      const s5 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":shopping_cart:  Crear Articulo")
      .setDescription(`El articulo **${com.slice(1).join("")}** ya existe en la tienda.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds:[s5]})
    }
    const nuevo_objeto = new Objeto({ 
      objeto: com.slice(1).join(" "),
      data: {
        usable: true,
        ilegal: false,
        tipo: "item",
        roles_dar: 0,
        roles_quitar: 0,
        roles_necesitas: 0,
        ubicacion: null
      }
    })

    nuevo_objeto.save((err, document) => { 
    if (err) console.log(err);
      console.log(document)
    })

    const nuevo_objeto1 = new Tienda({ 
      objeto: com.slice(1).join(" "),
      nombre: com.slice(1).join(" "),
      data: {
        precio: com[0],
        descripcion: null // String = Tiene Descripcion || Null = No Tiene Descripcion
      },
      stock: null // Number = Stock || Null = Infinito
    })

    nuevo_objeto1.save((err, document) => { 
    if (err) console.log(err);
      console.log(document)
    })
    const s4 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":shopping_cart:  Crear Articulo")
      .setDescription(`Usted a añadido el objeto ${com.slice(1).join(" ")} con el precio de ${com[0]}€.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	message.channel.send({embeds:[s4]})
	} 
};
