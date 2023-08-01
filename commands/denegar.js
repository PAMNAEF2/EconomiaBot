const Discord = require("discord.js");
const Sugerencia = require("../models/sugerencia");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'denegar',
  alias: ['denegar'],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    // Verificar si el usuario tiene el rol necesario para denegar sugerencias
    const rolAprobadorID = '722473686833037406'; // Reemplazar con el ID del rol de aprobador
    const tieneRolAprobador = message.member.roles.cache.has(rolAprobadorID);
    if (!tieneRolAprobador) {
      return message.channel.send('No tienes el rol necesario para denegar sugerencias.');
    }

    // Verificar si se proporcionó un ID de sugerencia
    if (args.length === 0) {
      return message.channel.send('Debes proporcionar el ID de la sugerencia que deseas denegar.');
    }
    if (!args[1]) {
      return message.channel.send('Debes proporcionar la razón de la sugerencia por la que deseas denegar.');
    }

    const sugerenciaID = args[0];

    try {
      // Buscar la sugerencia en la base de datos por su ID
      const sugerencia = await Sugerencia.findById(sugerenciaID);

      if (!sugerencia) {
        return message.channel.send('No se encontró ninguna sugerencia con ese ID.');
      }

      // Verificar si la sugerencia ya ha sido aprobada o denegada previamente
      if (sugerencia.aprobada !== null) {
        return message.channel.send('La sugerencia ya ha sido aprobada o denegada previamente.');
      }

      sugerencia.aprobada = false;
      sugerencia.quienAprueba = message.author.id;
      sugerencia.respuesta = args.slice(1).join(' '); // Asigna el contenido del mensaje después del comando como respuesta
      sugerencia.embedAntiguo = message.embeds[0];
      await sugerencia.save();

      // Obtener la foto y el nombre/apodo del usuario que deniega la sugerencia
      const usuarioDeniega = message.member;
      const fotoUsuarioDeniega = usuarioDeniega.user.displayAvatarURL({ format: 'png', dynamic: true });
      const nombreUsuarioDeniega = usuarioDeniega.user.username;
      const apodoUsuarioDeniega = usuarioDeniega.nickname || nombreUsuarioDeniega;

      const canalSugerencias = client.channels.cache.get('750455007521800192'); // Reemplaza 'ID_DEL_CANAL_DE_SUGERENCIAS' con el ID correcto del canal
      const messageIdAntiguo = sugerencia.messageId;

      if (messageIdAntiguo) {
        canalSugerencias.messages.fetch(messageIdAntiguo)
          .then((mensajeAntiguo) => {
            mensajeAntiguo.delete();
            console.log('Mensaje antiguo eliminado correctamente.');
          })
          .catch((error) => {
            console.error('Error al borrar el mensaje antiguo:', error);
          });
      } else {
        console.log('No se proporcionó un ID de mensaje antiguo.');
      }

      message.channel.messages.fetch(messageIdAntiguo)
        .then((msg) => {
          const reactionsSi = msg.reactions ? msg.reactions.cache.get('<:verificado:867453410924167178>') : null;
          const reactionsNo = msg.reactions ? msg.reactions.cache.get('<:denegado:1103653431807320126>') : null;

          const embedDenegada = new Discord.MessageEmbed()
            .setColor('#ff0000')
            .setTitle(`Sugerencia Denegada [${sugerenciaID}]`)
            .setDescription("**Sugerencia:**\n" + sugerencia.contenido)
            .setThumbnail(sugerencia.fotoUsuario)
            .addFields(
              { name: 'Denegada por', value: apodoUsuarioDeniega, inline: false }
            );

          if (sugerencia.respuesta) {
            embedDenegada.addFields({ name: 'Razón de denegación:', value: sugerencia.respuesta, inline: false });
          }

          if (reactionsSi) {
            embedDenegada.addFields({ name: 'Reacciones <:verificado:867453410924167178>:', value: reactionsSi.count, inline: false });
          }

          if (reactionsNo) {
            embedDenegada.addFields({ name: 'Reacciones <:denegado:1103653431807320126>:', value: reactionsNo.count, inline: false });
          }

          const canalSugerenciasDenegadas = client.channels.cache.get('750460107963236473'); // Reemplaza 'ID_DEL_CANAL_DE_SUGERENCIAS_DENEGADAS' con el ID correcto del canal

          canalSugerenciasDenegadas.send({ embeds: [embedDenegada] });
          message.delete();
        });

    } catch (error) {
      console.error('Error al denegar la sugerencia:', error);
    }
  },
};
