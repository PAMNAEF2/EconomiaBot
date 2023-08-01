const Discord = require("discord.js");
const Sugerencia = require("../models/sugerencia");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'aprobar',
  alias: ['aprobar'],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    // Verificar si el usuario tiene el rol necesario para aprobar sugerencias
    const rolAprobadorID = '722473686833037406'; // Reemplazar con el ID del rol de aprobador
    const tieneRolAprobador = message.member.roles.cache.has(rolAprobadorID);
    if (!tieneRolAprobador) {
      return message.channel.send('No tienes el rol necesario para aprobar sugerencias.');
    }

    // Verificar si se proporcionó un ID de sugerencia
    if (args.length === 0) {
        return message.channel.send('Debes proporcionar el ID de la sugerencia que deseas aprobar.');
      }
      if (!args[1]) {
        return message.channel.send('Debes proporcionar la razón de la sugerencia por la que deseas aprobar.');
      }
    
      const sugerenciaID = args[0];
      const sugerenciaID2 = Sugerencia.messageId;
    

    try {
      // Buscar la sugerencia en la base de datos por su ID
      const sugerencia = await Sugerencia.findById(sugerenciaID);

      if (!sugerencia) {
        return message.channel.send('No se encontró ninguna sugerencia con ese ID.');
      }

      // Verificar si la sugerencia ya ha sido aprobada
      if (sugerencia.aprobada !== null) {
        return message.channel.send('La sugerencia ya ha sido aprobada previamente.');
      }

      sugerencia.aprobada = true;
      sugerencia.quienAprueba = message.author.id;
      const reaccionSi = message.reactions.cache.get('<:verificado:867453410924167178>');
      const reaccionNo = message.reactions.cache.get('<:denegado:1103653431807320126>');
      
      // Obtener el recuento de reacciones
      const reaccionesSi = reaccionSi ? reaccionSi.users.cache.filter(user => !user.bot).size : 0;
      const reaccionesNo = reaccionNo ? reaccionNo.users.cache.filter(user => !user.bot).size : 0;
      
sugerencia.reaccionesSi = reaccionesSi;
sugerencia.reaccionesNo = reaccionesNo;
      sugerencia.respuesta = args.slice(1).join(' '); // Asigna el contenido del mensaje después del comando como respuesta
      sugerencia.embedAntiguo = message.embeds[0];
      await sugerencia.save();
      
      // Obtener la foto y el nombre/apodo del usuario que aprueba la sugerencia
      const usuarioAprueba = message.member;
      const fotoUsuarioAprueba = usuarioAprueba.user.displayAvatarURL({ format: 'png', dynamic: true });
      const nombreUsuarioAprueba = usuarioAprueba.user.username;
      const apodoUsuarioAprueba = usuarioAprueba.nickname || nombreUsuarioAprueba;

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

      message.channel.messages.fetch(sugerenciaID2)
      .then((msg) => {
        const reactionsSi = msg.reactions ? msg.reactions.cache.get('<:verificado:867453410924167178>') : null;
        const reactionsNo = msg.reactions ? msg.reactions.cache.get('<:denegado:1103653431807320126>') : null;
          
        const embedAprobada = new Discord.MessageEmbed()
        .setColor('#00ff00')
        .setTitle(`Sugerencia Aprobada [${sugerenciaID}]`)
        .setDescription("**Sugerencia:**\n\ " + sugerencia.contenido)
        .setThumbnail(sugerencia.fotoUsuario)
        .addFields(
          { name: 'Aprobada por', value: apodoUsuarioAprueba, inline: false }
        );
      
      if (sugerencia.respuesta) {
        embedAprobada.addFields({ name: 'Respuesta:', value: sugerencia.respuesta, inline: false });
      }
      
      if (reactionsSi) {
        embedAprobada.addFields({ name: 'Reacciones <:verificado:867453410924167178>:', value: reactionsSi.count, inline: false });
      }
      
      if (reactionsNo) {
        embedAprobada.addFields({ name: 'Reacciones <:denegado:1103653431807320126>:', value: reactionsNo.count, inline: false });
      }
      const canalSugerenciasAprobadas = client.channels.cache.get('750460107963236473');

      canalSugerenciasAprobadas.send({embeds: [embedAprobada]});
      message.delete(); 

        });
      
    } catch (error) {
      console.error('Error al aprobar la sugerencia:', error);
    }
  },
};