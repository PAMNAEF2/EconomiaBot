const Discord = require("discord.js")
const {Client , MessageEmbed} = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'impuestos',
	alias: ["impuestos"],
	async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

  var fs = require('fs'); 
  const {iva, impuestoscasino, impuestoscobrar} = require ("../info.json")
  const impuesto = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle(":no_entry_sign: `Error` `|`  💸 Impuestos")
      .setColor("RED")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  const impuestobien = new Discord.MessageEmbed()
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setTitle("💸 Impuestos")     .setImage("https://cdn.discordapp.com/attachments/918671271498223696/968529471017713674/Ministerio_de_Economia_SCS.png")
      .setColor("RANDOM")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp()
  if(!message.member.roles.cache.find(rol => rol.id == "710937254968688650")){
    impuesto.setDescription(":no_entry_sign: `Error` `|` No tienes los suficientes permisos para usar este comando.")
    return message.channel.send({embeds: [impuesto]})
  }
  if(!args[0]) {
    impuesto.setDescription("Debe seleccionar el tipo de impuesto que quiere modificar. iva / casino / cobrar.\n `s/impuestos <tipo> [Porcentaje]`\n\n Si quiere ver los porcentajes de impuestos actuales ponga lista.\n `s/impuestos lista`")
    return message.channel.send({embeds: [impuesto]})
  } 
  if(args[0] == "lista"){
    impuestobien.setDescription(`IVA: ${iva*100}%\n Impuestos Sobre El Casino: ${impuestoscasino*100}%\n Impuestos Sobre Los Sueldos: ${impuestoscobrar*100}%\nImpuestos Sobre La Herencia: 15%`) 
    return message.channel.send({embeds: [impuestobien]})
  }
  if(!args[1]){
    impuesto.setDescription("Debe seleccionar el porcentaje de impuestos.\n `s/impuestos <tipo> [Porcentaje]`")
    return message.channel.send({embeds: [impuesto]})
  }
  if(isNaN(args[1])){
    impuesto.setDescription("El porcentaje de los impuesto debe ser un numero.\n `s/impuestos <tipo> [Porcentaje]`")
    return message.channel.send({embeds: [impuesto]})
  }
  if(args[1] < 0 || args[1] > 80){
    impuesto.setDescription(args[1]<0?`El porcentaje minimo de impuestos es de un 0%.`:`El porcentaje maximo de impuestos es de un 80%.`)
    return message.channel.send({embeds: [impuesto]})
  }  
  let tipo
  switch(args[0]){
    case "iva":
      tipo = "iva"
      break;
    case "casino":
      tipo = "impuestoscasino"
      break;
    case "cobrar":
      tipo = "impuestoscobrar"
      break;
    default:
      impuesto.setDescription("Valor no valido, debe seleccionar el tipo de impuesto que quiere modificar. iva / casino / cobrar.\n `s/impuestos <tipo> [Porcentaje]`")
    return message.channel.send({embeds: [impuesto]})
  } 

    function readJSON(clave,newValor){
      const jsonData= require('../info.json');
      const array = []
      //const obj = JSON.parse(jsonData);
      for (const [key, value] of         
      Object.entries(jsonData)) {
        array.push([`${key}`, `${value}`]);
      }
      for(i=0; array.length > i;i++){
        if(array[i][0] == clave){
          array[i][1] = newValor
        } 
      }

      var stringJSON = `{`
      for(i=0; array.length > i;i++){
        stringJSON += `"${array[i][0]}": ${array[i]    [1]}`
        if(i < (array.length - 1)){
          stringJSON += `,\n`
        }else{
          stringJSON += `\n}`
        }
      }
      const obj = JSON.parse(stringJSON);
      var jsonContent = JSON.stringify(obj);
      console.log(jsonContent)
      fs.writeFile("info.json", jsonContent, 'utf8', function (err) {
    if (err) { 
        console.log("An error occured while writing JSON Object to File.");
        return console.log(err);
    }
 
    console.log("JSON file has been saved.");
});
    }
    readJSON(tipo,args[1]/100)
            delete require.cache[require.resolve(`../info.json`)];
  impuestobien.setDescription(`El porcentaje de impuesto de ${args[0]} ha sido cambiado a ${args[1]}% con exisito. El nuevo porcentaje de impuestos puede tardar en ser aplicado.`) 
    return message.channel.send({embeds: [impuestobien]})
	}
};