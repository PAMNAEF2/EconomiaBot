const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'editar-item',
  alias: ["edit-item"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autor = message.author
    const Objeto = require("../models/objeto.js")
    const Tienda = require("../models/tienda.js")
    let mirar = await Objeto.findOne({ objeto: args.slice(2).join("") })
    var perms = message.member.permissions.has("MANAGE_CHANNELS");
    if (!perms) {
      const sinperms = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(`:euro: Editar Articulo`)
        .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
      return message.channel.send({ embeds: [sinperms] })
    }
    const edit1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro: Editar Articulo`)
      .setDescription("Debe seleccionar si es quitar / dar / necesitas / declarar / stock / precio.\n `s/editar-item <tipo> <rol mencion> [nombre item]` \n **Ejemplo:** s/editar-item dar @rol *item*")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!args[0]) return message.channel.send({ embeds: [edit1] })
    if (!isNaN(args[0])) return message.channel.send({ embeds: [edit1] })
    let bal = await Objeto.findOne({ objeto: args.slice(2 || 3).join(" ") }).exec()
    const s4 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":euro: Editar Articulo")
      .setDescription(`El objeto ${args.slice(2).join("")} no existe en la tienda.`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!bal) return message.channel.send({ embeds: [s4] })
    const listo = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro: Editar Articulo`)
      .setDescription(`Se ha editado con exito el articulo ${args.slice(2).join(" ")}`)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const mi_rol = message.mentions.roles.first();
    switch (args[0]) {
      case "dar":
        if (!mi_rol) {
          const edit2 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(`:euro: Editar Articulo`)
            .setDescription("Debe mencionar el rol que quiere dar cuando se use el comando s/usar\n `s/editar-item <tipo> <rol mencion> [nombre item]`")
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          return message.channel.send({ embeds: [edit2] })
        }
        async function updateObjeto() {
          const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, {
            $set: {
              'data.roles_dar': mi_rol.id
            }
          });
        }
        updateObjeto()
        return message.channel.send({ embeds: [listo] })
        break;
      case "quitar":
        if (!mi_rol) {
          const edit3 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(`:euro: Editar Articulo`)
            .setDescription("Debe mencionar el rol que quiere quitar cuando se use el comando s/usar\n `s/editar-item <tipo> <rol mencion> [nombre item]`")
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          return message.channel.send({ embeds: [edit3] })
        }
        async function updateObjeto1() {
          const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, {
            $set: {
              'data.roles_quitar': mi_rol.id
            }
          });
        }
        updateObjeto1()
        return message.channel.send({ embeds: [listo] })
        break;
      case "necesitas":
        if (!mi_rol) {
          const edit3 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(`:euro: Editar Articulo`)
            .setDescription("Debe mencionar el rol que necesitas para usar el comando s/usar\n `s/editar-item <tipo> <rol mencion> [nombre item]`")
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          return message.channel.send({ embeds: [edit3] })
        }
        async function updateObjeto2() {
          const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, {
            $set: {
              'data.roles_necesitas': mi_rol.id
            }
          });
        }
        updateObjeto2()
        return message.channel.send({ embeds: [listo] })
        break;
      case "declarar":
        const edit4 = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(`:euro: Editar Articulo`)
          .setDescription(`El articulo ${args.slice(2).join(" ")} ha sido declarado como ${args[1]}`)
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        if (args[1] == "ilegal") {
          async function updateObjeto3() {
            const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, {
              $set: {
                'data.ilegal': true
              }
            });
          }
          updateObjeto3()
          return message.channel.send({ embeds: [edit4] })
        }
        if (args[1] == "legal") {
          async function updateObjeto3() {
            const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, {
              $set: {
                'data.ilegal': false
              }
            });
          }
          updateObjeto3()
          return message.channel.send({ embeds: [edit4] })
        }
        if (args[1] == "nousable") {
          async function updateObjeto10() {
            const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, {
              $set: {
                'data.usable': false
              }
            });
          }
          updateObjeto10()
          return message.channel.send({ embeds: [edit4] })
        }
        if (args[1] == "usable") {
          async function updateObjeto10() {
            const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, {
              $set: {
                'data.usable': true
              }
            });
          }
          updateObjeto10()
          return message.channel.send({ embeds: [edit4] })
        }
        /*if (args[1] == "arma" || args[1] == "coche" || args[1] == "item") {
          async function updateObjeto4() {
            const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, { $set: { 'data.tipo': args[1] } });
          }
          updateObjeto4()
          return message.channel.send({ embeds: [edit4] })
        }*/
        if (args[1] == "propiedad_mediana" || args[1] == "propiedad_grande" || args[1] == "propiedad_pequeña") {
          const edit6 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(`:euro: Editar Articulo`)
            .setDescription("Debe seleccionar la ubicancion de la propiedad granjas / suburbios / empresa.\n `s/editar-item declarar <tipo> <ubicacion> [nombre item]` \n **Ejemplo:** s/editar-item declarar arma *item*")
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          if (!args[2]) return message.channel.send({ embeds: [edit6] })
          if (args[2] == "granja" || args[2] == "housing" || args[2] == "empresa" || args[2] == "cuartel") {
            async function updateObjeto5() {
              const user = await Objeto.updateOne({ objeto: args.slice(3).join(" ") }, {
                $set: { 'data.tipo': args[1] }
              }, {
                  $set: { 'data.ubicacion': args[2] }
                });
            }
            updateObjeto5()
            return message.channel.send({ embeds: [edit4] })
          } else return message.channel.send({ embeds: [edit6] });
        }
        if (args[1]) {
          async function updateObjeto4() {
            const user = await Objeto.updateOne({ objeto: args.slice(2).join(" ") }, { $set: { 'data.tipo': args[1] } });
          }
          updateObjeto4()
          return message.channel.send({ embeds: [edit4] })
        }
        const edit5 = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle(`:euro: Editar Articulo`)
          .setDescription("Debe seleccionar si es propiedad_pequeña / propiedad_mediana / propiedad_grande / arma / ilegal.\n `s/editar-item declarar <tipo> [nombre item]` \n **Ejemplo:** s/editar-item declarar arma *item*")
          .setColor("RANDOM")
          .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
        return message.channel.send({ embeds: [edit5] })
        break;
      case "stock":
        if (isNaN(args[1])) {
          const edit7 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(`:euro: Editar Articulo`)
            .setDescription("Debe poner el numero de items que habra disponible en la tienda. \n `s/editar-item stock <cantidad> [nombre item]`")
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          return message.channel.send({ embeds: [edit7] })
        }
        async function updateObjeto6() {
          const user = await Tienda.updateOne({ nombre: args.slice(2).join(" ") }, {
            stock: args[1]
          });
        }
        updateObjeto6()
        return message.channel.send({ embeds: [listo] })
        break;
      case "precio":
        if (isNaN(args[1])) {
          const edit8 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle(`:euro: Editar Articulo`)
            .setDescription("Debe poner el precio del item que aparecera en la tienda. \n `s/editar-item precio <precio> [nombre item]`")
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          return message.channel.send({ embeds: [edit8] })
        }
        async function updateObjeto7() {
          const user = await Tienda.updateOne({ nombre: args.slice(2).join(" ") }, {
            'data.precio': args[1]
          });
        }
        updateObjeto7()
        return message.channel.send({ embeds: [listo] })
        break;
      default:
        return message.channel.send({ embeds: [edit1] })
    }
  }
};