const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const { getRank } = require('./top_mirar.js');
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'top',
  alias: ["top"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const Banco = require("../models/banco.js");
    let usuarios = getRank(await Banco.find(), message);

    // Filtrar al bot para que no aparezca en la lista del top
    usuarios = usuarios.filter(usuario => usuario[0].toString() !== client.user.id);

    usuarios.map((usuario, index) => usuarios[index] = `Usuario: <@${usuario[0].toString()}> | Banco: ${usuario[1]} | Dinero: ${usuario[2]}`);
    let paginas = [];
    let cantidad = 10;
    const top = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  🏪 Top")
      .setColor("RED")
      .setFooter("", message.author.avatarURL()) // <-- aquí modificamos el footer
      .setTimestamp();
    const pag = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();
    while (usuarios.length > 0) {
      if (!args[0] || isNaN(args[0])) {
        pag.setTitle(`🏪 Top 1/${(Math.round((usuarios.length) / cantidad + 0.5))}`);
        paginas.push(usuarios.splice(0, cantidad));
        pag.setDescription(`${paginas[0].join("\n\n")}`);
        return message.channel.send({ embeds: [pag] });
      }
      let seleccion = parseInt(args[0]);
      if (seleccion <= 0 || seleccion > (Math.round((usuarios.length) / cantidad + 0.5))) {
        top.setDescription(`La pagina ${seleccion} no existe.`);
        return message.channel.send({ embeds: [top] });
      }
      let pagina = cantidad * (seleccion - 1);
      pag.setTitle(`🏪 Top ${seleccion}/${(Math.round((usuarios.length) / cantidad + 0.5))}`);
      paginas.push(usuarios.splice(pagina, cantidad));
      pag.setDescription(`${paginas[0].join("\n\n")}`);
      return message.channel.send({ embeds: [pag] });
    }
    pag.setTitle(`🏪 Top 1/1`);
    pag.setDescription(`No existe ninguna usario en el top.`);
    return message.channel.send({ embeds: [pag] });
  }
};