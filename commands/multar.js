const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'multar',
  alias: ["multar"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autor = message.mentions.users.first()
    const MultasUser = require("../models/multas.js")
    const Codigo = require("../models/codigo.js")
    if (message.member.roles.cache.find(rol => rol.id === "708810667657920570") || message.member.roles.cache.find(rol => rol.id === "1007464308231376899") || message.member.roles.cache.find(rol => rol.id === "1072597220764950589")) {

      const multa = message.content.slice("s/multar".length).trim().split(/ +/g);
      if (!autor) return message.reply(":no_entry_sign: `Error` `|` Debe mencionar a un usuario.")
      let comprobar_multa = await Codigo.findOne({ articulo: multa.slice(2).join("") })
      if (!comprobar_multa) {
        const s6 = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":no_entry_sign: `Error` `|`  📝 Codigo Penal")
          .setDescription(`El articulo || ${multa.slice(2).join("")} ||  no existe.`)
          .setColor("RED")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [s6] })
      }
      let codigo_penal = await Codigo.find({ articulo: multa.slice(2).join("") })
      const multas = new MultasUser({
        user_id: autor.id,
        articulo: multa.slice(2).join(""),
        multa: `${codigo_penal.map(x => x.descripcion)}`,
        multa_dinero: `${codigo_penal.map(x => x.dinero)}`
      })

      multas.save((err, document) => {
        if (err) console.log(err);
        console.log(document)
      })


      let canal = message.guild.channels.cache.get('730153816561025134');
      const a = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(`📝 Multa ${autor.username}`)
        .setDescription(`Policía que redacto la multa: ${message.member}\n- Nombre Del Infractor: ${autor}\n- Dinero Total: ${codigo_penal.map(x => x.dinero)}€\n- Artículo: ${multa.slice(2).join("")} ${codigo_penal.map(x => x.descripcion)}\nAtentamente: Cuerpo Nacional De Policía, Policía Local y Guardia Civil De Spanish City Stotries RP`)
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
        if (!canal) return console.log(`El canal con la ID '${canal}' no fue encontrado.`);
        canal.send({ embeds: [a] })
        .catch(error => console.log(`Error al enviar mensaje al canal ${canal.name}: ${error.message}`));
      
      const a2 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(`📝 Multa ${autor.username}`)
        .setDescription(`${autor} Ha recibidio una multa de  ${codigo_penal.map(x => x.dinero)}€ segun el Artículo ${multa.slice(2).join("")} ${codigo_penal.map(x => x.descripcion)}`)
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
        const logs = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(`📝 Multa`)
        .setDescription(`**El usuario ${message.author} le ha multado a ${autor}** de ${codigo_penal.map(x => x.dinero)}€ segun el Artículo ${multa.slice(2).join("")} ${codigo_penal.map(x => x.descripcion)}`)
        .setColor("RANDOM")
        .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
        client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})    
      return message.channel.send({ embeds: [a2] })
    } else {
      const s5 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  📝 Codigo Penal")
        .setDescription(`Necesitas ser CNP, PL o GC para usar este comando.`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      message.channel.send({ embeds: [s5] })
    }
  }
};
