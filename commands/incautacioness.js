const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const { prefix } = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');
const MultasUser = require("../models/incautacion.js");

module.exports = {
  name: 'incautaciones',
  alias: ["incautaciones"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }
    if (message.author.bot) return;
    const autor = message.mentions.users.first() || message.author;
    let page = args[0] ? parseInt(args[0]) : 1; // Obtener el número de página desde los argumentos (por defecto es 1)
    const incautacionesPerPage = 3; // Número de incautaciones por página

    try {
      const incautaciones = await MultasUser.find({ userID: autor.id });

      if (incautaciones.length === 0) {
        return message.channel.send("No hay incautaciones registradas en la base de datos.");
      }

      const totalPages = Math.ceil(incautaciones.length / incautacionesPerPage); // Calcular el número total de páginas
      if (isNaN(page) || page < 1 || page > totalPages) {
        page = 1;
      }

      const startIndex = (page - 1) * incautacionesPerPage;
      const endIndex = startIndex + incautacionesPerPage;
      const incautacionesPagina = incautaciones.slice(startIndex, endIndex);

      const embed = new MessageEmbed()
        .setColor("#00FF00") 
        .setTitle("Lista de Incautaciones")
        .setDescription(`A continuación se muestra la lista de incautaciones registradas:`);

      incautacionesPagina.forEach((incautacion, index) => {
        embed.addField(`Incautación: ${incautacion._id}`, `Matrícula: ${incautacion.matricula}\nTotal a pagar: ${incautacion.totalAPagar}\nRazón: ${incautacion.razon}\nPagado: ${incautacion.pagado ? 'Sí' : 'No'}\nFecha: ${incautacion.timestamp}`);
      });

      embed.setTimestamp();
      embed.setFooter(`Página ${page}/${totalPages}` + "\n\Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())

      message.channel.send({ embeds: [embed] });
    } catch (error) {
      console.error("Error al obtener las incautaciones:", error);
      message.channel.send("Ha ocurrido un error al obtener las incautaciones desde la base de datos.");
    }
  }
};
