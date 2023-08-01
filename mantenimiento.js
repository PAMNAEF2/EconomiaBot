const Discord = require('discord.js');

let maintenanceMode = false;

function toggleMaintenance() {
  maintenanceMode = !maintenanceMode;
}

function checkMaintenance(message) {
  if (maintenanceMode) {
    const embed = new Discord.MessageEmbed()
      .setTitle('Bot en mantenimiento')
      .setDescription('El bot se encuentra actualmente en mantenimiento. Por favor, vuelve a intentarlo más tarde.')
      .setColor('#ff0000');

      message.channel.send({ embeds: [embed] })
    return true;
  }
  
  return false;
}

module.exports = {
  maintenanceMode,
  toggleMaintenance,
  checkMaintenance
};