const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'heredero',
	alias: ["heredero"], 
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.author
  const autores = [...message.mentions.members.values()]; 
  const  Banco = require ("../models/banco.js") 
  const errorheredero = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`📜 Heredero`)
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  const hipotecapregunta = new Discord.MessageEmbed() 
            .setAuthor(message.member.displayName, autor.displayAvatarURL())
            .setTitle("📜 Heredero")
            .setColor("RANDOM") 
            .setFooter("Solicitado por: "+ message.member.displayName, autor.displayAvatarURL())
            .setTimestamp()
  let bal = await Banco.findOne({user_id: autor.id})
  if(args[0] == "lista"){
    hipotecapregunta.setDescription(!bal.heredero?`No tiene ningun heredero`:`Su heredero es <@${bal.heredero}>`) 
    return message.channel.send({embeds: [hipotecapregunta]})  
  } 
  if(!autores[0]){
    errorheredero.setDescription("Debe mencionar al usuario que sera su heredero.\n `s/heredero <user mencion> <abogado mencion> [Cantidad A Pagar Al Abogado]` \n\n Si desea ver su heredero ponga `s/heredero lista`")
    return message.channel.send({embeds: [errorheredero]})
  }
  if(autores[0].id == autor.id){
    errorheredero.setDescription("No puedes ser tu propio heredero.") 
    return message.channel.send({embeds: [errorheredero]})
  }
  if(!autores[1]){
    errorheredero.setDescription("Debe mencionar al abogado que quieres que acepte el testamento.\n `s/heredero <user mencion> <abogado mencion> [Cantidad A Pagar Al Abogado]` \n\n Si desea ver su heredero ponga `s/heredero lista`")
    return message.channel.send({embeds: [errorheredero]})
  }
  if(!autores[1].roles.cache.find(rol => rol.id === '708810667674828827')){
    errorheredero.setDescription("El usuario que ha mencionado como abogado no es un abogado.\n `s/heredero <user mencion> <abogado mencion> [Cantidad A Pagar Al Abogado]` \n\n Si desea ver su heredero ponga `s/heredero lista`")
    return message.channel.send({embeds: [errorheredero]})
  }
  if(!args[2]){
    errorheredero.setDescription("Debe definir la cantidad a pargar al abogado.\n `s/heredero <user mencion> <abogado mencion> [Cantidad A Pagar Al Abogado]` \n\n Si desea ver su heredero ponga `s/heredero lista`")
    return message.channel.send({embeds: [errorheredero]})
  }
  if(isNaN(args[2])){
    errorheredero.setDescription("La cantidad de dinero a pagar al abogado debe ser un numero.\n `s/heredero <user mencion> <abogado mencion> [Cantidad A Pagar Al Abogado]` \n\n Si desea ver su heredero ponga `s/heredero lista`")
    return message.channel.send({embeds: [errorheredero]})
  }
  if(args[2] <= 0){
    errorheredero.setDescription("La cantidad de dinero a pagar al abogado no puede ser 0 o inferior a 0.")
    return message.channel.send({embeds: [errorheredero]})
  }
  if(args[2] > bal.efectivo){
    errorheredero.setDescription("Usted no cuenta con la cantidad necesaria en efectivo.")
    return message.channel.send({embeds: [errorheredero]})
  }
  async function cobrar(){
    const incre1 = await Banco.findOneAndUpdate({user_id: autores[1].id}, {$inc: {efectivo: `${Math.round(args[2])}`}}).exec()
      incre1.save()
      const decre1 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${Math.round(args[2])}`}}).exec()
      decre1.save()  
  }
            hipotecapregunta.setDescription(`¿ ${autores[0]} Desea ser el heredero de ${autor}? (Reaccione en ⏹ si quiere / Reaccione en ▶ si no quiere) Tiene 3 minutos para responder.`)
        message.channel.send({embeds:[hipotecapregunta]}).then(msg => {  
            msg.react('⏹');
            msg.react('▶');
            const filter = (reaction, user) => {
              return ['⏹',  '▶'].includes(reaction.emoji.name) && reaction.users.cache.get(autores[0].id);
            };
          msg.awaitReactions({ filter, max: 1, time: 180000, errors: ['time'] })
            .then(collected => {
              const reaction = collected.first();  
              if (reaction.emoji.name === '⏹') {
                hipotecapregunta.setDescription(`${autor} Ahora tiene que esperar a que ${autores[1]} acepte el testamento por el cual recibira ${Math.round(args[2])}€ (Reaccione en ⏹ Aceptar / Reaccione en ▶ Rechazar) Tiene 3 minutos para responder.`) 
  message.channel.send({embeds:[hipotecapregunta]}).then(msg => {
            msg.react('⏹');
            msg.react('▶');
            const filter = (reaction, user) => {
              return ['⏹', '▶'].includes(reaction.emoji.name) && reaction.users.cache.get(autores[1].id);    
            };
          msg.awaitReactions({ filter, max: 1, time: 180000, errors: ['time'] })
            .then(collected => {
              const reaction = collected.first(); 
              if (reaction.emoji.name === '⏹') {
              cobrar() 
              //if(!bal.heredero){
                require('mongoose').model('Bancos').schema.add({heredero: String});
                Banco.updateOne(
                 {user_id: autor.id}, 
                 {heredero: autores[0].id},
                 {multi:true}, 
                 function(err, numberAffected){  
                }); 
              /*}else{
                const pro = await Banco.findOneAndUpdate({user_id: autor.id}, {dinero: multa[1]})
                pro.save()
              }*/ 
        
                hipotecapregunta.setDescription(`El Testamento fue realizado con exito. Ahora ${autores[0]} es heredero de ${autor}.\n *Firmado por ${autores[1]}*`)
                return message.channel.send({embeds:[hipotecapregunta]})    
              } else {
                  errorheredero.setDescription(`❌ Testamento Cancelado. El abogado denego el testamento.`)
                  return message.channel.send({embeds:[errorheredero]})
              } 
            })
            .catch(collected => {
              errorheredero.setDescription(`❌ Testamento Cancelado. El tiempo paso.`)
              message.channel.send({embeds:[errorheredero]})
            });
        })     
              } else {
                  errorheredero.setDescription(`❌ Testamento Cancelado. El heredero denego el testamento.`)
                  return message.channel.send({embeds:[errorheredero]})
              }
            })
            .catch(collected => {
              errorheredero.setDescription(`❌ Testamento Cancelado. El tiempo paso.`)
              console.log(collected) 
              return message.channel.send({embeds:[errorheredero]})
            });
        })
  
	}
};