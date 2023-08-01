const Refund = require("../models/devolucion.js");
const Purchase = require("../models/historial.js");
const Inventario = require("../models/inventario.js");
const Banco = require("../models/banco.js");
const Discord = require("discord.js");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: "devolver",
  description: "Devuelve un objeto comprado en un plazo de 1 día y recibe un reembolso",
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const devolucion = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|` 💳 Devolucion")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();
      const devolucionc = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("💳 Devolucion")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();


    const itemID = args[0];
    if (!itemID) {
        devolucion.setDescription(`Por favor, introduce el ID de la compra que deseas devolver`);
        return message.channel.send({ embeds: [devolucion] });
    }

    if (itemID.length < 32 || itemID.length > 32){
        devolucion.setDescription(`La id  || ${args[0]} ||  tiene que ser una cadena de 32 caracteres.`)

    }
    try {
      const purchase = await Purchase.findOne({ id: itemID });
      if (!purchase) {
        devolucion.setDescription(`No se ha encontrado la ID de la compra.`);
        return message.channel.send({ embeds: [devolucion] });
      }

      const userInventario = await Inventario.findOne({ userid: message.author.id, id: itemID });
      if (!userInventario) {
        devolucion.setDescription(`No tienes en tu cuenta ningun ticket que sea igual que ${itemID}.`);
        return message.channel.send({ embeds: [devolucion] });
      }
        
      if (purchase.devuelto === true) {
        devolucion.setDescription(`El ticket con la ID ${itemID} el objeto ya ha sido devuelto.`);
        return message.channel.send({ embeds: [devolucion] });
      }
      
      const tiempoTranscurrido = Date.now() - new Date(purchase.date).getTime();
      const tiempoLimite = 86400000; // 24 horas en milisegundos
      if (tiempoTranscurrido > tiempoLimite) {
        devolucion.setDescription(`Ya ha pasado el plazo de devolución.`);
        return message.channel.send({ embeds: [devolucion] });
      }


      const reembolso = Math.round(purchase.price * 0.6);

      const userBanco = await Banco.findOne({ user_id: message.author.id });
      if (!userBanco) {
        devolucion.setDescription(`No tienes una cuenta bancaria.`);
        return message.channel.send({ embeds: [devolucion] });
      }
      userBanco.efectivo += reembolso;
      await userBanco.save();

      const objetoIndex = userInventario.items.findIndex((i) => i.id === itemID);
      userInventario.items.splice(objetoIndex, 1);
      await userInventario.save();
      Inventario.updateOne({ userid: message.author.id }, { $pull: { items: itemID }})

      const refundData = {
        user_id: message.author.id,
        item_id: itemID,
        refund_amount: reembolso,
        date: Date.now(),
      };
      const newRefund = new Refund(refundData);
      await newRefund.save();
      purchase.devuelto = true;
      await purchase.save();
      


      devolucionc.setDescription(`Has devuelto **${purchase.item}** y has recibido ${reembolso}€.`);
      return message.channel.send({ embeds: [devolucionc] });

    } catch (err) {
      console.error(err);
      devolucion.setDescription(`Ha ocurrido un error al procesar la devolución. Por favor, intenta de nuevo más tarde.`);
      return message.channel.send({ embeds: [devolucion] });

    }
  },
};
