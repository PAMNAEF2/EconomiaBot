const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');

module.exports = {
  name: 'fuera',
  alias: ["fuera"],
  async execute(client, message, args) {

    if (message.channel.id === "791678678735519764") {
        if (message.member.roles.cache.find(rol => rol.id === "849303253538701322")) {
          message.member.roles.remove("849303253538701322")
          message.channel.send(" <@" + message.member.id + "> " + "Acaba de salirse del servidor")
          message.delete();
        }
        else {
          message.channel.send(" <@" + message.member.id + "> " + "No puedes salirte del servidor si no has estado dentro.")
          message.delete();
        }
      }
    }
}