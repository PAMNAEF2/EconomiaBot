const Discord = require("discord.js")
const {Client, MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
    name: 'prestamo',
    alias: [],
    async execute(client, message, args) {
        if (checkMaintenance(message)) {
            return;
          }
      
    const sindineroiniciativa = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  Banco Nacional De SCS")
      .setDescription("El banco ha cerrado momentáneamente este servicio. ")    .setImage("https://cdn.discordapp.com/attachments/846820362398072853/911618535334232144/IMG_5207.png")
      .setColor("RED") 
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    return message.channel.send({embeds: [sindineroiniciativa]})
        const autor = message.author
        const her = message.mentions.users.first()
        const Banco = require ("../models/banco.js")
        const Deuda = require ("../models/deuda.js")
        const  Sueldo = require ("../models/sueldos.js")
      const iniciativa = require("../funciones/iniciativas.js") 
if(await iniciativa.verificariniciativaprivada(client.user.id, message)) return;
      
        var server = message.guild;
        let mis_deudas = await Deuda.find({user_id: autor.id})
        let bot = await Banco.findOne({user_id: client.user.id})
        let bal = await Banco.findOne({user_id: autor.id})
        let suel = await Sueldo.find({servidor_id: server.id})
        let mi_ids = message.member.roles.cache.map(rol => rol.id)
        let ids = suel.map(x => x.rol)  
        let contador = 0
        const hipotecaerror = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, autor.displayAvatarURL())
            .setTitle(":no_entry_sign: `Error` `|`  💸 Prestamo")
            .setColor("RED")
            .setFooter("Solicitado por: "+ message.member.displayName, autor.displayAvatarURL())
            .setTimestamp() 
        if(bot.efectivo <= 50000){
            hipotecaerror.setDescription("Vaya al parecer en la iniciativa privada no tiene el suficiente dinero para dar prestamos.")
            return message.channel.send({embeds:[hipotecaerror]})
        }
        for(i=0;i < ids.length && contador <= 2;i++){
            if(mi_ids.includes(ids[i])){
                contador++;
            }
        }  
        if(mis_deudas.length > 0 || (contador < 2) || bal.banco < 20000){
            hipotecaerror.setDescription("Usted no cumple con los requisitos minimos para pedir un prestado.\n\n Requisitos Minimos: \n -Poseer en su cuenta bancaria 20.000€ \n-Tener dos trabajos con sueldo \n-No tener deudas vigentes \n-Tener un heredero sin deudas vigentes \n-Tener un heredero que posee en su cuenta bancaria 10.000€")
            return message.channel.send({embeds: [hipotecaerror]})
        }
        if(!args[2]){
            hipotecaerror.setDescription("Usted no ha especificado en cuentas cuotas va ha pagar la deuda.\n `s/prestamo <user mencion> [cantidad de dinero] [Cantida De Plazos]`")
            return message.channel.send({embeds: [hipotecaerror]})
        }
        if(!args[1]) {
            hipotecaerror.setDescription("Usted no ha especificado la cantidad de dinero de la deuda.\n `s/prestamo <user mencion> [cantidad de dinero] [Cantida De Plazos]`")
            return message.channel.send({embeds: [hipotecaerror]})
        }
        if(!her) {
            hipotecaerror.setDescription("Usted no ha especificado al heredero de la deuda.\n `s/prestamo <user mencion> [cantidad de dinero] [Cantida De Plazos]`")
            return message.channel.send({embeds: [hipotecaerror]})
        }
      if(her.bot) {
            hipotecaerror.setDescription("El heredero no puede ser un bot.")
            return message.channel.send({embeds: [hipotecaerror]})
        }
      let deudas_her = await Deuda.find({user_id: her.id})
      if(deudas_her.length > 0){
        hipotecaerror.setDescription("El heredo no puede tener ninguna deuda.")
            return message.channel.send({embeds: [hipotecaerror]}) 
      }
      if(her.id == autor.id) {
            hipotecaerror.setDescription("No se puede poner de heredero así mismo.\n `s/prestamo <user mencion> [cantidad de dinero] [Cantida De Plazos]`")
            return message.channel.send({embeds: [hipotecaerror]}) 
        }
        if(isNaN(args[1])){
            hipotecaerror.setDescription("La cantidad de dinero de la deuda tiene que ser un numero.")
            return message.channel.send({embeds: [hipotecaerror]})
        }
      if(isNaN(args[2])){
            hipotecaerror.setDescription("La cuota de devolucion de la deuda tiene que ser un numero.")
            return message.channel.send({embeds: [hipotecaerror]})
        }
        if(args[1] > 150000 || args[1] < 5000){
            hipotecaerror.setDescription((args[1] > 150000)?`Lo maximo que se puede pedir son 150.000€`:`Lo minimo que se puede pedir son 5.000€`)
            return message.channel.send({embeds: [hipotecaerror]})
        }
        if(args[2] > 150 || args[2] < 10){
            hipotecaerror.setDescription((args[2] > 150)?`Lo maximo de plazos que se pueden son 150`:`Lo minimo de plazos que se pueden son 10`)
            return message.channel.send({embeds: [hipotecaerror]})
        }
    let bal1 = await Banco.findOne({user_id: her.id})
    let interes = 0
        async function calculo() {
            if(args[1] < 5000){
                interes += 0.03
            }else if(args[1] < 15000){
                interes += 0.04
            }else if(args[1] < 25000){
                interes += 0.05
            }else if(args[1] < 35000){
                interes += 0.07
            }else if(args[1] < 45000){
                interes += 0.10
            }else if(args[1] < 50000){
                interes += 0.08
            }else if(args[1] < 65000){
                interes += 0.07 
            }else if(args[1] < 75000){
                interes += 0.06
            }else if(args[1] < 100000){
                interes += 0.07
            }else if(args[1] < 115000){
                interes += 0.08
            }else if(args[1] < 130000){
                interes += 0.09
            }else if(args[1] < 150000){
                interes += 0.10
            }else{
                interes += 0.10
            }
            if(args[1] < 10){
               interes += 0.02
            }else if(args[1] < 20){
               interes += 0.03
            }else if(args[1] < 40){
               interes += 0.04
            }else if(args[1] < 60){
               interes += 0.05
            }else if(args[1] < 80){
               interes += 0.06
            }else if(args[1] < 100){
               interes += 0.07
            }else if(args[1] < 120){
               interes += 0.08
            }else if(args[1] < 140){
               interes += 0.09
            }else if(args[1] < 150){
               interes += 0.10 
            }else{
                interes += 0.10
            }  
        }
        async function dinero(){
          const descbanco = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {efectivo: `-${Math.round(Math.round(args[1]))}`}})
                descbanco.save()
                const incre5 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {banco: `${Math.round(args[1])}`}})
                incre5.save()
        }
        const hipotecapregunta = new Discord.MessageEmbed() 
            .setAuthor(message.member.displayName, autor.displayAvatarURL())
            .setTitle("💸 Prestamo")
            .setColor("RANDOM")
            .setFooter("Solicitado por: "+ message.member.displayName, autor.displayAvatarURL())
            .setTimestamp()
            .setDescription(`¿ ${her} Desea ser el heredero de un prestamo de ${args[1]}€ con un total de ${args[2]} cuotas? (Reaccione en ⏹ si quiere / Reaccione en ▶ si no quiere) Tiene 3 minutos para responder.`)
        message.channel.send({embeds:[hipotecapregunta]}).then(msg => {
            msg.react('⏹');
            msg.react('▶');
            const filter = (reaction, user) => {
              return ['⏹', '▶'].includes(reaction.emoji.name) && reaction.users.cache.get(her.id);
            };
      
          msg.awaitReactions({ filter, max: 1, time: 180000, errors: ['time'] })
            .then(collected => {
              const reaction = collected.first();  
              if (reaction.emoji.name === '⏹') {
                if(bal1.banco < 10000){
                  hipotecaerror.setDescription(`❌ Prestamo Cancelado. El heredero no cumple con los requisitos minimos para solicitar un prestamo.`)
                  return message.channel.send({embeds:[hipotecaerror]})
                }
                calculo() 
                const deu = new Deuda({
                    user_id: autor.id,
                    tipo: "Prestamo",
                        cuotas: args[2],
                        deuda: Math.round(Number(args[1])+(args[1]*interes)),
                        interes: interes,
                        heredero: her.id
                  })
            
                  deu.save((err, document) => {
                    if (err) console.log(err);
                    console.log(document)
                })
                dinero()
                const hipoteca = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, autor.displayAvatarURL())
            .setTitle("💸 Prestamo")
            .setColor("RANDOM") 
                  .setDescription(`Se ha realizado con exito su prestamo, ya tiene su dinero en su cuenta bancaria.\n\n Numero De Cuotas: ${args[2]}\nCantidad De Dinero Prestada: ${Math.round(args[1])} \nCantidad De Dinero Ha Devolver: ${Math.round(Number(args[1])+ (args[1]*interes))}\n Interes: ${interes*100}%\nHeredero De La Deuda: ${her}`)
            .setFooter("Solicitado por: "+ message.member.displayName, autor.displayAvatarURL())
            .setTimestamp()
            return message.channel.send({embeds:[hipoteca]})
              } else {
                  hipotecaerror.setDescription(`❌ Prestamo Cancelado`)
                  return message.channel.send({embeds:[hipotecaerror]})
              }
            })
            .catch(collected => {
              hipotecaerror.setDescription(`❌ Prestamo Cancelado`)
              message.channel.send({embeds:[hipotecaerror]})
            });
        })
    }
} 