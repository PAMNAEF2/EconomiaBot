const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'articulo',
  alias: ["articulo"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.mentions.users.first() || message.author
    if (message.author.bot) return;
    var perms = message.member.permissions.has("MANAGE_ROLES");
    if (!perms) return message.channel.send(":no_entry_sign: `Error` `|` No tienes permisos para usar este comando.");
    const multa = message.content.slice("s/articulo".length).trim().split(/ +/g);
    if (!multa) return message.channel.send("No ha especificado el contenido de la multa.")
    if (!multa[0]) return message.channel.send("No ha especificado el contenido de la multa.")
    if (!multa[1]) return message.channel.send("No ha especificado el contenido de la multa.")
    if (isNaN(multa[1])) return message.channel.send("El importe tiene que ser un valor numerico.")
    const MultasUser = require("../models/codigo.js")

    const multas = new MultasUser({
      articulo: multa[0],
      dinero: multa[1],
      descripcion: multa.slice(2).join(" "),
    })

    multas.save((err, document) => {
      if (err) console.log(err);
      console.log(document)
    })
    const codigopenal = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`Codigo Penal`)
      .setDescription(`El Artículo se ha metido con existo dentro del Codigo Penal. Artículo ${multa[0]} ${multa[1]}€ ${multa.slice(2).join(" ")}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({ embeds: [codigopenal] })
  }
};
