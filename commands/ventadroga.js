const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'ventadroga',
  alias: ["ventadroga"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const Objeto = require("../models/objeto.js")
    const Inv = require("../models/inventario.js")
    const Banco = require("../models/banco.js")
    const autor = message.mentions.users.first()
    var perms = message.member.permissions.has("MANAGE_ROLES");
    const iniciativa = require("../funciones/iniciativas.js")
    if (await iniciativa.verificariniciativaprivada(client.user.id, message)) return;
    const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  🪴 Venta Droga")
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!perms) return message.channel.send({ embeds: [sinperms] })
    const ventaerror = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  🪴 Venta Droga")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!autor) {
      ventaerror.setDescription("Debe mencionar a un usuario para darle el dinero. \n `s/ventadroga <user mencion> [cantidad] <tipo de droga>`")
      return message.channel.send({ embeds: [ventaerror] })
    }
    if (!args[1]) {
      ventaerror.setDescription("Debe seleccionar la cantidad .\n `s/ventadroga <user mencion> [cantidad] <tipo de droga>`")
      return message.channel.send({ embeds: [ventaerror] })
    }
    if (!args[2]) {
      ventaerror.setDescription("Debe seleccionar si es Metanfetamina 500Gr / Cocaína 500Gr / Marihuana 500Gr .\n `s/ventadroga <user mencion> [cantidad] <tipo de droga>`")
      return message.channel.send({ embeds: [ventaerror] })
    }
    let comprobarsemilla = await Objeto.findOne({
      objeto: args.slice(2).join(' ')
    });
    if (!comprobarsemilla) {
      ventaerror.setDescription(
        `El item **${args.slice(2).join(' ')}** no existe.`
      );
      return message.channel.send({ embeds: [ventaerror] });
    }
    if (comprobarsemilla.data.tipo != 'droga') {
      ventaerror.setDescription(
        `El item **${args.slice(2).join(' ')}** no es una una droga.`
      );
      return message.channel.send({ embeds: [ventaerror] });
    }
    if (args[1] > 5 || args[1] < 1) {
      ventaerror.setDescription("En una venta solo se puede vender 5x 500Gr de droga como maximo y como minimo 1x 500Gr.\n `s/plantardroga <user mencion> [cantidad] <tipo de semilla>`")
      return message.channel.send({ embeds: [ventaerror] })
    }
    let bal = await Inv.findOne({ userid: autor.id });
    if (!bal.items.includes(args.slice(2).join(' '))) {
      ventaerror.setDescription(
        `El usuario no tiene en un inventario el item **${args
          .slice(2)
          .join(' ')}**.`
      );
      return message.channel.send({ embeds: [ventaerror] });
    }
    const inv = bal.items
    if (args[1] > inv.filter(x => x == args.slice(2).join(' ')).length) {
      ventaerror.setDescription("El usuario no cuenta con la cantidad necesaria en su inventario.\n `s/ventadroga <user mencion> [cantidad] <tipo de droga>`")
      return message.channel.send({ embeds: [ventaerror] })
    }
    switch (args.slice(2).join(' ')) {
      case "Metanfetamina 500Gr":
        var index = bal.items.indexOf(args.slice(2).join(' '))
        bal.items.splice(index, args[1])
        bal.save()
        const joyeria = Math.floor(Math.random() * (1300 - 600)) + 600
        const joy = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle("🪴 Venta Droga")
          .setDescription(`El usuario ${autor} ha vendido ${args[1]}x ${args.slice(2).join(' ')} con éxito y ha ganado ${joyeria * parseInt(args[1])}€ de dinero negro.`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
          
        message.channel.send({ embeds: [joy] })
        const increpro4 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `${joyeria * parseInt(args[1])}` } })
        increpro4.save()
        const increpro5 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${joyeria * parseInt(args[1])}` } })
        increpro5.save()
        break;
      case "Cocaína 500Gr":
        var index = bal.items.indexOf(args.slice(2).join(' '))
        bal.items.splice(index, args[1])
        bal.save()
        const gasolinera = Math.floor(Math.random() * (1150 - 400)) + 400
        const gas = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle("🪴 Venta Droga")
          .setDescription(`El usuario ${autor} ha vendido ${args[1]}x ${args.slice(2).join(' ')} con éxito y ha ganado ${gasolinera * parseInt(args[1])}€ de dinero negro.`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        message.channel.send({ embeds: [gas] })
        const increpr2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `${gasolinera * parseInt(args[1])}` } })
        increpr2.save()
        const increpro3 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${gasolinera * parseInt(args[1])}` } })
        increpro3.save()
        break;
      case "Marihuana 500Gr":
        var index = bal.items.indexOf(args.slice(2).join(' '))
        bal.items.splice(index, args[1])
        bal.save()
        const toolstore = Math.floor(Math.random() * (1000 - 350)) + 350
        const tool = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle("🪴 Venta Droga")
          .setDescription(`El usuario ${autor} ha vendido ${args[1]}x ${args.slice(2).join(' ')} con éxito y ha ganado ${toolstore * parseInt(args[1])}€ de dinero negro.`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        message.channel.send({ embeds: [tool] })
        const increpro = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `${toolstore * parseInt(args[1])}` } })
        increpro.save()
        const increpro1 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${toolstore * parseInt(args[1])}` } })
        increpro1.save()
        break;
      default:
        ventaerror.setDescription("Valor no valido, debe ser jMetanfetamina 500Gr / Cocaína 500Gr / Marihuana 500Gr .\n `s/ventadroga <user mencion> [cantidad] <tipo de droga>`")
        return message.channel.send({ embeds: [ventaerror] })
    }
  }
};