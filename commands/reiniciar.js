const Discord = require("discord.js");
const { Client, MessageEmbed } = require("discord.js");
const Sugerencia = require("../models/sugerencia");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'sugerencia-reiniciar',
  alias: ['sugerencia-reiniciar'],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }
    const rolAprobadorID = '722473686833037406'; // Reemplazar con el ID del rol de aprobador
    const tieneRolAprobador = message.member.roles.cache.has(rolAprobadorID);
    if (!tieneRolAprobador) {
      return message.channel.send('No tienes el rol necesario para aprobar sugerencias.');
    }

    const id = args[0];
    if (!id) {
      return message.channel.send("Debes proporcionar un ID de sugerencia válido.");
    }
    
    // Obtener el ID del mensaje desde el cual se ejecutó el comando
    const messageId = message.id;
    
    // Buscar la sugerencia en la base de datos
    try {
      const sugerencia = await Sugerencia.findById(id);
      
      // Verificar si la sugerencia existe
      if (!sugerencia) {
        return message.channel.send("No se encontró ninguna sugerencia con el ID proporcionado.");
      }
      
      // Reiniciar los valores de la sugerencia
      sugerencia.respuesta = null;
      sugerencia.aprobada = null;
      sugerencia.quienAprueba = null;
      sugerencia.messageId = messageId;
      
      // Guardar los cambios en la base de datos
      await sugerencia.save();
      
      // Enviar mensaje de éxito
      message.channel.send(`Se reinició la sugerencia con el ID: ${id}`);
    } catch (error) {
      console.error(error);
      message.channel.send("Ocurrió un error al reiniciar la sugerencia.");
    }
  },
};
