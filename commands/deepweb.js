const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { getTienda } = require('./tienda_mirar.js');
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'deepweb',
  alias: ["deepweb"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const Tienda = require("../models/tienda.js")
    const Objeto = require("../models/objeto.js")
    const { iva } = require("../info.json")
    let algo = await Objeto.find({ 'data.ilegal': true }).exec()
    let usuarios = getTienda(await Tienda.find({ objeto: algo.map(x => x.objeto) }), message)
    //let usuarios = getTienda(await Tienda.find(),message)
    usuarios.map((usuario, index) => usuarios[index] = `💻 Articulo: ${usuario[0]} | 💶 Precio: ${Math.round((usuario[1] * iva) + usuario[1])}€ | 📦 Stock: ${usuario[2] == null ? "Ilimitado" : usuario[2]}`)
    let paginas = []
    let cantidad = 8
    const top = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  💻 DeepWeb")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const pag = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    while (usuarios.length > 0) {
      if (!args[0] || isNaN(args[0])) {
        pag.setTitle(`💻 DeepWeb 1/${(Math.round((usuarios.length) / cantidad + 0.5))}`)
        paginas.push(usuarios.splice(0, cantidad))
        pag.setDescription(`${paginas[0].join("\n\n")}`)
        return message.channel.send({ embeds: [pag] })
      }
      let seleccion = parseInt(args[0])
      if (seleccion <= 0 || seleccion > (Math.round((usuarios.length) / cantidad + 0.5))) {
        top.setDescription(`La pagina ${seleccion} no existe.`)
        return message.channel.send({ embeds: [top] })
      }
      let pagina = cantidad * (seleccion - 1)
      pag.setTitle(`💻 DeepWeb ${seleccion}/${(Math.round((usuarios.length) / cantidad + 0.5))}`)
      paginas.push(usuarios.splice(pagina, cantidad))
      pag.setDescription(`${paginas[0].join("\n\n")}`)
      return message.channel.send({ embeds: [pag] })
    }
    pag.setTitle(`💻 DeepWeb 1/1`)
    pag.setDescription(`No existe ninguna objeto en la tienda.`)
    return message.channel.send({ embeds: [pag] })
  }
};