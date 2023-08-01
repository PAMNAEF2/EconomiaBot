const fs = require('fs');
const { maintenanceMode, toggleMaintenance } = require('./mantenimiento.js');
const { Client, GatewayIntentBits, MessageEmbed, MessageAttachment, Permissions } = require('discord.js');
const { ActivityType } = require('discord.js');

var Discord;
const { Intents } = Discord = require('discord.js');
const { prefix, token } = require('./config.json');
const { ClientRequest } = require("http");
const Sueldos = require("./models/sueldos");
/*
var CronJob = require('cron').CronJob;
const Stream = require("./models/getStreams.js")
const Auth = require("./models/auth.js")
const Channel = require("./models/channelData.js")
const config = require('./config.json')*/
const intentsToUse = [
  "GUILDS",
"GUILD_MEMBERS",
"GUILD_BANS",
"GUILD_EMOJIS_AND_STICKERS",
"GUILD_INTEGRATIONS",
"GUILD_WEBHOOKS",
"GUILD_INVITES",
"GUILD_VOICE_STATES",
"GUILD_PRESENCES",
"GUILD_MESSAGES",
"GUILD_MESSAGE_REACTIONS",
"DIRECT_MESSAGES"
];
const client = new Client({ intents: intentsToUse });
client.commands = new Discord.Collection();

const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

const express = require("express");
const app = express();
const port = 8080;

app.get(["/", "/:name"], (req, res) => {
  greeting = "<h1>Hello From Node on Fly!</h1>";
  name = req.params["name"];
  if (name) {
    res.send(greeting + "</br>and hello to " + name);
  } else {
    res.send(greeting);
  }
});

app.listen(port, () => console.log(`HelloNode app listening on port ${port}!`));

for (const file of commandFiles) {
	const command = require(`./commands/${file}`);
	client.commands.set(command.name, command);
}

  //UpdateAuthConfig() 
  client.on('ready', () => {
    console.log('Listo Para Jugar ' + client.user.tag);
    
    client.user.setPresence({
      status: 'dnd',
      activities: [
        {
          name: "🌟 SCS Studios || v25.07.23 🤖",
          type: 'PLAYING'
        }
      ]
    });
  });
      
/* var Check = new CronJob(config.cron, async function () {
  const tempData = JSON.parse(fs.readFileSync('./config.json'));

  tempData.channels.map(async function (chan, i) {
    if (!chan.ChannelName) return;
    let StreamData = await Stream.getData(chan.ChannelName, tempData.twitch_clientID, tempData.authToken);
    if (StreamData.data.length == 0) return;
    StreamData = StreamData.data[0];
    const ChannelData = await Channel.getData(chan.ChannelName, tempData.twitch_clientID, tempData.authToken);
    if (!ChannelData) return;

    const SendEmbed = new MessageEmbed()
      .setTitle(`🔴 ${StreamData.user_name} Esta en vivo`)
      .setDescription(StreamData.title)
      .setURL(`https://www.twitch.tv/${StreamData.user_login}`)
      .setColor(6570404)
      .setFooter(StreamData.started_at)
      .setImage(`https://static-cdn.jtvnw.net/previews-ttv/live_user_${StreamData.user_login}-640x360.jpg?cacheBypass=${Math.random().toString()}`)
      .setThumbnail(ChannelData.thumbnail_url);

    if (StreamData.game_name && typeof StreamData.game_name === 'string') {
      SendEmbed.addField('Jugando:', StreamData.game_name, true);
    }

    if (StreamData.viewer_count && typeof StreamData.viewer_count === 'string') {
      SendEmbed.addField('Viewers:', StreamData.viewer_count, true);
    }

    if (StreamData.user_login && typeof StreamData.user_login === 'string') {
      SendEmbed.addField('Twitch:', `[Mirar stream](https://www.twitch.tv/${StreamData.user_login})`);
    }

    if (chan.DiscordServer && typeof chan.DiscordServer === 'string') {
      SendEmbed.addField('Discord Server:', `[Join here](${chan.DiscordServer})`);
    }

    const isEmbedValid =
      SendEmbed.title &&
      SendEmbed.description &&
      SendEmbed.url &&
      SendEmbed.color &&
      SendEmbed.thumbnail &&
      SendEmbed.thumbnail.url &&
      SendEmbed.fields.every(field => field.value && typeof field.value === 'string');

    if (isEmbedValid) {
      const sendChannel = client.guilds.cache.get(config.DiscordServerId).channels.cache.get(config.channelID);

      if (chan.twitch_stream_id === StreamData.id) {
        sendChannel.messages.fetch(chan.discord_message_id).then(msg => {
          msg.edit({ embeds: [SendEmbed] });
        });
      } else {
        sendChannel.send({ embeds: [SendEmbed] }).then(msg => {
          const channelObj = tempData.channels[i];

          channelObj.discord_message_id = msg.id;
          channelObj.twitch_stream_id = StreamData.id;

          if (config.roleID) {
            sendChannel.send(`<@&${config.roleID}>`);
          }
        });
      }
    } else {
      console.log('El contenido del mensaje es inválido');
    }

    fs.writeFileSync('./config.json', JSON.stringify(tempData));
  });
});
var updateAuth = new CronJob('0 * * * *', async function() {
  await UpdateAuthConfig();
});

async function UpdateAuthConfig() {
  let tempData = JSON.parse(fs.readFileSync('./config.json'));
  const authKey = await Auth.getKey(tempData.twitch_clientID, tempData.twitch_secret);
  if (!authKey) return;
  var tempConfig = JSON.parse(fs.readFileSync('./config.json'));
  tempConfig.authToken = authKey;
  fs.writeFileSync('./config.json', JSON.stringify(tempConfig));
}

updateAuth.start();
Check.start();
*/

