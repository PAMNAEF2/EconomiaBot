const Discord = require("discord.js")
const { Client, MessageEmbed } = require("discord.js")
const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
  name: 'economia',
  alias: ["economia"],
  async execute(client, message, args) {
    if (checkMaintenance(message)) {
      return;
    }

    if (message.author.bot) return;
    const autor = message.mentions.users.first() || message.author
    const SCS = "https://cdn.discordapp.com/attachments/821465369553272863/911320611421294603/scs_studios.png"
    const embed = new Discord.MessageEmbed()
      .setTitle("🔫 Criminal")
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor(0xDED704)
      .setThumbnail(SCS)
      .addField("s/esconderdinero", " `s/esconderdinero <cantidad>` \n Sirve para transformar el dinero efectivo en dinero negro")
      .addField("s/lavardinero", " `s/lavardinero <cantidad>` \n SSirve para transformar el dinero negro en dinero efectivo")
      .addField("s/deepweb", " `s/deepweb <numero pagina>` \n Sirve para ver la tienda de los objetos que no son legales")
      .addField("s/pagar-negro", " `s/pagar-negro <user mencion> [cantidad de dinero]` \n Sirve para pagar dinero negro a una persona")
      .addField("s/plantardroga", "`s/plantardroga <user mencion> [cantidad] <tipo de semilla>` \n Sirve para plantar droga")
      .addField("s/ventadroga", "`s/ventadroga <user mencion> [cantidad] <tipo de semilla>` \n Sirve para vender droga")
      .addField("s/vender-piezas", "`s/vender-piezas <cantidad> [nombre item]` \n Sirve para vender piezas a deepweb para desde frabricar armas")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();
    const dosembed = new Discord.MessageEmbed()
      .setTitle("💶 Economia")
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor(0xDED704)
      .setThumbnail(SCS)
      .addField("s/bal", " `s/bal <user mencion>` \n Sirve para ver tu cantidad de dinero")
      .addField("s/pagar", " `s/pagar <user mencion> <cantidad>` \n Sirve para pagar a una persona")
      .addField("s/comprar", " `s/comprar <cantidad> [nombre objeto]` \n Sirve para comprar un objeto")
      .addField("s/tienda", " `s/tienda <numero pagina>` \n Sirve para ver la tienda")
      .addField("s/propiedades", "`s/propiedades <tipo>` \n Sirve para ver las propiedades")
      .addField("s/sacar", " `s/sacar <cantidad>` \n Sirve para sacar dinero del banco")
      .addField("s/dep", " `s/dep <cantidad>` \n Sirve para meter dinero al banco")
      .addField("s/ruleta", " `s/ruleta <cantidad> <color>` \n Sirve para jugar a la ruleta del casino apostando un color")
      .addField("s/ruleta", " `s/ruleta <cantidad> <numero>` \n Sirve para jugar a la ruleta del casino apostando un numero")
      .addField("s/slots", " `s/slots [dinero a apostar]` \n Sirve para jugar al slot del casino")
      .addField("s/tirardado", " `s/tirardado [dinero a apostar]` \n Sirve para jugar al los dados del casino")
      .addField("s/blackjack", " `s/blackjack [cantidad de dinero]` \n Sirve para jugar al blackjacj del casino")
      .addField("s/inv", " `s/inv <numero pagina>` \n Sirve para ver tu inventario")
      .addField("s/usar", " `s/usar [nombre objeto]` \n Sirve para utilizar un objeto")
      .addField("s/vender", " `s/vender <user mencion> <cantidad> <precio> [nombre objeto]` \n Sirve para vender un objeto a una usuario")
      .addField("s/dar", "`s/dar <user mencion> <cantidad>[nombre item]` \n Sirve para dar un objeto a una usuario")
      .addField("s/prestamo", "`s/prestamo <user mencion> [cantidad de dinero] [Cantida De Plazos]` \n Sirve para pedir un prestamo de dinero al banco")
      .addField("s/heredero", "`s/heredero <user mencion> <abogado mencion> [Cantidad A Pagar Al Abogado]` \n Sirve para poner a un heredero.")
      .addField("s/alquilar", "`s/alquilar [nombre item]`. \n Sirve para alquilar un objeto de la tienda. `s/alquilar borrar`\n Sirve para borrar un alquiler.")
      .addField("s/devolver", "`s/devolver [id del ticket]`. \n Sirve para devolver un objeto que lo hayas comprado mal, no te devulve el 100% del dinero. `s/devolver [ID]`\n Sirve para devolver un objeto.")
      .addField("s/historial", "`s/historial`. \n Sirve para ver tus compras las ID's de los tickets. `s/historial`\n Sirve para ver tu historial de compras.")
      .addField("s/verdevoluciones", "`s/verdevoluciones`. \n Sirve para ver tus devoluciones. `s/verdevoluciones`\n Sirve para ver tus devoluciones.")
      .addField("s/incautar", "`s/incautar`. \n Sirve para encautar un coche. `s/incautar` @user [matricula] [dinero] [razón]")
      .addField("s/incautaciones", "`s/incautaciones`. \n Sirve para ver las encautaciones de un usuario.")
      .addField("s/pagar-incautacion", "`s/pagar-incautacion`. \n Sirve para pagar una encautacion de un vehiculo.")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();
    const tresembed = new Discord.MessageEmbed()
      .setTitle("🚨 Policia")
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor(0xDED704)
      .setThumbnail(SCS)
      .addField("s/pda", " `s/pda <user mencion> <numero pagina>` \n Sirve para mirar los antecedentes de un jugador")
      .addField("s/multar", " `s/multar <user mencion> [articulo]` \n Sirve para multar a una persona")
      .addField("s/pagar-multa", " `s/pagar-multa <ID>` \n Sirve para pagar una multa")
      .addField("s/delmulta", " `s/delmulta <ID>` \n Sirve para quitar una multa a un usuario")
      .addField("s/confiscar", "`s/confiscar <user mencion> [nombre arma]` \n Sirve confiscar un arma a un usuario")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();
    const cuatrosembed = new Discord.MessageEmbed()
      .setTitle("🛠️ Administracion")
      .setAuthor(message.member.displayName, message.author.displayAvatarURL())
      .setColor(0xDED704)
      .setThumbnail(SCS)
      .addField("s/añadir-dinero", " `s/añadir-dinero <user mencion> <tipo de dinero> <cantidad>` \n Sirve para añadir dinero a un usuario")
      .addField("s/remover-dinero", " `s/remover-dinero <user mencion> <tipo de dinero> <cantidad>` \n Sirve para remover el dinero a un usuario")
      .addField("s/crear-item", " `s/crear-item <precio> [nombre objeto]` \n Sirve para crear un objeto para la tienda")
      .addField("s/editar-item", " `s/editar-item <tipo> <rol mencion> [nombre objeto]` \n Sirve para editar un objeto de la tienda")
      .addField("s/eliminar-item", " `s/eliminar-item <user mencion> <cantidad> [nombre objeto]` \n Sirve para eliminar un objeto a un usuario")
      .addField("s/añadir-item", " `s/añadir-item <user mencion> <cantidad> [nombre item]` \n Sirve para añadir un objeto a un usuario")
      .addField("s/info-item", " `s/info-item [nombre objeto]` \n Sirve para ver la informacion de un objeto")
      .addField("s/limpiarmultas", " `s/limpiarmultas <user mencion>` \n Sirve para quitar todas las multas a un usuario")
      .addField("s/sueldo", " `s/sueldo <rol mencion> <cantidad> <tiempo>h` \n Sirve para poner un sueldo a un rol")
      .addField("s/robo", " `s/sueldo <user mencion> <tipo>` \n Sirve para dar el dinero de un atraco a un usuario")
      .addField("s/bormulta", " `s/bormulta <user mencion>` \n Sirve para borrarle al usuario todas sus multas")
      .addField("s/confiscar-masivo", " `s/confiscar-masivo [nombre del objeto]` \n Sirve confiscar un objeto a todos los miembros del servidor")
      .setFooter("Solicitado por: " + message.member.displayName, message.author.avatarURL())
      .setTimestamp();
    message.channel.send({ embeds: [dosembed] }).then(msg => {
      msg.react('🚨')
      msg.react('💶')
      msg.react('🔫')
      msg.react('🛠️')
      const filter = (reaction, user) => {
        return ['🚨', '💶', '🔫', '🛠️'].includes(reaction.emoji.name) && reaction.users.cache.get(message.author.id);
      };
      const collector = msg.createReactionCollector({ filter, time: 120000 });

      collector.on('collect', (reaction, user) => {
        if (reaction.emoji.name === '💶') {
          msg.edit({ embeds: [dosembed] })
        }
        if (reaction.emoji.name === '🔫') {
          msg.edit({ embeds: [embed] })
        }
        if (reaction.emoji.name === '🚨') {
          msg.edit({ embeds: [tresembed] })
        }
        if (reaction.emoji.name === '🛠️') {
          msg.edit({ embeds: [cuatrosembed] })
        }
      });

      collector.on('end', collected => {
        msg.delete()
      })
    });
  }
};
