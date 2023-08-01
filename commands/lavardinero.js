const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'lavardinero',
  alias: ["lavdin"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.author
    const Banco = require("../models/banco")
    let bal = await Banco.findOne({ user_id: autor.id })
    const errorlavar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|` 💶 Lavar Dinero")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const lavar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("💶 Lavar Dinero")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!message.member.roles.cache.find(rol => rol.id === "856554060391776277")) {
      errorlavar.setDescription(`Para usar este comando necesitas el rol <@&856554060391776277>`)
      return message.channel.send({ embeds: [errorlavar] })
    }
    if (!args[0]) {
      errorlavar.setDescription(`Debe seleccionar la cantidad exacta para lavar, si desea lavar todo su dinero  negro escriba: todo`)
      return message.channel.send({ embeds: [errorlavar] })
    }
    const numero = Math.floor(Math.random() * (10 - 1)) + 1
    if (isNaN(args[0])) {
      if (args[0] == "todo") {
        if (numero <= 7) {
          let mensaje = [`|📈| Hecho! Tu dinero ahora es "legal", ya no tienes que preocuparte por el. Has ganado ${bal.dinero_negro}€ de dinero efectivo.`, `|📈| Extiende la ropa! Tu dinero ahora está limpio, solo déjalo secar un rato al sol 😉. Has ganado ${bal.dinero_negro}€ de dinero efectivo.`, `|📈| Olor a lavanda? Nah, huele mejor el dinero recién lavado, disfruta de tus ganancias compañero! Has ganado ${bal.dinero_negro}€ de dinero efectivo.`]
          var stonks = mensaje[Math.floor(Math.random() * mensaje.length)]
          const incre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `${bal.dinero_negro}` } })
          incre2.save()
          const decre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `-${bal.dinero_negro}` } })
          decre2.save()
          lavar.setDescription(stonks)
          const logs = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle("💶 Lavar Dinero")
          .setDescription(`**El usuario ${message.author} ha lavado **${bal.dinero_negro}€`)
          .setColor("RANDOM")
          .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
          client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})      
          return message.channel.send({ embeds: [lavar] })
        } else {
          let mensaje1 = [`|📉| Oops, Algo salió mal, si vas a hacer esto, hazlo bien.... Mejor suerte a la próxima. Has perdido ${bal.dinero_negro}€ de dinero negro.`, `|📉| No es tu día, tu dinero sigue sucio, hazlo bien a la próxima! Porque puede ser la última. Has perdido ${bal.dinero_negro}€ de dinero negro.`, `|📉| Lavar no es tan fácil como parece y menos cuando se trata de dinero, tu intento de hacer dinero limpio falló. Has perdido ${bal.dinero_negro}€ de dinero negro.`]
          var notstonks = mensaje1[Math.floor(Math.random() * mensaje1.length)]
          const decre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `-${bal.dinero_negro}` } })
          decre2.save()
          lavar.setDescription(notstonks)
          return message.channel.send({ embeds: [lavar] })
        }
      } else {
        errorlavar.setDescription(`Debe poner un numero.`)
        return message.channel.send({ embeds: [errorlavar] })
      }
    }
    if (args[0] > bal.dinero_negro) {
      errorlavar.setDescription(`Usted no cuenta con la cantidad necesaria en dinero negro.`)
      return message.channel.send({ embeds: [errorlavar] })
    }
    if (numero == 1 || 2 || 3 || 4 || 5 || 6 || 7 || 8) {
      const incre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `${args[0]}` } })
      incre2.save()
      const decre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `-${args[0]}` } })
      decre2.save()
      let mensaje = [`|📈| Hecho! Tu dinero ahora es "legal", ya no tienes que preocuparte por el. Has ganado ${args[0]}€ de dinero efectivo.`, `|📈| Extiende la ropa! Tu dinero ahora está limpio, solo déjalo secar un rato al sol 😉. Has ganado ${args[0]}€ de dinero efectivo.`, `|📈| Olor a lavanda? Nah, huele mejor el dinero recién lavado, disfruta de tus ganancias compañero! Has ganado ${args[0]}€ de dinero efectivo.`]
      var stonks1 = mensaje[Math.floor(Math.random() * mensaje.length)]
      const logs = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("💶 Lavar Dinero")
      .setDescription(`**El usuario ${message.author} ha lavado **${bal.dinero_negro}€`)
      .setColor("RANDOM")
      .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
      client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})      
      lavar.setDescription(stonks1)
      return message.channel.send({ embeds: [lavar] })
    } else {
      const decre2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `-${args[0]}` } })
      decre2.save()
      let mensaje1 = [`|📉| Oops, Algo salió mal, si vas a hacer esto, hazlo bien.... Mejor suerte a la próxima. Has perdido ${args[0]}€ de dinero negro.`, `|📉| No es tu día, tu dinero sigue sucio, hazlo bien a la próxima! Porque puede ser la última. Has perdido ${args[0]}€ de dinero negro.`, `|📉| Lavar no es tan fácil como parece y menos cuando se trata de dinero, tu intento de hacer dinero limpio falló. Has perdido ${args[0]}€ de dinero negro.`]
      var notstonks1 = mensaje1[Math.floor(Math.random() * mensaje1.length)]
      lavar.setDescription(notstonks1)
      return message.channel.send({ embeds: [lavar] })
    }
  }
};