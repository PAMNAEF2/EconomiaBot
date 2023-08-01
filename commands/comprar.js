const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'comprar',
  alias: ["comprar"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.author
    const Objetos = require("../models/objeto.js")
    const historial = require("../models/historial.js")
    const Objeto = require("../models/tienda.js")
    const Banco = require("../models/banco.js")
    const Inv = require("../models/inventario.js")
    const { iva } = require("../info.json")
    const errorcomprar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  💳 Comprar")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const comprar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("💳 Comprar")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()

    let argsnumero, argsitem;
    if (isNaN(args[0])) {
      argsnumero = 1;
      argsitem = args.join(" ");
    } else {
      argsnumero = args[0];
      argsitem = args.slice(1).join(" ");
    }

    let nec = await Objetos.findOne({ objeto: argsitem }).exec()
    let bal = await Objeto.findOne({ objeto: argsitem }).exec()
    if (!bal) {
      errorcomprar.setDescription(`Ese objeto no existe.`)
      return message.channel.send({ embeds: [errorcomprar] });
    }
    if (bal.stock != null && bal.stock <= 0) {
      errorcomprar.setDescription(`En la tienda no hay suficientes objetos de  **${argsitem}**.`)
      return message.channel.send({ embeds: [errorcomprar] })
    }
    if (bal.stock != null && bal.stock < argsnumero) {
      errorcomprar.setDescription(`En la tienda no hay suficientes objetos de **${bal.stock}x ${argsitem}**.`)
      return message.channel.send({ embeds: [errorcomprar] })
    }
    if (nec.data.roles_necesitas != 0) {
      if (!message.member.roles.cache.find(rol => rol.id === `${nec.data.roles_necesitas}`)) {
        errorcomprar.setDescription(`Para comprar este objeto necesitas el rol <@&${nec.data.roles_necesitas}>.`)
        return message.channel.send({ embeds: [errorcomprar] })
      }
    }
    let dinero = await Banco.findOne({ user_id: autor.id }).exec()
    if (isNaN(argsnumero || 1)) {
      errorcomprar.setDescription("Debe poner un numero. \n `s/comprar <cantidad> [nombre item]`")
      return message.channel.send({ embeds: [errorcomprar] })
    }
    if (argsnumero <= 0) {
      errorcomprar.setDescription("El numero no puede ser inferior a 1. \n `s/comprar <cantidad> [nombre item]`")
      return message.channel.send({ embeds: [errorcomprar] })
    }
    if (bal.stock != null) {
      const increstock = await Objeto.findOneAndUpdate({ objeto: argsitem }, { $set: { stock: bal.stock - argsnumero } }).exec()
      increstock.save()
      // {$inc: {stock: `-${argsnumero}`}}).exec()
    }
    let bals = await Objeto.findOne({ objeto: argsitem }).exec()
    let preciofinal = Math.round(bals.data.precio * iva) * argsnumero + Math.round(bals.data.precio * argsnumero)
    let ivafinal = Math.round(bals.data.precio * iva) * argsnumero
    if (bal) {
      if (nec.data.ilegal) {
        const requiereilgeal = parseInt(dinero.dinero_negro);
        if (requiereilgeal < preciofinal) {
          errorcomprar.setDescription(`Usted no cuenta con la cantidad necesaria en dinero negro.`)
          return message.channel.send({ embeds: [errorcomprar] })
        } else {
          const decreilegal = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `-${preciofinal}` } }).exec()
          decreilegal.save()
          comprar.setDescription(`Usted a comprado ${argsnumero || 1} ${argsitem} por la cantidad de ${preciofinal}€.`)
    
          if (bal.stock != null) {
            const masdinero = Math.floor(Math.random() * (100 - 20)) + 20
            async function updateObjetoMas() {
              const user = await Tienda.updateOne({ objeto: argsitem }, {
                $inc: {
                  'data.precio': `${masdinero}`
                }
              });
            }
            updateObjetoMas()
          }
        }
      } else {
        const requiere = parseInt(dinero.efectivo);
        if (requiere < preciofinal) {
          errorcomprar.setDescription(`Usted no cuenta con la cantidad necesaria en efectivo.`)
          return message.channel.send({ embeds: [errorcomprar] })
        } else {
          const decre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: `-${preciofinal}` } }).exec()
          decre.save()
          comprar.setDescription(`Usted a comprado ${argsnumero || 1} ${argsitem} por la cantidad de ${preciofinal}€ IVA ${ivafinal}€.`)

          const logs = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle("💳 Comprar")
          .setDescription(`**El usuario ${message.author} a comprado** ${argsnumero || 1} ${argsitem} por la cantidad de ${preciofinal}€ IVA ${ivafinal}€.`)
          .setColor("RANDOM")
          .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
          client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})
          message.channel.send({ embeds: [comprar] })
          const Historial = new historial({
            id: `${message.author.id}-${Date.now()}`,
            user_id: message.author.id,
            item: bal.objeto,
            price: preciofinal,
          });
          await Historial.save();
        }
      }
      try {
        /////////////Extras/////////////
        const increscs = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `${preciofinal - ivafinal}` } }).exec()
        increscs.save()
        const increscs1 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { banco: `${ivafinal}` } }).exec()
        increscs1.save()
        //////////////////////////

        let usuario = await Inv.findOne({ userid: autor.id }).exec()
        if (!usuario) {
          const nuevo_inv = new Inv({
            userid: autor.id,
            items: argsitem
          })

          nuevo_inv.save((err, document) => {
            if (err) console.log(err);
            console.log(document)
          })
          if (argsnumero > 1) {
            let copias = usuario.items.slice();
            for (i = 0; i < argsnumero; i++) {
              copias.push(argsitem)
            }
            const incresoss = await Inv.updateOne({ userid: autor.id }, {
              $set: {
                items: copias
              }
            }).exec()
            //incresoss.save()
          }
        } else {
          let copia = usuario.items.slice();
          for (i = 0; i < argsnumero; i++) {
            copia.push(argsitem)
          }
          /*const incres = await Inv.updateOne({userid: autor.id}, {
            $push: {
              items: argsitem
            }
          }); */
          const incres = await Inv.updateOne({ userid: autor.id }, {
            $set: {
              items: copia
            }
          }).exec()
          //incres.save();
        }
      } catch (e) {
        console.error(e)
        let error = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setColor("RED")
          .setTitle(":no_entry_sign: `Error`")
          .setDescription(":no_entry_sign: `Error` `|` Vaya parece que ha sucedido algo inesperado.")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [error] });
      }

    } else {
      const s4 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  💳 Comprar")
        .setDescription(`El objeto ${argsitem || "no definido"} no existe en la tienda.`)
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      message.channel.send({ embeds: [s4] })
    }
  }
}; 