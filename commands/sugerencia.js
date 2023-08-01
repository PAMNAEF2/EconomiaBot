const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const Sugerencia = require("../models/sugerencia");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'sugerencia',
  alias: ['sugerencia'],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const sugerencia = new Sugerencia({
      autor: message.author.id,
      contenido: args.join(' '),
      respuesta: null,
      aprobada: null,
      quienAprueba: null,
      messageId: null // Agrega el campo messageId con valor null
    });

    sugerencia.save().then((sugerenciaGuardada) => {
      const usuario = message.author;
      const fotoUsuario = usuario.displayAvatarURL({ format: 'png', dynamic: true });
      const embed = new MessageEmbed()
        .setColor('#0099ff')
        .setTitle(`Sugerencia [${sugerenciaGuardada._id}]`)
        .setDescription(sugerenciaGuardada.contenido)
        .setFooter({ text: 'Quien envio la sugerencia: ' + `${message.member.displayName}`, iconURL: fotoUsuario });
      const canalSugerencias = client.channels.cache.get('750455007521800192');
      canalSugerencias.send({ embeds: [embed] }).then((msg) => {
        sugerenciaGuardada.fotoUsuario = fotoUsuario
        sugerenciaGuardada.messageId = msg.id; // Guarda el ID del mensaje en el campo messageId
        sugerenciaGuardada.save(); // Guarda la sugerencia actualizada con el messageId
        msg.react('<:verificado:867453410924167178>');
        msg.react('<:denegado:1103653431807320126>');
        message.delete();
      });
      message.channel.send(`¡Gracias por tu sugerencia, <@${message.author.id}>! Se ha enviado correctamente.`)
      .then((sugerenciaMsg) => {
        setTimeout(() => {
          sugerenciaMsg.delete(); // Borra el mensaje de agradecimiento después de 5 segundos
        }, 5000);
      })
      .catch((error) => {
        console.error('Error al enviar el mensaje de agradecimiento:', error);
      });
}).catch((error) => {
      console.error('Error al guardar la sugerencia:', error);
      message.channel.send('Ocurrió un error al guardar tu sugerencia. Por favor, intenta nuevamente más tarde.');
    });
  },
};
