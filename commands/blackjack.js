const Discord = require("discord.js")
const { MessageActionRow, MessageButton, Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'blackjack',
  alias: ["bj"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.author
    const Banco = require("../models/banco.js")
    const { impuestoscasino, apuestaganancia } = require("../info.json")
    const cartas = [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 1]
    const iniciativa = require("../funciones/iniciativas.js")
    if (await iniciativa.verificariniciativaprivada(client.user.id, message)) return;

    let bal = await Banco.findOne({ user_id: autor.id })
    let numero = cartas[Math.floor(Math.random() * cartas.length)] + cartas[Math.floor(Math.random() * cartas.length)];
    let numerocasino = cartas[Math.floor(Math.random() * cartas.length)] + cartas[Math.floor(Math.random() * cartas.length)];

    const casinoerror = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  🎰 BlackJack")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!args[0]) {
      casinoerror.setDescription("Debe seleccionar la cantidad exacta para apostar.\n `s/blackjack [cantidad de dinero]`")
      return message.channel.send({ embeds: [casinoerror] })
    }
    if (isNaN(args[0])) {
      casinoerror.setDescription("La cantidad de dinero para apostar tiene que ser un numero.\n `s/blackjack [cantidad de dinero]`")
      return message.channel.send({ embeds: [casinoerror] })
    }
    if (args[0] > bal.efectivo) {
      casinoerror.setDescription("Usted no cuenta con la cantidad necesaria en efectivo.")
      return message.channel.send({ embeds: [casinoerror] })
    }
    if (args[0] > 5000 || args[0] < 100) {
      casinoerror.setDescription((args[0] > 5000) ? `Lo maximo que se puede apostar son 5000€` : `Lo minimo que se puede apostar son 100€`)
      return message.channel.send({ embeds: [casinoerror] })
    }
    const casino = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setTitle(`🎰 BlackJack`)
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    casino.addField(`Su Mano`, `Valor: ${numero}`, true)
    casino.addField(`Mano Del Casino`, `Valor: ${numerocasino}`, true)
    async function ganador() {
      const incre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `${Math.round(((args[0] * apuestaganancia) - args[0]) - ((args[0] * apuestaganancia) * impuestoscasino))}` } })
      incre.save()
      const incre7 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { banco: `${Math.round((args[0] * apuestaganancia) * impuestoscasino)}` } })
      incre7.save()
      const increpro10 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${Math.round(args[0] * apuestaganancia)}` } })
      increpro10.save()
    }
    async function perdedor() {
      const incre2 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `${Math.round(args[0] - (args[0] * impuestoscasino))}` } })
      incre2.save()
      const incre4 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { banco: `${Math.round(args[0] * impuestoscasino)}` } })
      incre4.save()
      const incre5 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `-${Math.round(args[0])}` } })
      incre5.save()
    }
    function comprobar() {
      casino.fields = [];
      if (numero > 21) {
        casino.setDescription(`Resultado: No has ganado :( -${args[0]}€`)
        casino.addField(`Su Mano`, `Valor: ${numero}`, true)
        casino.addField(`Mano Del Casino`, `Valor: ${numerocasino}`, true)
        casino.setColor("RED")
        perdedor()
        return;
      }
      if (numerocasino > 21) {
        casino.setDescription(`Resultado: Has ganado ${Math.round(args[0] * apuestaganancia) - args[0]}€ | Impuestoscasino:- ${Math.round((args[0] * apuestaganancia) * impuestoscasino)}€`)
        casino.addField(`Su Mano`, `Valor: ${numero}`, true)
        casino.addField(`Mano Del Casino`, `Valor: ${numerocasino}`, true)
        casino.setColor("GREEN")
        ganador()
        return;
      }
      if (21 - numerocasino < 21 - numero) {
        casino.setDescription(`Resultado: No has ganado :( -${args[0]}€`)
        casino.addField(`Su Mano`, `Valor: ${numero}`, true)
        casino.addField(`Mano Del Casino`, `Valor: ${numerocasino}`, true)
        casino.setColor("RED")
        perdedor()
      } else if (21 - numerocasino == 21 - numero) {
        casino.setDescription(`Resultado: Empate`)
        casino.addField(`Su Mano`, `Valor: ${numero}`, true)
        casino.addField(`Mano Del Casino`, `Valor: ${numerocasino}`, true)
        casino.setColor("YELLOW")
      } else {
        casino.setDescription(`Resultado: Has ganado ${Math.round(args[0] * apuestaganancia) - args[0]}€ | Impuestoscasino:- ${Math.round((args[0] * apuestaganancia) * impuestoscasino)}€`)
        casino.addField(`Su Mano`, `Valor: ${numero}`, true)
        casino.addField(`Mano Del Casino`, `Valor: ${numerocasino}`, true)
        casino.setColor("GREEN")
        ganador()
      }
    }
    function apuestagananciacasino() {
      //if (numerocasino <= 16) {
      if (numerocasino <= 16) {
        numerocasino += cartas[Math.floor(Math.random() * cartas.length)];
      } else {
        numerocasino += (numerocasino >= 20 ? 21 - numerocasino : 2)
        //numerocasino += 2
      }
    }
    message.channel.send({ embeds: [casino] }).then(msg => {
      msg.react('⬆️')
      msg.react('⏹️')
      const filter = (reaction, user) => {
        return ['⬆️', '⏹️'].includes(reaction.emoji.name) && reaction.users.cache.get(message.author.id);
      };

      msg.awaitReactions({ filter, max: 1, time: 90000, errors: ['time'] })
        .then(collected => {
          const reaction = collected.first();
          if (reaction.emoji.name === '⬆️') {
            casino.fields = [];
            apuestagananciacasino()
            numero += cartas[Math.floor(Math.random() * cartas.length)];
            casino.addField(`Su Mano`, `Valor: ${numero}`, true)
            casino.addField(`Mano Del Casino`, `Valor: ${numerocasino}`, true)
            msg.edit({ embeds: [casino] })
            comprobar()
            msg.edit({ embeds: [casino] })
          }
          if (reaction.emoji.name === '⏹️') {
            apuestagananciacasino()
            comprobar()
            msg.edit({ embeds: [casino] })
          }
        })
        .catch(collected => {
          perdedor()
          msg.delete();
          casino.setColor("RED")
          casino.setDescription(`Tiempo de apuesta pasado el casino gana. \nResultado: No has ganado :( -${args[0]}€`)
          message.channel.send({ embeds: [casino] })
        });
    });
  }
};