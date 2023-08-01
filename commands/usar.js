const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'usar',
	alias: ["usar"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  if(message.author.bot) return;
  const autor = message.author
  const Inv = require ("../models/inventario.js")
  const  Objeto = require ("../models/objeto.js")
  let bals = await Inv.findOne({userid: autor.id})
  let bal = await Objeto.findOne({objeto: args.join(" ")})
  const usar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  💳 Usar")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  if(!args){
      usar.setDescription("Debe poner el nombre del objeto que quiere usar. \n `s/usar [nombre item]`")
  	return message.channel.send({embeds: [usar]})
  }
  if(!bals){
      usar.setDescription(`No tiene en su inventario ningun objeto que se llame ${args.join(" ") == ""?"no definido":args.join(" ")}.`)
  	return message.channel.send({embeds: [usar]})
  }
  if(!bals.items.includes(args.join(" "))){
      usar.setDescription(`No tiene en su inventario ningun objeto que se llame ${args.join(" ") == ""?"no definido":args.join(" ")}.`)
  	return message.channel.send({embeds: [usar]})
  }
  if(bal.data.usable == false){
      usar.setDescription(`No puede usar el objeto ${args.join(" ")}, ya que este ha sido clasificado como no usable.`)
  	return message.channel.send({embeds: [usar]})
  }
  if(bal.data.roles_dar != 0){ 
    usar.setDescription(`Vaya parece que ha sucedido algo inesperado.`)
    message.member.roles.add(`${bal.data.roles_dar}`).catch(e => {
      message.channel.send({embeds: [usar]})
    })
  }
  if(bal.data.roles_quitar != 0){
    usar.setDescription(`Vaya parece que ha sucedido algo inesperado.`)
    message.member.roles.remove(`${bal.data.roles_quitar}`).catch(e => {
      message.channel.send({embeds: [usar]})
    })
  }
  /////////////////Borrar Elemento De Array/////////////////
  var index = bals.items.indexOf(args.join(" "))
  bals.items.splice(index, 1)
  bals.save()  
      usar.setTitle("💳 Usar")
      usar.setDescription(`✅`)
      usar.setColor("RANDOM")
    return message.channel.send({embeds: [usar]})
	}
};