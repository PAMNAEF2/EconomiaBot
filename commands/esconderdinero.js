const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'esconderdinero',
	alias: ["escdin"],
	async execute(client, message, args) {
        if (checkMaintenance(message)) {
            return;
          }
      
    const autor = message.author
    const  Banco = require ("../models/banco")
    let bal = await Banco.findOne({user_id: autor.id})
    const errorlavar = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle(":no_entry_sign: `Error` `|` 💶 Esconder Dinero")
        .setColor("RED")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
    const lavar = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("💶 Esconder Dinero")
        .setColor("RANDOM")
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
    if(!args[0]){
        errorlavar.setDescription(`Debe seleccionar la cantidad exacta para esconder, si desea esconder todo su dinero efectivo escriba: todo`)
        return message.channel.send({embeds:[errorlavar]})
    }
    const numero = Math.floor(Math.random() * (10 - 1)) + 1
    if(isNaN(args[0])){
        if(args[0] == "todo"){
            if(numero <= 7){
                let mensaje = [`|📈| Hecho! Tu dinero ahora es "legal", ya no tienes que preocuparte por el. Has ganado ${bal.efectivo}€ de dinero negro.`,`|📈| Extiende la ropa! Tu dinero ahora está limpio, solo déjalo secar un rato al sol 😉. Has ganado ${bal.efectivo}€ de dinero negro.`,`|📈| Olor a lavanda? Nah, huele mejor el dinero recién lavado, disfruta de tus ganancias compañero! Has ganado ${bal.efectivo}€ de dinero negro.`]
                var stonks = mensaje[Math.floor(Math.random() * mensaje.length)]
                const incre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {dinero_negro: `${bal.efectivo}`}})
                incre2.save()
                const decre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${bal.efectivo}`}})
                decre2.save()
                lavar.setDescription(stonks)
                const logs = new Discord.MessageEmbed()
                .setAuthor(message.member.displayName, message.author.displayAvatarURL())
                .setTitle("💶 Esconder Dinero")
                .setDescription(`**El usuario ${message.author} ha ensuciado **${bal.efectivo}€`)
                .setColor("RANDOM")
                .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
                .setTimestamp()
                client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})            
                return message.channel.send({embeds:[lavar]})
            } else {
                let mensaje1 = [`|📉| Oops, Algo salió mal, si vas a hacer esto, hazlo bien.... Mejor suerte a la próxima. Has perdido ${bal.efectivo}€ de dinero efectivo.`,`|📉| No es tu día, tu dinero sigue sucio, hazlo bien a la próxima! Porque puede ser la última. Has perdido ${bal.efectivo}€ de dinero efectivo.`,`|📉| Lavar no es tan fácil como parece y menos cuando se trata de dinero, tu intento de hacer dinero limpio falló. Has perdido ${bal.efectivo}€ de dinero efectivo.`]
                var notstonks = mensaje1[Math.floor(Math.random() * mensaje1.length)]
                const decre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${bal.efectivo}`}})
                decre2.save()
                lavar.setDescription(notstonks)
                return message.channel.send({embeds:[lavar]})
            }
        } else {
            errorlavar.setDescription(`Debe poner un numero.`)
            return message.channel.send({embeds:[errorlavar]})
        }
    } 
    if(args[0] > bal.efectivo){
        errorlavar.setDescription(`Usted no cuenta con la cantidad necesaria en dinero negro.`)
        return message.channel.send({embeds:[errorlavar]})
    }
    if(numero == 1 || 2 || 3 || 4 || 5 || 6 || 7 || 8){
        const incre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {dinero_negro: `${args[0]}`}})
        incre2.save()
        const decre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${args[0]}`}})
        decre2.save()
        let mensaje = [`|📈| Hecho! Tu dinero ahora es "legal", ya no tienes que preocuparte por el. Has ganado ${args[0]}€ de dinero negro.`,`|📈| Extiende la ropa! Tu dinero ahora está limpio, solo déjalo secar un rato al sol 😉. Has ganado ${args[0]}€ de dinero negro.`,`|📈| Olor a lavanda? Nah, huele mejor el dinero recién lavado, disfruta de tus ganancias compañero! Has ganado ${args[0]}€ de dinero negro.`]
        var stonks1 = mensaje[Math.floor(Math.random() * mensaje.length)]
        const logs = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setTitle("💶 Esconder Dinero")
        .setDescription(`**El usuario ${message.author} ha ensuciado **${bal.efectivo}€`)
        .setColor("RANDOM")
        .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
        client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})            
        lavar.setDescription(stonks1)
        return message.channel.send({embeds:[lavar]})
    } else {
        const decre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${args[0]}`}})
        decre2.save()
        let mensaje1 = [`|📉| Oops, Algo salió mal, si vas a hacer esto, hazlo bien.... Mejor suerte a la próxima. Has perdido ${args[0]}€ de dinero efectivo.`,`|📉| No es tu día, tu dinero sigue sucio, hazlo bien a la próxima! Porque puede ser la última. Has perdido ${args[0]}€ de dinero efectivo.`,`|📉| Lavar no es tan fácil como parece y menos cuando se trata de dinero, tu intento de hacer dinero limpio falló. Has perdido ${args[0]}€ de dinero efectivo.`]
        var notstonks1 = mensaje1[Math.floor(Math.random() * mensaje1.length)]
        lavar.setDescription(notstonks1)
        return message.channel.send({embeds:[lavar]})
    }
	}
};