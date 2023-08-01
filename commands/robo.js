const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'robo',
  alias: ["robo"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autor = message.mentions.users.first()
    var perms = message.member.permissions.has("MANAGE_ROLES");
    const Banco = require("../models/banco.js")
    const Inv = require("../models/inventario.js")
    const iniciativa = require("../funciones/iniciativas.js")
    if (await iniciativa.verificariniciativaprivada(client.user.id, message)) return;
    const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  :euro: Robo")
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!perms) return message.channel.send({ embeds: [sinperms] })

    if (!autor) {
      const user = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  :euro: Robo")
        .setDescription("Debe mencionar a un usuario para darle el dinero. \n `s/robo <user mencion> <tipo>`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [user] })
    }
    if (!args[1]) {
      const sac0 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|`  :euro: Robo")
        .setDescription("Debe seleccionar si es joyeria / gasolinera / armeria / toolstore / concesionario.\n`s/robo <user mencion> <tipo>`")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [sac0] })
    }
    async function invobjeto(articulo, cantidad) {
      let usuario = await Inv.findOne({ userid: autor.id }).exec()
      if (!usuario) {
        const nuevo_inv = new Inv({
          userid: autor.id,
          items: articulo
        })

        nuevo_inv.save((err, document) => {
          if (err) console.log(err);
          console.log(document)
        })
      } else {
        let copia = usuario.items.slice();
        for (i = 0; i < cantidad; i++) {
          copia.push(articulo)
        }
        const incres = await Inv.updateOne({ userid: autor.id }, {
          $set: {
            items: copia
          }
        });
      }
    }
    const piezastexto = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro: Robo Piezas")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    switch (args[1]) {
      case "joyeria":
        const joyeria = Math.floor(Math.random() * (18000 - 7000)) + 7000
        const joy = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":euro: Robo")
          .setDescription(`El usuario ${autor} atraco una ${args[1]} con éxito y ha ganado ${joyeria}€ de dinero negro.`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        message.channel.send({ embeds: [joy] })
        const increpro4 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: joyeria } })
        increpro4.save()
        const increpro5 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${joyeria}` } })
        increpro5.save()
        break;
      case "gasolinera":
        const gasolinera = Math.floor(Math.random() * (2000 - 800)) + 800
        const gas = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":euro: Robo")
          .setDescription(`El usuario ${autor} atraco una ${args[1]} con éxito y ha ganado ${gasolinera}€.`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        message.channel.send({ embeds: [gas] })
        const increpr2 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: gasolinera } })
        increpr2.save()
        const increpro3 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${gasolinera}` } })
        increpro3.save()
        break;
        case "toolstore":
          const toolstore = Math.floor(Math.random() * (12000 - 5000)) + 5000;
          const tool = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(":euro: Robo")
            .setDescription(`El usuario ${autor} atraco una ${args[1]} con éxito y ha ganado ${toolstore}€.`)
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp();
          message.channel.send({ embeds: [tool] });
        
          const increpro = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: toolstore } });
          increpro.save();
        
          const increpro1 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${toolstore}` } });
          increpro1.save();
          break;

          case "armeria":
        const armeria = Math.floor(Math.random() * (2 - 1)) + 1;
        const Objeto = require("../models/objeto.js");
        let algo = await Objeto.find({ 'data.tipo': "arma", 'data.ilegal': false }).exec();
        if (!algo) {
          const nop = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(":no_entry_sign: `Error` `|`  :euro: Robo")
            .setDescription(`En la tienda no existe ningun arma.`)
            .setColor("RED")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp();
          return message.channel.send({ embeds: [nop] });
        }
        let arma = algo.map(x => x.objeto);
        var stonks = arma[Math.floor(Math.random() * arma.length)];
        const arm = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":euro: Robo")
          .setDescription(`El usuario ${autor} atraco una ${args[1]} con éxito y ha conseguido ${armeria}x ${stonks}.`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp();
        message.channel.send({ embeds: [arm] });
        const cantidad = Math.floor(Math.random() * 3) + 1;
        invobjeto(stonks, cantidad);
        break;
        case "concesionario":
          const concecionario = Math.floor(Math.random() * (14000 - 6000)) + 6000;
          const conc = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(":euro: Robo")
            .setDescription(`El usuario ${autor} atraco una ${args[1]} con éxito y ha ganado ${concecionario}€.`)
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp();
          message.channel.send({ embeds: [conc] });
        
          const increpro_1 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: concecionario } });
          increpro_1.save();
        
          const increpro_2 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${concecionario}` } });
          increpro_2.save();
          break;
              case "casa":
        const portencajeCasa = Math.floor(Math.random() * (28 - 1)) + 1
        const casas = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":euro: Robo")
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        if (portencajeCasa <= 1) {
          casas.setDescription(`El usuario ${autor} atraco una ${args[1]} con éxito y ha conseguido **Planos Del Banco**.`)
          const Inv = require("../models/inventario")
          let usuario = await Inv.findOne({ userid: autor.id }).exec()
          if (!usuario) {
            const nuevo_inv = new Inv({
              userid: autor.id,
              items: "Planos Del Banco"
            })

            nuevo_inv.save((err, document) => {
              if (err) console.log(err);
              console.log(document)
            })
          } else {
            let copia = usuario.items.slice();
            copia.push("Planos Del Banco")
            const incres = await Inv.updateOne({ userid: autor.id }, {
              $set: {
                items: copia
              }
            });
          }
          return message.channel.send({ embeds: [casas] })
        } else {
          const dineroCasa = Math.floor(Math.random() * (4000 - 1000)) + 1000
          casas.setDescription(`El usuario ${autor} atraco una ${args[1]} con éxito y ha conseguido ${dineroCasa}€.`)
          const increcasa = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { efectivo: dineroCasa } })
          increcasa.save()
          const increcasa1 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${dineroCasa}` } })
          increcasa1.save()
          return message.channel.send({ embeds: [casas] })
        }
        break;
      case "rehenes":
        const rehen = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":euro: Robo")
          .setDescription(`El usuario ${autor} ha usado como rehenes a ${args[2]} personas, y a pedido por cada una ${args[3]}€ de dinero negro.[${args[2] * args[3]}€]`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        if (!args[2]) {
          rehen.setDescription("No ha definido el numero de rehenes. \n`s/robo <user mencion> rehenes <cantidad de rehenes> [cantidad de dinero por rehen]`")
          return message.channel.send({ embeds: [rehen] })
        }
        if (!args[3] || args[3] > 500 || args[3] < 100) {
          rehen.setDescription(!args[3] ? "No ha definido la cantidad de dinero por rehen. \n`s/robo <user mencion> rehenes <cantidad de rehenes> [cantidad de dinero por rehen]`" : "La cantidad de dinero por rehen no puede ser mayor a 500€ o inferior a 100€. \n`s/robo <user mencion> rehenes <cantidad de rehenes> [cantidad de dinero por rehen]`")
          return message.channel.send({ embeds: [rehen] })
        }
        message.channel.send({ embeds: [rehen] })
        const increpro8 = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: args[2] * args[3] } })
        increpro8.save()
        const increpro9 = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${args[2] * args[3]}` } })
        increpro9.save()
        break;
      default:
        const sac3 = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(":no_entry_sign: `Error` `|`  :euro: Robo")
          .setDescription("Valor no valido, debe ser joyeria / gasolinera / armeria / toolstore / rehenes / concesionario .\n`s/robo <user mencion> <tipo>`")
          .setColor("RED")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [sac3] })
    }
  }
};