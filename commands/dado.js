const { MessageEmbed } = require("discord.js");
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'dado',
  description: 'Lanza un dado y devuelve un número aleatorio del 1 al 6',
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    const numero = Math.floor(Math.random() * 6) + 1;
    const embed = new MessageEmbed()
      .setTitle('Resultado del dado')
      .setDescription(`El número obtenido es: ${numero}`)
      .setColor('#FF0000') 
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL());
    message.channel.send({ embeds: [embed] });
  }
};
