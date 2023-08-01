const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'propieda-crear',
  alias: ["propieda-crear"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    var perms = message.member.permissions.has("ADMINISTRATOR");
    const sinperms = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(`:euro:  Añadir Dinero`)
      .setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    if (!perms) return message.channel.send({ embeds: [sinperms] })
    var ids = ['658665268423163925', '928332789093388288'];
    if (!ids.includes(message.author.id)) return message.channel.send({ embeds: [sinperms] })
    const Sueldo = require("../models/sueldos.js")
    const Objeto = require("../models/objeto.js")
    const Tienda = require("../models/tienda.js")
    const Inv = require("../models/inventario.js")
    let grande = await Objeto.find({ 'data.tipo': "propiedad_grande" })
    let mediana = await Objeto.find({ 'data.tipo': "propiedad_mediana" })
    let pequeña = await Objeto.find({ 'data.tipo': "propiedad_pequeña" })
    let armas = await Objeto.find({ 'data.tipo': "arma", 'data.ilegal': false })
    /*for (i in armas) {
      const decrearma = await Tienda.findOneAndUpdate({ objeto: armas[i].objeto }, { $inc: { 'data.precio': -1000 } }).exec()
      decrearma.save()
    }*/
    /*let sueldos = await Sueldo.find()
    for (i = 0; i < sueldos.length; i++) {
      const decre = await Sueldo.findOneAndUpdate({ rol: sueldos[i].rol }, { $inc: { dinero: `20` } }).exec()
      decre.save()
    }*/
    /*let grandesfin = mediana.map(x => x.objeto)
    for(i in grandesfin){  
      let inv = await Inv.find({items: grandesfin[i]})
      let invfin = inv.map(x => x.userid)
      for(j in invfin){
        let miinv = await Inv.findOne({userid: invfin[j]}) 
        var index = miinv.items.indexOf(grandesfin[i])
        miinv.items.splice(index, 1)
        miinv.save()  
      }  
      console.log(grandesfin[i])
      const deletecasas = await Objeto.deleteMany({objeto: grandesfin[i]})
      const deletecasastienda = await Tienda.deleteMany({objeto: grandesfin[i]})
    }*/
    /*for (i = 0; i < grande.length; i++) {
      const decre = await Tienda.findOneAndUpdate({ objeto: grande[i].objeto }, { $inc: { 'data.precio': `-10000` } }).exec()
      decre.save()
    }
    for (i = 0; i < mediana.length; i++) {
      const decre = await Tienda.findOneAndUpdate({ objeto: mediana[i].objeto }, { $inc: { 'data.precio': `-10000` } }).exec()
      decre.save()
    }*/
    /*for (i = 0; i < pequeña.length; i++) {
      const decre = await Tienda.findOneAndUpdate({ objeto: pequeña[i].objeto }, { $inc: { 'data.precio': `20000` } }).exec()
      decre.save()
    }*/
    /*for(i=1; i <= 11;i++){ 
      const decre = await Tienda.findOneAndUpdate({objeto: `Escritura Propiedad ${i}C` }, {$set: {'data.precio': 20000}}).exec()
      decre.save() 
      //const productmany = await Objeto.findOneAndUpdate({objeto: `Escritura Propiedad ${i}C` }, {$set: {}}).exec() 
     // productmany.save()
    }
    let bal2 = new Discord.MessageEmbed()
        .setAuthor(message.member.displayName, message.author.displayAvatarURL())
        .setColor("RANDOM")
        .setTitle(`Propiedades`)
        .setDescription(`Todas las propiedades han sido eliminadas con exito.`)
        .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
        .setTimestamp()
       //message.channel.send({embeds:[bal2]})*/
    /*const productmany = await Objeto.deleteMany({'data.tipo': "propiedad_grande"})
    const productmany1 = await Objeto.deleteMany({'data.tipo': "propiedad_mediana"})
    const productmany2 = await Objeto.deleteMany({'data.tipo': "propiedad_pequeña"})*/
    /*for (let index = 6; index <= 7; index++) {
        const nuevo_objeto = new Objeto({ 
            objeto: "Escritura Propiedad "+index+"D",
            data: {
              usable: false,
              ilegal: false,
              tipo: "propiedad_grande",
              roles_dar: 0,
              roles_quitar: 0,
              roles_necesitas: 0,
              ubicacion: "zona D"
            }
          })
      
          nuevo_objeto.save((err, document) => { 
          if (err) console.log(err);
            console.log(document)
          })
      
          const nuevo_objeto1 = new Tienda({ 
            objeto: "Escritura Propiedad "+index+"D",
            nombre: "Escritura Propiedad "+index+"D",
            data: {
              precio: 190000,
              descripcion: null // String = Tiene Descripcion || Null = No Tiene Descripcion
            },
            stock: 1 // Number = Stock || Null = Infinito
          })
      
          nuevo_objeto1.save((err, document) => { 
          if (err) console.log(err);
            console.log(document)
          })
    }
    for (let index = 4; index <= 5; index++) {
        const nuevo_objeto = new Objeto({ 
            objeto: "Escritura Propiedad "+index+"D",
            data: {
              usable: false,
              ilegal: false,
              tipo: "propiedad_mediana",
              roles_dar: 0,
              roles_quitar: 0,
              roles_necesitas: 0,
              ubicacion: "zona D"
            }
          })
      
          nuevo_objeto.save((err, document) => { 
          if (err) console.log(err);
            console.log(document)
          })
      
          const nuevo_objeto1 = new Tienda({ 
            objeto: "Escritura Propiedad "+index+"D",
            nombre: "Escritura Propiedad "+index+"D",
            data: {
              precio: 150000,
              descripcion: null // String = Tiene Descripcion || Null = No Tiene Descripcion
            },
            stock: 1 // Number = Stock || Null = Infinito
          })
      
          nuevo_objeto1.save((err, document) => { 
          if (err) console.log(err);
            console.log(document)
          })
    }*/
    /*for (let index = 1; index <= 5; index++) {
        const nuevo_objeto = new Objeto({ 
            objeto: "Escritura Propiedad "+index+"B", 
            data: {
              usable: false,
              ilegal: false,
              tipo: "propiedad_pequeña",
              roles_dar: 0,
              roles_quitar: 0,
              roles_necesitas: 0,
              ubicacion: "zona B"
            } 
          }) 
      
          nuevo_objeto.save((err, document) => { 
          if (err) console.log(err);
            console.log(document)
          })
       
          const nuevo_objeto1 = new Tienda({ 
            objeto: "Escritura Propiedad "+index+"B",
            nombre: "Escritura Propiedad "+index+"B",
            data: { 
              precio: 18000,
              descripcion: null // String = Tiene Descripcion || Null = No Tiene Descripcion
            },
            stock: 1 // Number = Stock || Null = Infinito
          })
      
          nuevo_objeto1.save((err, document) => { 
          if (err) console.log(err);
            console.log(document)
          })
    }*/
    /*for (let index = 1; index <= 8; index++) {
      const nuevo_objeto = new Objeto({
        objeto: "Escritura Propiedad " + index + "E",
        data: {
          usable: false,
          ilegal: false,
          tipo: "propiedad_pequeña",
          roles_dar: 0,
          roles_quitar: 0,
          roles_necesitas: 0,
          ubicacion: "zona E"
        }
      })

      nuevo_objeto.save((err, document) => {
        if (err) console.log(err);
        console.log(document)
      })

      const nuevo_objeto1 = new Tienda({
        objeto: "Escritura Propiedad " + index + "E",
        nombre: "Escritura Propiedad " + index + "E",
        data: {
          precio: 12000,
          descripcion: null // String = Tiene Descripcion || Null = No Tiene Descripcion
        },
        stock: 1 // Number = Stock || Null = Infinito
      })

      nuevo_objeto1.save((err, document) => {
        if (err) console.log(err);
        console.log(document)
      })
    }*/
    let bal1 = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor("RANDOM")
      .setTitle(`Propiedades`)
      .setDescription(`Todas las propiedades han sido creadas con exito.`)
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
    message.channel.send({ embeds: [bal1] })


  }
};
