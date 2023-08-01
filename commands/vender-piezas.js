const Discord = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'vender-piezas',
  alias: ["vender-piezas"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const autor = message.author
    const Inv = require("../models/inventario.js")
    const Objeto = require("../models/objeto.js")
    const Banco = require("../models/banco.js")
    const Tienda = require("../models/tienda.js")
    const jso = require("../crafteoArmas.json")
    const piezaerror = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  🔫 Vender Piezas")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!args) {
      piezaerror.setDescription("Debe definir la cantida de piezas ha vender.\n `s/vender-piezas <cantidad> [nombre item]`")
      return message.channel.send({ embeds: [piezaerror] })
    }
    if (!args[0]) {
      piezaerror.setDescription("Debe definir la cantida de piezas ha vender.\n `s/vender-piezas <cantidad> [nombre item]`")
      return message.channel.send({ embeds: [piezaerror] })
    }
    if (isNaN(args[0])) {
      piezaerror.setDescription("La cantidad debe ser un numero.\n `s/vender-piezas <cantidad> [nombre item]`")
      return message.channel.send({ embeds: [piezaerror] })
    }
    if (!args[1]) {
      piezaerror.setDescription("Debe definir el nombre de la pieza.\n `s/vender-piezas <cantidad> [nombre item]`")
      return message.channel.send({ embeds: [piezaerror] })
    }
    let pieza = args.slice(1).join(" ")
    let mirar = await Objeto.findOne({ objeto: pieza })
    let mirarInv = await Inv.findOne({ userid: autor.id })
    if (!mirar) {
      piezaerror.setDescription(`El item **${pieza}** no existe.`)
      return message.channel.send({ embeds: [piezaerror] })
    }
    if (mirar.data.tipo != "piezas_arma") {
      piezaerror.setDescription(`El item **${pieza}** no es una pieza de arma.`)
      return message.channel.send({ embeds: [piezaerror] })
    }
    if (!mirarInv.items.includes(pieza)) {
      piezaerror.setDescription(`El usuario no tiene en su inventario el item **${pieza}**.`)
      return message.channel.send({ embeds: [piezaerror] });
    }
    const inv = mirarInv.items
    if (args[0] > inv.filter(x => x == args.slice(1).join(" ")).length) {
      piezaerror.setDescription("Usted no cuenta con la cantidad necesaria en su inventario.\n `s/vender-piezas <cantidad> [nombre item]`")
      return message.channel.send({ embeds: [piezaerror] })
    }
    const preciopiezas = Math.floor(Math.random() * (150 - 20)) + 20
    let usuario = await Inv.findOne({ userid: client.user.id }).exec()
    let copia = usuario.items.slice();
    for (i = 0; i < args[0]; i++) {
      copia.push(pieza)
    }
    const incres = await Inv.updateOne({ userid: client.user.id }, {
      $set: {
        items: copia
      }
    }).exec()
    var index = mirarInv.items.indexOf(pieza)
    mirarInv.items.splice(index, args[0])
    mirarInv.save()
    const incre = await Banco.findOneAndUpdate({ user_id: autor.id }, { $inc: { dinero_negro: `${preciopiezas * parseInt(args[0])}` } })
    incre.save()
    const decre = await Banco.findOneAndUpdate({ user_id: client.user.id }, { $inc: { efectivo: `-${preciopiezas * parseInt(args[0])}` } })
    decre.save()
    const piezafin = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("🔫 Vender Piezas")
      .setColor("RANDOM")
      .setDescription(`El usuario <@${autor.id}> ha vendido ${args[0]}x ${pieza} por ${preciopiezas * parseInt(args[0])}€.`)
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    message.channel.send({ embeds: [piezafin] })
    //let piezasActuales = new Map()
    const invdeepweb = usuario.items
    /*const piezasTotal = Objeto.find({ 'data.tipo': "piezas_arma" })
    for (i in piezasTotal) {
      piezasActuales.set(i.objeto, invdeepweb.filter(x => x == i.objeto.length))
    }*/
    //const crafteo = require("../crafteoArmas.json")
    for (let i = 1; i < jso["armas"].length; i++) {
      let armaActual = jso["armas"][i]["craft"]
      if (armaActual.every(r => invdeepweb.includes(r))) {
        /*for (let j = 0; j <= armaActual.length; j++) {
          console.log(armaActual[j])
          console.log(armaActual.length)
          var index = usuario.items.indexOf(armaActual[j])
          usuario.items.splice(index, 1)
        }*/
        for (j in armaActual) {
          var index = usuario.items.indexOf(armaActual[j])
          usuario.items.splice(index, 1)
          usuario.save()
        }
        let objArma = jso["armas"][i]["name"]
        let obj = await Tienda.findOne({ objeto: objArma })
        if (obj) {
          async function updateObjeto() {
            const user = await Tienda.updateOne({ objeto: objArma }, {
              $inc: {
                'stock': 1
              }
            });
          }
          updateObjeto()
          const masdinero = Math.floor(Math.random() * (60 - 20)) + 20
          async function updateObjetoMas() {
            const user = await Tienda.updateOne({ objeto: objArma }, {
              $inc: {
                'data.precio': `-${masdinero}`
              }
            });
          }
          updateObjetoMas()
          const piezafin = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setTitle("🔫 Creación De Armas")
            .setColor("RANDOM")
            .setDescription(`Se ha creado el arma 1x **${objArma}** y se ha añadido a la tienda.`)
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          return message.channel.send({ embeds: [piezafin] })
        }
      }
    }
  }
};