const canalID = '723614851091398698';
const rolID = '1135871745337872395';
const canalID2 = '1121891910357880963';
const rolID2 = '1135871754808606721';
const canalID3 = '1121891926937960558';
const rolID3 = '1135871759338438657';
const channelId = '723614818124431451';
const targetChannelId = '1122216996180856933';

const cooldowns = new Map();

client.on('voiceStateUpdate', async (oldState, newState) => {
  const usuario = newState.member;
  const canalAnterior = oldState.channel;
  const canalActual = newState.channel;

  if (canalAnterior && canalActual && canalAnterior.id !== canalActual.id) {
    if (canalAnterior.id === canalID) {
      usuario.roles
        .remove(rolID)
        .then(() => console.log(`Se retiró el rol al usuario ${usuario.user}`))
        .catch(console.error);
    } else if (canalAnterior.id === canalID2) {
      usuario.roles
        .remove(rolID2)
        .then(() => console.log(`Se retiró el rol al usuario ${usuario.user}`))
        .catch(console.error);
    } else if (canalAnterior.id === canalID3) {
      usuario.roles
        .remove(rolID3)
        .then(() => console.log(`Se retiró el rol al usuario ${usuario.user}`))
        .catch(console.error);
    }
  }

  if (canalActual) {
    if (canalActual.id === canalID) {
      usuario.roles
        .add(rolID)
        .then(() => console.log(`Se otorgó el rol al usuario ${usuario.user}`))
        .catch(console.error);
    } else if (canalActual.id === canalID2) {
      usuario.roles
        .add(rolID2)
        .then(() => console.log(`Se otorgó el rol al usuario ${usuario.user}`))
        .catch(console.error);
    } else if (canalActual.id === canalID3) {
      usuario.roles
        .add(rolID3)
        .then(() => console.log(`Se otorgó el rol al usuario ${usuario.user}`))
        .catch(console.error);
    }
  } 
});

