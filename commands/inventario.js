Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { getInv } = require('./inv_mirar.js');
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'inventario',
	alias: ["inv"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.mentions.users.first() ||message.author
  const Inv = require ("../models/inventario.js")
  let bals = await Inv.findOne({userid: autor.id})
    if(!bals){
     const a3 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle((message.author == autor)?`Su Inventario ${autor.username}`:`Inventario de ${autor.username}`)
      .setDescription("Esta persona no posse nada en su inventario.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds:[a3]})	     
    } /*
  let usuarios = getInv(await Inv.findOne({userid: autor.id}).exec(),message)
  usuarios.map((usuario, index) => usuarios[index] = ` Cantidad: ${usuario[0]} | Nombre: ${usuario[1]}`)
  let paginas = []
  let cantidad = 5
  while(usuarios.length > 0){
    paginas.push(usuarios.splice(0, cantidad))
    const pag = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if(!args[1]){
      pag.setTitle(`🛒 Inventario 1/${paginas.length}`)
      pag.setDescription(`${paginas[0].join("\n\n")}`)
      return message.channel.send({embeds:[pag]})
    }
     if(isNaN(args[1])) return message.channel.send(":no_entry_sign: `Error` `|` Debe poner un numero.")
     let seleccion = parseInt(args[1])
     if(seleccion <= 0 || seleccion > paginas.length) return message.channel.send(`:no_entry_sign: Error | La pagina ${seleccion} no existe.`)
     pag.setTitle(`🛒 Inventario ${seleccion}/${paginas.length}`)
     pag.setDescription(`${paginas[seleccion - 1].join("\n\n")}`)
     return message.channel.send({embeds:[pag]})
  }*/
  const inv = bals.items
  const final = []
  const comprobar = []
  for (let i = 0; i < inv.length;i++){
    if(!comprobar.includes(inv[i])){
      comprobar.push(inv[i])
      final.push(`${inv.filter(x => x == inv[i]).length}x ${inv[i]}`)
    }
  }
    const pag = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      .setTitle(`🛒 Inventario`)
      .setDescription(`${final.join("\n")}`)
     return message.channel.send({embeds:[pag]})
  }
};