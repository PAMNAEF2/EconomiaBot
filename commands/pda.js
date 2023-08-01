const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { getPda } = require('./pda_mirar.js');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'pda',
	alias: ["pda"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

const autor = message.mentions.users.first() ||message.author
  if(message.member.roles.cache.find(rol => rol.id === "708810667657920570") || (rol => rol.id === "1072597220764950589") || message.member.roles.cache.find(rol => rol.id === "1007464308231376899")) {
  const  MultasUser = require ("../models/multas.js")
  const  Codigo = require ("../models/codigo.js")
  let bals = await MultasUser.findOne({user_id: autor.id})
    if(!bals){
     const a3 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle((message.author == autor)?`💻 PDA 💻 Su Historial ${autor.username}`:`💻 PDA 💻 Historial de ${autor.username}`)
      .setDescription("Esta persona no posse antecedentes.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds: [a3]})	     
    } 
  let usuarios = getPda(await MultasUser.find({user_id: autor.id}),message) 
  usuarios.map((usuario, index) => usuarios[index] = (usuario[4]==true)?"ID Multa (**"+usuario[0]+"**)\n```"+usuario[1]+"€ Artículo "+usuario[2]+" "+usuario[3]+"```":"~~ID Multa (**"+usuario[0]+"**)~~\n```"+usuario[1]+"€ Artículo "+usuario[2]+" "+usuario[3]+"```")
  let paginas = [] 
  let cantidad = 5
  const top = new Discord.MessageEmbed()
  .setAuthor(message.member.displayName, message.author.displayAvatarURL())
  .setTitle(":no_entry_sign: `Error` `|`  💻 PDA")
  .setColor("RED")
  .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
  .setTimestamp()
const pag = new Discord.MessageEmbed()
  .setAuthor(message.member.displayName, message.author.displayAvatarURL())
  .setColor("RANDOM")
  .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
  .setTimestamp()
  while(usuarios.length > 0){
  if(!args[1] || isNaN(args[1])){
    pag.setTitle(`💻 PDA 1/${(Math.round((usuarios.length)/cantidad+0.5))}`)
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
  pag.setTitle(`💻 PDA ${seleccion}/${(Math.round((usuarios.length)/cantidad+0.5))}`)
  paginas.push(usuarios.splice(pagina, cantidad))
  pag.setDescription(`${paginas[0].join("\n\n")}`)
  return message.channel.send({embeds:[pag]})
  }
  pag.setTitle(`💻 PDA1/1`)
  pag.setDescription(`No existe ninguna usario en el top.`)
  return message.channel.send({embeds:[pag]})
  }else{
    const s5 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|` 📝 Codigo Penal")
      .setDescription(`Necesitas ser CNP o PL para usar este comando.`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  	return message.channel.send({embeds: [s5]})
  }
  }
};