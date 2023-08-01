const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'alquilar',
	alias: ["alquilar"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.author
  const  Tienda = require ("../models/tienda.js")
  const  Inv = require ("../models/inventario.js")
  const  Objeto = require ("../models/objeto.js")
  const  Alquiler = require ("../models/alquiler.js")
  let bal = await Alquiler.findOne({user_id: autor.id})
  const iniciativa = require("../funciones/iniciativas.js") 
if(await iniciativa.verificariniciativaprivada(client.user.id, message)) return;  
    const erroralquilar = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RED")
      .setTitle(":no_entry_sign: `Error` `|`  📜 Alquilar")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    const alquilarbien = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setTitle("📜 Alquilar")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if(!args[0]){
      erroralquilar.setDescription("Debe definir el objeto que quiere alquilar.\n `s/alquilar [nombre item]`. \n\n Si quiere borrar un alquilar que ya tiene ponga `s/alquilar borrar`. \n\n Si quiere ver la lista de los precios ponga `s/alquilar lista`")
       return message.channel.send({embeds: [erroralquilar]})
    }
    if(args[0] == "lista"){
      alquilarbien.setDescription(`Casas pequeñas (Zona A): 128€/dia
\nCasas medianas (Zona A): 213€/dia
\nCasas grandes (Zona A): 420€/dia
\nCasas pequeñas (Zona B): 35€/dia
\nCasas pequeñas (Zona C): 44€/dia
\nCasas pequeñas (Zona D): 146€/dia
\nCasas medianas (Zona D): 270€/dia
\nCasas grandes (Zona D): 485€/dia
\nCasas medianas (Zona F): 313/dia
\nCasas grandes (Zona F): 495/dia
\n`) 
      return message.channel.send({embeds: [alquilarbien]})
    }
      let bal1 = await Tienda.findOne({objeto: args.join(" ")}).exec()
   if(!bal){
     if(args[0] == "borrar"){
       erroralquilar.setDescription("No puedes borrar ningun prestamo si no tienes ninguno.\n `s/alquilar [nombre item]`. \n\n Si quiere borrar un alquilar que ya tiene ponga `s/alquilar borrar`. \n\n Si quiere ver la lista de los precios ponga `s/alquilar lista`")
       return message.channel.send({embeds: [erroralquilar]})
     }
     let mirar = await Objeto.findOne({objeto: args.join(" ")})
     if(!mirar){
       erroralquilar.setDescription(`El objeto ${args.join(" ")} no existe.`)
       return message.channel.send({embeds: [erroralquilar]})
     }
    if(mirar.data.tipo == "propiedad_mediana" || mirar.data.tipo == "propiedad_grande" || mirar.data.tipo == "propiedad_pequeña"){
    let pagoalquiler = 0
    if(mirar.data.tipo == "propiedad_pequeña" && mirar.data.ubicacion == "zona A"){
      pagoalquiler = 128
    }else if(mirar.data.tipo == "propiedad_mediana" && mirar.data.ubicacion == "zona A"){
      pagoalquiler = 213
    }else if(mirar.data.tipo == "propiedad_grande" && mirar.data.ubicacion == "zona A"){
      pagoalquiler = 420
    }else if(mirar.data.tipo == "propiedad_pequeña" && mirar.data.ubicacion == "zona B"){
      pagoalquiler = 35
    }else if(mirar.data.tipo == "propiedad_pequeña" && mirar.data.ubicacion == "zona C"){
      pagoalquiler = 44 
    }else if(mirar.data.tipo == "propiedad_pequeña" && mirar.data.ubicacion == "zona D"){
      pagoalquiler = 146 
    }else if(mirar.data.tipo == "propiedad_mediana" && mirar.data.ubicacion == "zona D"){
      pagoalquiler = 270 
    }else if(mirar.data.tipo == "propiedad_grande" && mirar.data.ubicacion == "zona D"){
      pagoalquiler = 485 
    }else if(mirar.data.tipo == "propiedad_grande" && mirar.data.ubicacion == "zona F"){
      pagoalquiler = 495 
    }else if(mirar.data.tipo == "propiedad_mediana" && mirar.data.ubicacion == "zona F"){
      pagoalquiler = 313
    }else{
      erroralquilar.setDescription(":no_entry_sign: `Error` `|` Vaya parece que ha sucedido algo inesperado.")
       return message.channel.send({embeds: [erroralquilar]})
    }
  if(!bal1){
    erroralquilar.setDescription(`**${args.join(" ")}** no esta en la tienda.`)
    return message.channel.send({embeds: [erroralquilar]})
  }
  if(bal1.stock != null && bal1.stock <= 0){
    erroralquilar.setDescription(`En la tienda no hay suficientes objetos de  **${args.join(" ")}**.`)
       return message.channel.send({embeds: [erroralquilar]})
  }
    const nuevo_inv = new Alquiler({ 
          user_id: autor.id,
          data: {
            objetoalquiler: args.join(" "),
            pago: pagoalquiler
          }
        })
    
        nuevo_inv.save((err, document) => { 
        if (err) console.log(err);
          console.log(document)
        })
let usuario = await Inv.findOne({userid: autor.id}).exec()
      if(!usuario){
        const nuevo_inv = new Inv({ 
          userid: autor.id,
          items: args.join(" ")
        })
    
        nuevo_inv.save((err, document) => { 
        if (err) console.log(err);
          console.log(document)
        })
      }else{
        let copia = usuario.items.slice();
          copia.push(args.join(" "))
          const incres = await Inv.updateOne({userid: autor.id}, {
            $set: {
              items: copia
            }
          }).exec()
      }
     if(bal1.stock != null){
      const increstock = await Tienda.findOneAndUpdate({objeto: args.join(" ")}, {$inc: {stock: -1}}).exec()
      increstock.save()
  }
     alquilarbien.setDescription(`Ha alquilado el objeto ${args.join(" ")} por ${pagoalquiler} al dia`)
     const logs = new Discord.MessageEmbed()
     .setAuthor(message.member.displayName, message.author.displayAvatarURL())
     .setTitle("📜 Alquilar")
     .setDescription(`**El usuario ${message.author} a alquilado** ${args.join(" ")} por ${pagoalquiler} al dia`)
     .setColor("RANDOM")
     .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
     .setTimestamp()
     client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})
     return message.channel.send({embeds: [alquilarbien]})
  }else{
      erroralquilar.setDescription(`El objeto ${args.join(" ")} no es una propiedad.`)
       return message.channel.send({embeds: [erroralquilar]}) 
  }
   }else{
    if(args[0] == "borrar"){ 
      async function borrar(){
        let bals = await Inv.findOne({userid: message.author.id})
        var index = bals.items.indexOf(bal.data.objetoalquiler)
        bals.items.splice(index, 1)
        console.log(index)
        console.log(bal.data.objetoalquiler) 
        bals.save((err, document) => { 
        if (err) console.log(err);
          console.log(document)
        }) 
        let bal2 = await Tienda.findOne({objeto: bal.data.objetoalquiler}).exec()
        if(bal2.stock != null){
            const increstock1 = await Tienda.findOneAndUpdate({objeto: bal.data.objetoalquiler}, {$inc: {stock: 1}}).exec()
            increstock1.save()
        }
        const del = await Alquiler.findOneAndDelete({user_id: autor.id})
      }
      alquilarbien.setDescription(`¿${autor} Esta seguro de que quiere borrar el alquiler del objeto ${bal.data.objetoalquiler} por ${bal.data.pago} al dia? (Reaccione en ⏹ si quiere borrarlo / Reaccione en ▶ si no quiere borrarlo) Tiene 3 minutos para responder.`)
    message.channel.send({embeds:[alquilarbien]}).then(msg => { 
      msg.react('⏹');
      msg.react('▶');
      const filter = (reaction, user) => {
        return ['⏹', '▶'].includes(reaction.emoji.name) && reaction.users.cache.get(autor.id);
      };

    msg.awaitReactions({ filter, max: 1, time: 180000, errors: ['time'] })
      .then(collected => {
        const reaction = collected.first();
        if (reaction.emoji.name === '⏹') {
          msg.delete() 
          alquilarbien.setDescription(`Ha borrado con exito el alquiler del objeto ${bal.data.objetoalquiler} por ${bal.data.pago} al dia.`)
          borrar()
          return message.channel.send({embeds:[alquilarbien]})
        } else {
            message.delete()
            alquilarbien.setDescription(`❌ Borrar Alquiler Cancelado`)
            return message.channel.send({embeds:[vender]})
        }
      })
      .catch(collected => {
        msg.delete()
        erroralquilar.setDescription(`❌ Borrar Alquiler Cancelado`)
        return message.channel.send({embeds:[erroralquilar]})
      });
    })
    }else{
     erroralquilar.setDescription("No se puede alquilar mas de una propiedad.")
     return message.channel.send({embeds: [erroralquilar]}) 
    }
   }
	}
};