client.on('message', async (message) => {
  const Banco = require("./models/banco.js");
  let contenido = message.content.toLowerCase();
  if (!contenido.startsWith(prefix)) return;
  const args = message.content.slice(prefix.length).trim().split(/ +/g);
  const command = args.shift().toLowerCase();
  let cmd = client.commands.find(
    (c) =>
      c.name === command ||
      (c.alias && c.alias.includes(command))
  );
  const nopermisos = new Discord.MessageEmbed()
    .setAuthor(
      message.member.displayName,
      message.author.displayAvatarURL()
    )
    .setColor("RED")
    .setTitle(":no_entry_sign: `Error`")
    .setDescription(
      ":no_entry_sign: `Error` `|` Vaya, al parecer no tengo permisos para escribir en <#" +
        message.channel +
        ">."
    )
    .setFooter(
      "Solicitado por: " + message.member.displayName,
      message.author.avatarURL()
    )
    .setTimestamp();

  if (!message.guild.me.permissions.has(Permissions.FLAGS.SEND_MESSAGES)) {
    message.author.send({ embeds: [nopermisos] });
  } else {
    try {
      if (cmd) {
        if (cmd.name === "infra" || cmd.name === "revivir" || cmd.name === "exilio") {
          // Verificar si el mensaje debe ser borrado
          if (
            message.content.startsWith("s/") &&
            (message.channel.id === "708810667829755969" ||
              message.channel.id === "805572956696215602")
          ) {
            return;
          }
          cmd.execute(client, message, args);
        } else {
          let usuario = message.mentions.members.first() || message.author;
          let comprobar = await Banco.findOne({ user_id: usuario.id }).exec();
          if (!comprobar) {
            const not = new Discord.MessageEmbed()
              .setAuthor(
                message.member.displayName,
                message.author.displayAvatarURL()
              )
              .setColor("RED")
              .setTitle(":no_entry_sign: `Error`")
              .setDescription(
                ":no_entry_sign: `Error` `|` Vaya, al parecer <@" +
                  usuario +
                  "> no está registrado en la economía."
              )
              .setFooter(
                "Solicitado por: " + message.member.displayName,
                message.author.avatarURL()
              )
              .setTimestamp();
            return message.channel.send({ embeds: [not] });
          }
          cmd.execute(client, message, args);
        }
      }
    } catch (e) {
      console.error(e);
      let error = new Discord.MessageEmbed()
        .setAuthor(
          message.member.displayName,
          message.author.displayAvatarURL()
        )
        .setColor("RED")
        .setTitle(":no_entry_sign: `Error`")
        .setDescription(
          ":no_entry_sign: `Error` `|` ¡Vaya! Parece que ha sucedido algo inesperado."
        )
        .setFooter(
          "Solicitado por: " + message.member.displayName,
          message.author.avatarURL()
        )
        .setTimestamp();
      return message.channel.send({ embeds: [error] });
    }
  }

});

