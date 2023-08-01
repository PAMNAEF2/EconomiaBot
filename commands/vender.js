const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { prefix} = require('../config.json');
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'vender',
	alias: ["vender"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  if(message.author.bot) return;
  const autor = message.mentions.users.first()
  const  Objeto = require ("../models/objeto.js")
  const Inv = require ("../models/inventario.js")
  const  Banco = require ("../models/banco.js")
  let bal = await Inv.findOne({userid: message.author.id})
  const vender = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  📈 Vender")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  if(!args){
    vender.setDescription("`s/vender <user mencion> <cantidad> <precio> [nombre item]`")
    vender.setColor("RED")
  	return message.channel.send({embeds:[vendernder]})
  }
  if(!autor){
    vender.setDescription("Usted no mencionó a la persona a la que va ha vender.\n`s/vender <user mencion> <cantidad> <precio> [nombre item]`")
    vender.setColor("RED")
  return message.channel.send({embeds:[vender]})
}
if(autor.bot){
  vender.setDescription("No le puede vender un objeto al propio bot, intetelo con un usuario.")
  vender.setColor("RED")
return message.channel.send({embeds:[vender]})
}
  let bal1 = await Banco.findOne({user_id: autor.id})
  if(!args[1]){
      vender.setDescription("Usted no ha puesto la cantidad de objetos que va ha vender.\n`s/vender <user mencion> <cantidad> <precio> [nombre item]`")
      vender.setColor("RED")
  	return message.channel.send({embeds:[vender]})
  }
  if(!args[2]){
      vender.setDescription("Usted no ha puesto el precio al que quiere vender el objeto.\n`s/vender <user mencion> <cantidad> <precio> [nombre item]`")
      vender.setColor("RED") 
  	return message.channel.send({embeds:[vender]})
  }
  if(!bal || !bal.items.includes(args.slice(3).join(" "))){
      vender.setDescription(`No tiene en su inventario ningun objeto que se llame ${args.slice(3).join(" ")}.`)
      vender.setColor("RED")
  	return message.channel.send({embeds:[vender]})
  }
  const invss = bal.items
  if(args[1] > invss.filter(x => x == args.slice(3).join(" ")).length){
      vender.setDescription("Usted no cuenta con la cantidad necesaria en su inventario.\n`s/vender <user mencion> <cantidad> <precio> [nombre item]`")
      vender.setColor("RED")
  	return message.channel.send({embeds:[vender]})
  }
  if(args[1] <=0){
      vender.setDescription("El numero de objetos que quiere vender no puede ser inferior ni mayor a 1")
      vender.setColor("RED")
  	return message.channel.send({embeds:[vender]})
  }
  if(args[2] < 0){
        vender.setDescription(`No se puede vender un objeto con un precio inferior a cero.`)
        vender.setColor("RED")
      return message.channel.send({embeds:[vender]})
    }   
  const  Alquiler = require ("../models/alquiler.js")
  let bal5 = await Alquiler.findOne({user_id: message.author.id}) 
  if(!bal5){ 
  }else{
    if(args.slice(3).join(" ") == bal5.data.objetoalquiler){ 
    vender.setDescription(`No se puede vender un objeto que tienes en alquiler.`)
        vender.setColor("RED")
      return message.channel.send({embeds:[vender]})
  }
  }
      async function operacion(){
        const incre1 = await Banco.findOneAndUpdate({user_id: message.author.id}, {$inc: {efectivo: `${args[2]}`}})
        incre1.save()
        const decre1 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${args[2]}`}})
        decre1.save()
        let bals = await Inv.findOne({userid: message.author.id})
        var index = bals.items.indexOf(args.slice(3).join(" "))
        bals.items.splice(index, args[1])
        bals.save()
        try{
          let usuario = await Inv.findOne({userid: autor.id}).exec()
            if(!usuario){
              const nuevo_inv = new Inv({ 
                userid: autor.id,
                items: args.slice(3).join(" ")
              })
          
              nuevo_inv.save((err, document) => { 
              if (err) console.log(err);
                console.log(document)
              })
              if(args[1]>1){
                let copias = usuario.items.slice();
                for(i=0;i<args[1]-1;i++){
                  copias.push(args.slice(3).join(" "))
                } 
                const incressos = await Inv.updateOne({userid: autor.id}, {
                  $set: {
                    items: copias
                  }
                }).exec()
              }
            }else{
              let copia = usuario.items.slice();
              for(i=0;i<args[1];i++){
                copia.push(args.slice(3).join(" "))
              } 
                const incres = await Inv.updateOne({userid: autor.id}, {
                  $set: {
                    items: copia
                  }
                }).exec()
            }
        }catch(e){
          console.error(e)              
              vender.setColor("RED")
              vender.setTitle(":no_entry_sign: `Error`")
              vender.setDescription(":no_entry_sign: `Error` `|` Vaya parece que ha sucedido algo inesperado.")              
          return message.channel.send({embeds:[vender]});
        }
      }
    vender.setTitle("📈 Vender")
    vender.setDescription(`¿ ${autor} Desea comprar el objeto ${args[1]}x ${args.slice(3).join(" ")} por ${args[2]}€? (Reaccione en ⏹ si quiere comprarlo / Reaccione en ▶ si no quiere comprarlo) Tiene 3 minutos para responder.`)
    vender.setColor("RANDOM")
    message.channel.send({embeds:[vender]}).then(msg => {
      msg.react('⏹');
      msg.react('▶');
      const filter = (reaction, user) => {
        return ['⏹', '▶'].includes(reaction.emoji.name) && reaction.users.cache.get(autor.id);
      };

    msg.awaitReactions({ filter, max: 1, time: 180000, errors: ['time'] })
      .then(collected => {
        const reaction = collected.first();

        if (reaction.emoji.name === '⏹') {
          if(args[2] > bal1.efectivo){
            msg.delete()
            vender.setDescription(`❌ Venta Cancelada. El usuario no tiene el suficiente dinero en efectivo.`)
            vender.setColor("RED")
            return message.channel.send({embeds:[vender]})
          }
          operacion()
          msg.delete()
          vender.setTitle("📈 Vender")
          vender.setDescription(`Ha vendido el objeto ${args[1]}x ${args.slice(3).join(" ")} al usuario ${autor} por ${args[2]}€.`)
          vender.setColor("RANDOM")
          const logs = new Discord.MessageEmbed()
          .setAuthor(message.member.displayName, message.author.displayAvatarURL())
          .setTitle("📈 Vender")
          .setDescription(`**El usuario ${message.author} le a dado al usuario ${autor}** ${args[1]}x ${args.slice(3).join(" ")}`)
          .setColor("RANDOM")
          .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
          .setTimestamp()
          client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})
          return message.channel.send({embeds:[vender]})
        } else {
            message.delete()
            vender.setDescription(`❌ Venta Cancelada`)
            vender.setColor("RED")
            return message.channel.send({embeds:[vender]})
        }
      })
      .catch(collected => {
        msg.delete()
        vender.setDescription(`❌ Venta Cancelada`)
        vender.setColor("RED")
        message.channel.send({embeds:[vender]})
      });
    }
    );
  }
};