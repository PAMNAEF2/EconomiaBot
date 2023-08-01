const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'cobrar',
	alias: ["cob"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  const autor = message.author
  const  Banco = require ("../models/banco.js")
  const  Sueldo = require ("../models/sueldos.js")
  const Deuda = require ("../models/deuda.js")
  const  Inv = require ("../models/inventario")
  const  Alquiler = require ("../models/alquiler.js")
  const Objeto = require ("../models/objeto.js")
  const {impuestoscobrar} = require ("../info.json")
  var server = message.guild;
  let suel = await Sueldo.find({servidor_id: server.id})
  const cooldown = require("../funciones/cooldown_cobrar.js")
  const iniciativa = require("../funciones/iniciativas.js") 
if(await iniciativa.verificariniciativapublica(client.user.id, message)) return;
  if(cooldown.verificar(message.guild.id, message.author.id)){  
    let mensaje = [`Hey hey! A donde vas, aun no ha pasado el dia para cobrar.`,`La paciencia es una virtud! El dinero llega pero toma su tiempo. Tienes que esperar un dia.`,`Aun no es tu paga, trabaja un poco mas y veras como llega en menos de lo que crees. Tienes que esperar un dia.`]
    var cool = mensaje[Math.floor(Math.random() * mensaje.length)]
    const embed = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro: Cobrar`)
      .setDescription(cool)
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
   return message.channel.send({embeds:[embed]})  
   }
  else{
    cooldown.agregar(message.guild.id, message.author.id)
   let mis_deudas = await Deuda.findOne({user_id: autor.id})
   let mi_ids = message.member.roles.cache.map(rol => rol.id)
   let ids = suel.map(x => x.rol)  
   let estoy = []
  for(i=0;i < ids.length;i++){
    let rol = await Sueldo.findOne({rol: ids[i]})
    if(mi_ids.includes(ids[i])){
      nomina = Math.round(rol.dinero - ((rol.dinero)*impuestoscobrar))
      estoy.push(`<@&${ids[i]}> | Sueldo: ${nomina}€ | Impuestos: -${Math.round((rol.dinero)*impuestoscobrar)}€`)
      const incre = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {banco: `${nomina}`}})
      incre.save()
      /////////////Extras/////////////
      const incre2 = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {banco: `-${nomina}`}}).exec()
      incre2.save()
      //////////////////////////
    }
  }  
  /////////////Extras/////////////
    let mialquiler = await Alquiler.findOne({user_id: autor.id}) 
    if(!mialquiler){
    }else{
      const increalquilerscs = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {efectivo: `${mialquiler.data.pago}`}}).exec()
      increalquilerscs.save()
      const incre8 = await Banco.findOneAndUpdate({user_id: message.author.id}, {$inc: {banco: `-${mialquiler.data.pago}`}}).exec()
      incre8.save()
    estoy.push(`Objeto **${mialquiler.data.objetoalquiler}** | Pago Alquiler -${mialquiler.data.pago}€ `)  
    }
    if(!mis_deudas){
    }else{
      if(mis_deudas.cuotas <= 0){
        const productmany1 = await Deuda.deleteMany({user_id: message.author.id}) 
      }
      const incre3 = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {banco: `${Math.round(mis_deudas.deuda / mis_deudas.cuotas)}`}}).exec()
      incre3.save()
      const incre4 = await Banco.findOneAndUpdate({user_id: message.author.id}, {$inc: {banco: `-${Math.round(mis_deudas.deuda / mis_deudas.cuotas)}`}}).exec()
      incre4.save()
      const incre5 = await Deuda.findOneAndUpdate({user_id: message.author.id}, {$inc: {cuotas: `-1`}}).exec()
      incre5.save()
      const incre6 = await Deuda.findOneAndUpdate({user_id: message.author.id}, {$inc: {deuda: `-${Math.round(mis_deudas.deuda / mis_deudas.cuotas)}`}}).exec()
      incre6.save()
    estoy.push(`Deuda Total ${mis_deudas.deuda}€ | Cuotas Totales ${mis_deudas.cuotas} | Deuda: -${Math.round(mis_deudas.deuda/mis_deudas.cuotas)}€`)
    }
  let miinv = await Inv.findOne({user_id: autor.id})
  
  /*
  let algopre = await Inv.find({user_id: autor.id}).exec()
  let algo = algopre.filter(al => al.type.includes("propiedad"));
  mi_inv = algo.map(x => x.nombre)
  for(i=0;i < mi_inv.length;i++){
      estoy.push(`Propiedad: ${mi_inv[i]} | Impuestos: -30€`)
      const increpro = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {banco: `-30`}})
      increpro.save()
      const increpro1 = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {banco: `30`}})
      increpro1.save()
  }
  */
  ////////////////////////// 
      const ciu = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro: Cobrar`)
      .setDescription(estoy.join("\n"))
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()

      const logs = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro: Cobrar`)
      .setDescription(`**El usuario ${message.author} a cobrado** \n\ \n\ ` + estoy.join("\n"))
      .setColor("RANDOM")
      .setFooter("Comando ejecutado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()

    message.channel.send({embeds:[ciu]})  
    client.channels.cache.get(`1127913398923956346`).send({embeds:[logs]})                    
  }
  }
}; 