const mongoose = require("mongoose")
client.on("messageCreate", async message => {

const uri = "mongodb+srv://nel:juanj648@scs.6wnas.mongodb.net/test"

mongoose.connect( uri )
    .catch(err => console.log(err));

mongoose.connection.on("open", _ => {
    console.log("Database is connected to", uri)
})

mongoose.connection.on("error", err => {
    console.log(err)
})
});
 client.on("messageCreate", async message => {
  const autor = message.author
  const  Banco = require ("./models/banco.js")
  let bal = await Banco.findOne({user_id: autor.id})
    if(!bal){
      const nuevo_banco = new Banco({ 
      user_id: autor.id, 
      efectivo: 0,
      banco: 4000,
      dinero_negro: 0
      })

      nuevo_banco.save((err, document) => { 
      if (err) console.log(err);
        console.log(document)
      })
    }
  let RegMention = new RegExp(`^<@!?${client.user.id}>( |)$`);
  if (message.content.match(RegMention)) { 
    const  Banco = require ("./models/banco.js")
    //const cooldown = require("./commands/cooldown.js")
    message.reply("Mi prefijo es s/ | Para más información s/economia | Version 2.0.1")/*
    if(cooldown.verificar(message.guild.id, message.author.id)){
      message.reply("Mi prefijo es s/ | Para más información s/economia | Version 0.1")
    }else{
      const numero = Math.floor(Math.random() * (10 - 1)) + 1
      const numero1 = Math.floor(Math.random() * (70 - 25)) + 25
      if(numero == 1 || numero == 2 || numero == 3 ){
          let mensaje = [`|📈| Billete sin correa, es de quien lo vea! Encontraste ${numero1}€ en la calle, ahora son tuyos.`,`|📈| El numero de la suerte! fuiste el cliente numero 2000 de un restaurante y como agradecimiento te dieron ${numero1}€. Ganaste ${numero1}€.`]
          var stonks = mensaje[Math.floor(Math.random() * mensaje.length)]
          const incre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `${numero1}`}})
          incre2.save()
          const todo1 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setDescription(stonks)
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          message.channel.send({embeds:[todo1]})
        } //${}€
        else{
          let mensaje1 = [`|📉| Un vagabundo se te acerco y te miro con ojos de cocodrilo, no pudiste evitarlo y le diste ${numero1}€. Perdiste ${numero1}€. `,`|📉| Es eso lo que creo que es? Lleva un arma! Fuiste asaltado y perdiste ${numero1}€.`,`|📉| No hay nada en mi pantalon.... ¡Y mi cartera!? Perdiste tu cartera dile adios a tus ${numero1}€.`,`|📉| Comprando unas papas, contaste mal el cambio y no te diste cuenta de que te faltaban ${numero1}€. Perdiste ${numero1}€.`]
          var notstonks = mensaje1[Math.floor(Math.random() * mensaje1.length)]
          const decre2 = await Banco.findOneAndUpdate({user_id: autor.id}, {$inc: {efectivo: `-${numero1}`}})
          decre2.save()
          const todo2 = new Discord.MessageEmbed()
            .setAuthor(message.member.displayName, message.author.displayAvatarURL())
            .setDescription(notstonks)
            .setColor("RANDOM")
            .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
            .setTimestamp()
          message.channel.send({embeds:[todo2]})
        }
      cooldown.agregar(message.guild.id, message.author.id);
    }*/
  }
});
client.on("guildMemberRemove", async member => {   
  const  Banco = require ("./models/banco.js")
  const Inv = require ("./models/inventario.js")
  const  Multas = require ("./models/multas.js")
  const Alquiler = require("./models/alquiler.js")
  /*let bal = await Banco.findOne({user_id: member.id})
  const incre = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {banco: bal.banco}})
  const incre2 = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {banco: bal.efectivo}})
  const incre3 = await Banco.findOneAndUpdate({user_id: client.user.id}, {$inc: {banco: bal.dinero_negro}})*/
  const productmany1 = await Multas.deleteMany({user_id: member.id}) 
  const productmany2 = await Inv.deleteMany({userid: member.id})
  const productmany3 = await Banco.deleteMany({user_id: member.id})
  const productmany4 = await Alquiler.deleteMany({user_id: member.id})
  console.log(`Todos los datos del usuario ${member} fueron borrados con exito.`);
});

async function verificarRoles(message) {
  try {
    const sueldos = await Sueldos.find().exec();
    const canal = client.channels.cache.get("738157208394792981");
    if (!canal) {
      message.channel.send("No se pudo encontrar el canal de notificación.");
      return;
    }

    const servidor = client.guilds.cache.get("708810667595137095"); // Reemplaza "ID_DEL_SERVIDOR" con el ID de tu servidor
    if (!servidor) {
      message.channel.send("No se pudo encontrar el servidor.");
      return;
    }

    servidor.members.cache.forEach(async (miembro) => {
      const rolesUsuario = miembro.roles.cache;
      const rolesSueldoUsuario = rolesUsuario.filter((role) => sueldos.some((sueldo) => sueldo.rol === role.id));
      const numRolesSueldoUsuario = rolesSueldoUsuario.size;

      if (numRolesSueldoUsuario > 2) {
        const embed = new Discord.MessageEmbed()
          .setColor("#ff0000")
          .setTitle("Usuario con múltiples roles")
          .setDescription(`El usuario <@${miembro.user.id}> tiene ${numRolesSueldoUsuario} roles de sueldo asignados.`);

        canal.send({ embeds: [embed] });  
      }
    });

    message.channel.send("Verificación de roles completada.");
  } catch (error) {
    console.error("Error al verificar roles:", error);
    message.channel.send("Ocurrió un error al verificar los roles.");
  }
}


client.on("message", async (message) => {
  if (message.content.startsWith("s/comprobar")) {
    if (message.member.roles.cache.find(rol => rol.id === "717718087893385336")) {
      verificarRoles(message);
    } else {
      message.reply(":no_entry_sign: `Error` `|` No tienes permisos para usar este comando.") 
    }
  }
});


client.login(token);