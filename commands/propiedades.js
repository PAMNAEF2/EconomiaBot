const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { getTienda } = require('./tienda_mirar.js');
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'propiedades',
	alias: ["propiedades"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const  Tienda = require ("../models/tienda.js")
  const  Objeto = require ("../models/objeto.js")
  const {iva} = require ("../info.json")
  let algo, usuarios;
  let paginas = []
  let cantidad = 8
  const pag = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  if(!args[0]){
    const nopargs = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  🏘️ Propiedades")       
      .setDescription("Valor no especificado, debe ser grandes / medianas / pequeñas / empresas.\n`s/propiedades <tipo>`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[nopargs]})
  }
  switch(args[0]){
    case "empresas":
      algo = await Objeto.find({'data.tipo': "propiedad_empresa"}).exec()
      usuarios = getTienda(await Tienda.find({objeto: algo.map(x => x.objeto)}),message)
      usuarios.map((usuario, index) => usuarios[index] = `🏡: ${usuario[0]} | 💶 Precio: ${Math.round((usuario[1]*iva) + usuario[1])}€ | ${(usuario[2]<=0)?"~~Vendida~~":"**En Venta**"}`)
    break; 
    case "grandes":
      algo = await Objeto.find({'data.tipo': "propiedad_grande"}).exec()
      usuarios = getTienda(await Tienda.find({objeto: algo.map(x => x.objeto)}),message)
      usuarios.map((usuario, index) => usuarios[index] = `🏡: ${usuario[0]} | 💶 Precio: ${Math.round((usuario[1]*iva) + usuario[1])}€ | ${(usuario[2]<=0)?"~~Vendida~~":"**En Venta**"}`)
    break; 
    case "medianas":
      algo = await Objeto.find({'data.tipo': "propiedad_mediana"}).exec()
      usuarios = getTienda(await Tienda.find({objeto: algo.map(x => x.objeto)}),message)
      usuarios.map((usuario, index) => usuarios[index] = `🏠: ${usuario[0]} | 💶 Precio: ${usuario[1]}€ | ${(usuario[2]<=0)?"~~Vendida~~":"**En Venta**"}`)
    break;
    case "pequeñas":
      algo = await Objeto.find({'data.tipo': "propiedad_pequeña"}).exec()
      usuarios = getTienda(await Tienda.find({objeto: algo.map(x => x.objeto)}),message)
      usuarios.map((usuario, index) => usuarios[index] = `🏚️: ${usuario[0]} | 💶 Precio: ${usuario[1]}€ | ${(usuario[2]<=0)?"~~Vendida~~":"**En Venta**"}`)
    break;
    default: 
      const error = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`🏘️ Propiedades")
      .setDescription("Valor no valido, debe ser grandes / medianas / pequeñas.\n`s/propiedades <tipo>`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[error]})
  }
  const top = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  🏘️ Propiedades")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  
  while(usuarios.length > 0){
    if(!args[1] || isNaN(args[1])){
      pag.setTitle(`🏘️ Propiedades 1/${(Math.round((usuarios.length)/cantidad+0.5))}`)
      paginas.push(usuarios.splice(0, cantidad))
      pag.setDescription(`${paginas[0].join("\n\n")}`)
      return message.channel.send({embeds:[pag]})
    }
     let seleccion = parseInt(args[1])
     if(seleccion <= 0 || seleccion > (Math.round((usuarios.length)/cantidad+0.5))){
      top.setDescription(`La pagina ${seleccion} no existe.`)
      return message.channel.send({embeds:[top]})
     }
     let pagina = cantidad*(seleccion-1)
     pag.setTitle(`🏘️ Propiedades ${seleccion}/${(Math.round((usuarios.length)/cantidad+0.5))}`)
     paginas.push(usuarios.splice(pagina, cantidad))
     pag.setDescription(`${paginas[0].join("\n\n")}`)
     return message.channel.send({embeds:[pag]})
  }
  pag.setTitle(`🏘️ Propiedades 1/1`) 
  pag.setDescription(`No existe ninguna casa.`) 
  return message.channel.send({embeds:[pag]})
  }
};