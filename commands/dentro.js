const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { prefix } = require('../config.json');

module.exports = {
  name: 'dentro',
  alias: ["dentro"],
  async execute(client, message, args) {
    if (message.channel.id === "791678678735519764") {
        message.member.roles.add("849303253538701322")
        message.channel.send(" <@" + message.member.id + "> " + "Acaba de entrar al servidor")
        message.delete();
      }  
  }
}