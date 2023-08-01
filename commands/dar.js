const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'dar',
  alias: ["dar"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }
    
    if (message.author.bot) return;
    const autor = message.mentions.users.first()
    const Inv = require("../models/inventario.js")
    const Banco = require("../models/banco.js")
    let bal = await Inv.findOne({ userid: message.author.id })
    const vender = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📦 Dar")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  
      if (autor.id === message.author.id) {
        vender.setDescription(`Usted no puede darte cosas a ti mismo.`);
        return message.channel.send({ embeds: [vender] });
      }
  
    if (!args) {
      vender.setDescription("`s/dar <user mencion> <cantidad>[nombre item]`")
      vender.setColor("RED")
      return message.channel.send({ embeds: [vender] })
    }
        if (!autor) {
      vender.setDescription("Usted no mencionó a la persona a la que va ha dar.\n `s/dar <user mencion> <cantidad>[nombre item]`")
      vender.setColor("RED")
      return message.channel.send({ embeds: [vender] })
    }
    if (!args[1]) {
      vender.setDescription("Usted no ha puesto la cantidad de objetos que va ha dar.\n`s/dar <user mencion> <cantidad>[nombre item]`")
      vender.setColor("RED")
      return message.channel.send({ embeds: [vender] })
    }
    if (!bal || !bal.items.includes(args.slice(2).join(" "))) {
      vender.setDescription(`No tiene en su inventario ningun objeto que se llame ${args.slice(2).join(" ")}.`)
      vender.setColor("RED")
      return message.channel.send({ embeds: [vender] })
    }
    const invss = bal.items
    if (args[1] > invss.filter(x => x == args.slice(2).join(" ")).length) {
      vender.setDescription("Usted no cuenta con la cantidad necesaria en su inventario.\n`s/dar <user mencion> <cantidad>[nombre item]`")
      vender.setColor("RED")
      return message.channel.send({ embeds: [vender] })
    }
    if (args[1] <= 0) {
      vender.setDescription("El numero de objetos que quiere dar no puede ser inferior ni mayor a 1")
      vender.setColor("RED")
      return message.channel.send({ embeds: [vender] })
    }

    const Alquiler = require("../models/alquiler.js")
    let bal5 = await Alquiler.findOne({ user_id: message.author.id })
    if (!bal5) {
    } else {
      if (args.slice(2).join(" ") == bal5.data.objetoalquiler) {
        vender.setDescription(`No se puede dar un objeto que tienes en alquiler.`)
        vender.setColor("RED")
        return message.channel.send({ embeds: [vender] })
      }
    }
    async function operacion() {
      let bals = await Inv.findOne({ userid: message.author.id })
      var index = bals.items.indexOf(args.slice(2).join(" "))
      bals.items.splice(index, args[1])
      bals.save()
      try {
        let usuario = await Inv.findOne({ userid: autor.id }).exec()
        if (!usuario) {
          const nuevo_inv = new Inv({
            userid: autor.id,
            items: args.slice(2).join(" ")
          })

          nuevo_inv.save((err, document) => {
            if (err) console.log(err);
            console.log(document)
          })
          if (args[1] > 1) {
            let copias = usuario.items.slice();
            for (i = 0; i < args[1] - 1; i++) {
              copias.push(args.slice(2).join(" "))
            }
            const incressos = await Inv.updateOne({ userid: autor.id }, {
              $set: {
                items: copias
              }
            }).exec()
          }
        } else {
          let copia = usuario.items.slice();
          for (i = 0; i < args[1]; i++) {
            copia.push(args.slice(2).join(" "))
          }
          const incres = await Inv.updateOne({ userid: autor.id }, {
            $set: {
              items: copia
            }
          }).exec()
        }
      } catch (e) {
        console.error(e)
        vender.setColor("RED")
        vender.setTitle(":no_entry_sign: `Error`")
        vender.setDescription(":no_entry_sign: `Error` `|` Vaya parece que ha sucedido algo inesperado.")
        return message.channel.send({ embeds: [vender] });
      }
    }

    operacion()
    vender.setTitle("📈 Vender")
    vender.setDescription(`Ha dado el objeto ${args[1]}x ${args.slice(3).join(" ")} al usuario ${autor}.`)
    vender.setColor("RANDOM")
    const logs = new Discord.MessageEmbed()
    .setAuthor(message.member.displayName, message.author.displayAvatarURL())
    .setTitle("📈 Vender")
    .setDescription(`**El usuario ${message.author} le a dado al usuario ${autor}** ${args[1]}x ${args.slice(3).join(" ")}`)
    .setColor("RANDOM")
    .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
    .setTimestamp()
    client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})
    return message.channel.send({ embeds: [vender] })

  }
};