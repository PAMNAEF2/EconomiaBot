const Discord = require('discord.js');
const { Client, MessageEmbed } = require('discord.js');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'plantardroga',
  alias: ['plantardroga'],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.mentions.users.first();
    const Inv = require('../models/inventario.js');
    const Objeto = require('../models/objeto.js');
    let plantarerror = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor('RED')
      .setTitle(':no_entry_sign: `Error` `|` :potted_plant: Plantar Droga')
      .setFooter('Solicitado por: ' + message.member.displayName, message.author.avatarURL())
      .setTimestamp();
    var perms = message.member.permissions.has("MANAGE_ROLES");
    if (!perms) {
      const sinperms = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(':no_entry_sign: `Error` `|` :potted_plant: Plantar Droga')
        .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [sinperms] })
    }
    if (!autor) {
      plantarerror.setDescription('Debe mencionar a un usuario que quiere plantar. \n `s/plantardroga <user mencion> [cantidad] <tipo de droga>`')
      return message.channel.send({ embeds: [plantarerror] });
    }
    if (!args[1]) {
      plantarerror.setDescription(
        'Debe especificar la cantidad de semillas. \n `s/plantardroga <user mencion> [cantidad] <tipo de semilla>`'
      );
      return message.channel.send({ embeds: [plantarerror] });
    }
    if (isNaN(args[1])) {
      plantarerror.setDescription(
        'La cantidad de semillas debe ser un numero. \n `s/plantardroga <user mencion> [cantidad] <tipo de semilla>`'
      );
      return message.channel.send({ embeds: [plantarerror] });
    }
    if (!args.slice(2).join(' ')) {
      plantarerror.setDescription(
        'Debe especificar el tipo de semilla. \n `s/plantardroga <user mencion> [cantidad] <tipo de semilla>`'
      );
      return message.channel.send({ embeds: [plantarerror] });
    }
    let comprobarsemilla = await Objeto.findOne({
      objeto: args.slice(2).join(' ')
    });
    if (!comprobarsemilla) {
      plantarerror.setDescription(
        `El item **${args.slice(2).join(' ')}** no existe.`
      );
      return message.channel.send({ embeds: [plantarerror] });
    }
    if (comprobarsemilla.data.tipo != 'semilla_droga') {
      plantarerror.setDescription(
        `El item **${args.slice(2).join(' ')}** no es una semilla de droga.`
      );
      return message.channel.send({ embeds: [plantarerror] });
    }
    let bal = await Inv.findOne({ userid: autor.id });
    if (!bal.items.includes(args.slice(2).join(' '))) {
      plantarerror.setDescription(
        `El usuario no tiene en un inventario el item **${args
          .slice(2)
          .join(' ')}**.`
      );
      return message.channel.send({ embeds: [plantarerror] });
    }
    if (args[1] > 5 || args[1] < 1) {
      plantarerror.setDescription("En una platacion solo se puede plantar 5 semillas como maximo y como minimo 1 semilla.\n `s/plantardroga <user mencion> [cantidad] <tipo de semilla>`")
      return message.channel.send({ embeds: [plantarerror] })
    }
    const inv = bal.items
    if (args[1] > inv.filter(x => x == args.slice(2).join(' ')).length) {
      plantarerror.setDescription("El usuario no cuenta con la cantidad necesaria en su inventario.\n `s/plantardroga <user mencion> [cantidad] <tipo de semilla>`")
      return message.channel.send({ embeds: [plantarerror] })
    }
    let plantariniciar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor('RANDOM')
      .setTitle(':potted_plant: Plantar Droga')
      .setDescription(
        `El usuario ${autor} ha plantado ${args[1]}x ${args
          .slice(2)
          .join(
            ' '
          )}. \n\n Reaccion en 🪴 para iniciar la plantacion.`
      )
      .setFooter(
        'Solicitado por: ' + message.member.displayName,
        message.author.avatarURL()
      )
      .setTimestamp();
    async function dardroga(argsitem, argsnumero) {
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
        }
      } else {
        let copia = usuario.items.slice();
        for (i = 0; i < argsnumero; i++) {
          copia.push(argsitem)
        }
        const incres = await Inv.updateOne({ userid: autor.id }, {
          $set: {
            items: copia
          }
        }).exec()
      }
    }
    var index = bal.items.indexOf(args.slice(2).join(' '))
    bal.items.splice(index, args[1])
    bal.save()
    let faseactual = 0
    let argsitem
    message.channel.send({ embeds: [plantariniciar] }).then(msg => {
      msg.react('🪴');
      const filter = (reaction, user) => {
        return (
          ['🪴', '✅', '🌞', '💦', '🧺', '🪦', '⚱️'
          ].includes(reaction.emoji.name) &&
          reaction.users.cache.get(autor.id)
        );
      };
      const collector = msg.createReactionCollector({ filter });

      collector.on('collect', (reaction, user) => {
        //reaction.users.remove(user.id); //Quita todas las reacciones de un usuario
        setTimeout(() => {
          if (!msg.deleted) {
            plantariniciar.setDescription("🪦 \n\n (La planta se ha muerto)")
            msg.edit({ embeds: [plantariniciar] })
          }
          collector.stop('Plantacion terminada');
        }, 1200000);
        if (reaction.emoji.name === '🪴' && faseactual == 0) {
          msg.reactions.resolve("🪴").users.remove(client.user.id);
          plantariniciar.setDescription("🕳 \n\n (La semilla ha sido plantada con éxito. Cada 3-5 minutos aparecera una reaccion a la cual debera reaccionar con un maximo de 4 reacciones, el bot le hara ping cada vez que aparezca una nueva reaccion, si pasan 20 minutos y no ha completado las 4 reacciones la plantación morira y la perdera.)")
          msg.edit({ embeds: [plantariniciar] })
          let primersafase = Math.floor(Math.random() * (300000 - 180000)) + 180000
          setTimeout(() => {
            faseactual = 1
            msg.react('⚱️')
            plantariniciar.setDescription("🕳 \n\n (Reaccion en ⚱️ para echar estierco a la planta)")
            msg.edit({ embeds: [plantariniciar] })
            message.channel.send(`<@${autor.id}> Siguiente fase lista`).then(msgm => {
              if (!msgm.deleted) {
                msgm.delete({ timeout: 20000 });
              }
            })
          }, primersafase);
        }
        if (reaction.emoji.name === '⚱️' && faseactual == 1) {
          msg.reactions.resolve("⚱️").users.remove(client.user.id);
          plantariniciar.setDescription("🌱 \n\n (La planta todavia no esta lista)")
          msg.edit({ embeds: [plantariniciar] })
          let primersafase = Math.floor(Math.random() * (300000 - 180000)) + 180000
          setTimeout(() => {
            faseactual = 2
            msg.react('💦')
            plantariniciar.setDescription("🌱 \n\n (Reaccion en 💦 para regar la planta)")
            msg.edit({ embeds: [plantariniciar] })
            message.channel.send(`<@${autor.id}> Siguiente fase lista`).then(msgm => {
              if (!msgm.deleted) {
                msgm.delete({ timeout: 20000 });
              }
            })
          }, primersafase);
        }
        if (reaction.emoji.name === '💦' && faseactual == 2) {
          msg.reactions.resolve("💦").users.remove(client.user.id);
          plantariniciar.setDescription("🪴 \n\n (La planta todavia no esta lista)")
          msg.edit({ embeds: [plantariniciar] })
          let primersafase = Math.floor(Math.random() * (300000 - 180000)) + 180000
          setTimeout(() => {
            faseactual = 3
            msg.react('🌞')
            plantariniciar.setDescription("🪴 \n\n (Reaccion en 🌞 para dejar al sol la planta)")
            msg.edit({ embeds: [plantariniciar] })
            message.channel.send(`<@${autor.id}> Siguiente fase lista`).then(msgm => {
              if (!msgm.deleted) {
                msgm.delete({ timeout: 20000 });
              }
            })
          }, primersafase);
        }
        if (reaction.emoji.name === '🌞' && faseactual == 3) {
          msg.reactions.resolve("🌞").users.remove(client.user.id);
          plantariniciar.setDescription("🌳 \n\n (La planta todavia no esta lista)")
          msg.edit({ embeds: [plantariniciar] })
          let primersafase = Math.floor(Math.random() * (300000 - 180000)) + 180000
          setTimeout(() => {
            faseactual = 4
            msg.react('🧺')
            plantariniciar.setDescription("🌳 \n\n (La planta ya esta lista. Reaccion en 🧺 para recoger los frutos)")
            msg.edit({ embeds: [plantariniciar] })
            message.channel.send(`<@${autor.id}> Siguiente fase lista`).then(msgm => {
              if (!msgm.deleted) {
                msgm.delete({ timeout: 20000 });
              }
            })
          }, primersafase);
        }
        if (reaction.emoji.name === '🧺' && faseactual == 4) {
          msg.reactions.resolve("🧺").users.remove(client.user.id);
          plantariniciar.setDescription("🌳  🥬 🥬 🥬\n\n (La plantacion ya ha sido recogida)")
          msg.edit({ embeds: [plantariniciar] })
          switch (args.slice(2).join(' ')) {
            case "Semilla de Metanfetamina":
              argsitem = "Metanfetamina 500Gr"
              break;
            case "Semilla de Cocaína":
              argsitem = "Cocaína 500Gr"
              break;
            case "Semilla de Marihuana":
              argsitem = "Marihuana 500Gr"
              break;
          }
          dardroga(argsitem, args[1])
          collector.stop('Plantacion terminada');
        }
      });

      collector.on('end', collected => {
        if (faseactual == 4) {
          if (!msg.deleted) {
            msg.delete();
            plantariniciar.setDescription(`El usuario <@${autor.id}> ha recogido su plantación con éxito y ha recibido ${args[1]}x ${argsitem}`)
            message.channel.send({ embeds: [plantariniciar] })
          }
        }
      });
    });
  }
};
