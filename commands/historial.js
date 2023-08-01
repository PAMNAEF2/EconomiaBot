const Purchase = require("../models/historial.js");
const Discord = require("discord.js");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'historial',
  description: 'Muestra el historial de compras del usuario',
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const historial = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("💳 Historial")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();

    const historialerror = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  💳 Historial")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();

    try {
      const PAGE_SIZE = 5; 
      const purchases = await Purchase.find({ user_id: message.author.id });

      if (purchases.length === 0) {
        historialerror.setDescription(`No tienes ningún historial de compras.`);
        return message.channel.send({ embeds: [historialerror] });
      }

      const totalPages = Math.ceil(purchases.length / PAGE_SIZE);

      let page = 1;
      if (args[0] && !isNaN(args[0])) {
        page = parseInt(args[0]);
        if (page < 1 || page > totalPages) {
          historialerror.setDescription(`Página inválida.`);
          return message.channel.send({ embeds: [historialerror] });
        }
      }

      const startIndex = (page - 1) * PAGE_SIZE;
      const endIndex = startIndex + PAGE_SIZE;

      const purchasesPerPage = purchases.slice(startIndex, endIndex);

      let messageContent = `Historial de compras de <@${message.author.id}> (Página ${page}/${totalPages}):\n\n`;

      purchasesPerPage.forEach((purchase) => {
        const precio = purchase.price;
        const fecha = new Date(purchase.date).toLocaleString();
        const devueltoText = purchase.devuelto ? 'Sí' : 'No';
        messageContent += `**${purchase.item}**: ${precio}€ - ${fecha} - ¿Está devuelto?: ${devueltoText}\n El ID de la compra es: ${purchase.id}\n\n `;
      });
      
    historial.setDescription(messageContent);
    message.channel.send({ embeds: [historial] });
        } catch (err) {
      console.error(err);
      historialerror.setDescription(`Ocurrió un error al obtener tu historial de compras.`);
      message.channel.send({ embeds: [historialerror] });
    }
  },
};
