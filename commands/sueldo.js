const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { getSueldo } = require('./sueldo_mirar.js');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'sueldo',
	alias: ["sueldo"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  if(message.author.bot) return;
  const autor = message.mentions.users.first() ||message.author
  const  Sueldo = require ("../models/sueldos.js")
  let sueldos = await Sueldo.find();
  var perms = message.member.permissions.has("ADMINISTRATOR"); 
  if(!perms) { 
      const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|` :euro:  Sueldo")
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinperms]})
  }  
  if(args[0] == "actualizar"){
    let roles = message.guild.roles.cache.map(role => role.id)
    let algo = sueldos.map(x => x.rol)
    for(i = 0; i< algo.length;i++){
      if(!roles.includes(algo[i])){
        const products = await Sueldo.deleteOne({rol: algo[i]})
      }
    }
    const actu = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Sueldo")
      .setDescription("Los sueldos se han actualizado correctamente")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[actu]})
  }
  if(args[0] == "lista"){
    var server = message.guild; 
    let bals = await Sueldo.findOne({servidor_id: server.id})
    if(!bals){
      const sinperms1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro:  Sueldo")
      .setDescription("Este servidor no posee ningun sueldo.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[sinperms1]})
    }
    let usuarios = getSueldo(await Sueldo.find({servidor_id: server.id}),message)
  usuarios.map((usuario, index) => usuarios[index] = "Rol: <@&"+usuario[0]+"> | Dinero: "+usuario[1]+"€ | Tiempo: Cada "+usuario[2]+"h")
  let paginas = [] 
  let cantidad = 50
  const top = new Discord.MessageEmbed()
  .setAuthor(message.member.displayName, message.author.displayAvatarURL())
  .setTitle(":no_entry_sign: `Error` `|`  :euro:  Sueldo")
  .setColor("RED")
  .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
  .setTimestamp()
const pag = new Discord.MessageEmbed()
  .setAuthor(message.member.displayName, message.author.displayAvatarURL())
  .setColor("RANDOM")
  .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
  .setTimestamp()
  while(usuarios.length > 0){
  if(!args[0] || isNaN(args[0])){
    pag.setTitle(`:euro:  Sueldo 1/${(Math.round((usuarios.length)/cantidad+0.5))}`)
    paginas.push(usuarios.splice(0, cantidad))
    pag.setDescription(`${paginas[0].join("\n\n")}`)
    return message.channel.send({embeds:[pag]})
  }
  let seleccion = parseInt(args[0])
  if(seleccion <= 0 || seleccion > (Math.round((usuarios.length)/cantidad+0.5))){
    top.setDescription(`La pagina ${seleccion} no existe.`)
    return message.channel.send({embeds:[top]})
  }
  let pagina = cantidad*(seleccion-1)
  pag.setTitle(`:euro:  Sueldo ${seleccion}/${(Math.round((usuarios.length)/cantidad+0.5))}`)
  paginas.push(usuarios.splice(pagina, cantidad))
  pag.setDescription(`${paginas[0].join("\n\n")}`)
  return message.channel.send({embeds:[pag]})
  }
  pag.setTitle(`:euro:  Sueldo 1/1`)
  pag.setDescription(`No existe ninguna sueldo en el servidor.`)
  return message.channel.send({embeds:[pag]})
  }
  let mi_rol = message.mentions.roles.first();
    if(!mi_rol){
      const norol = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("Debe mencionar el rol que quiere añadir\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[norol]})
    }
  if(!args[1]){
    const noesnumero = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("Tiene que poner la cantidad de dinero para pagar en el sueldo\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[noesnumero]})
  }  
  if(isNaN(args[1])){
    const noesnumero = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("El sueldo ha pagar tiene que ser un valor numerico\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[noesnumero]})
  }
  if(isNaN(args[1])){
    const noesnumero = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("El sueldo ha pagar tiene que ser un valor numerico\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[noesnumero]})
  }  
  if(!args[2]){
    const noesnumero = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("Tiene que poner la cantidad de tiempo\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[noesnumero]})
  }    
  if(isNaN(args[2].slice(0, -1))){
    const noesnumero2 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("El tiempo tiene que ser un valor numerico\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[noesnumero2]})
  }
  if(args[2].slice(0, -1) > 120 || args[2].slice(0, -1) < 6){
    const noesnumero3 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("El tiempo maximo son 120h / El tiempo minimo son 6h\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[noesnumero3]})
  }
  if(!isNaN(args[2].slice(-1))){
    const noesnumero1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("Tiene que poner h al lado del tiempo\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      return message.channel.send({embeds:[noesnumero1]})
  }   
  let suel = await Sueldo.findOne({rol: mi_rol})
  if(suel){
    const noesnumero4 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Sueldo")
      .setDescription("El rol ya tiene un sueldo\n `s/sueldo <rol mencion> <cantidad> <tiempo>h`")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[noesnumero4]})
  } 
  var server = message.guild;
  const nuevo_sueldo = new Sueldo({ 
      servidor_id: server.id,
      rol: mi_rol.id,
      dinero: args[1],
      tiempo: args[2].slice(0, -1)
    })

    nuevo_sueldo.save((err, document) => { 
    if (err) console.log(err);
      console.log(document)
    })
    const s4 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro: Sueldo")
      .setDescription(`Se ha añadido el sueldo al rol ${mi_rol} que cobrar ${args[1]} cada ${args[2].slice(0, -1)} horas.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	message.channel.send({embeds:[s4]})
	}
};