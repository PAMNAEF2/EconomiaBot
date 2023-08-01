const { maintenanceMode, checkMaintenance } = require('../mantenimiento.js');

module.exports = {
	name: 'reload',
	alias: ["rld"],
	async execute(client, message, args) {
        if (checkMaintenance(message)) {
            return;
          }
      
        var di = ["488030703179530277", "658665268423163925"];
           if(!di.find(i => i == message.author.id)) return;
           const commandName = args[0];
            const command = client.commands.get(commandName);
            delete require.cache[require.resolve(`./${commandName}.js`)];
            try {
                const newCommand = require(`./${commandName}.js`);
                client.commands.set(newCommand.name, newCommand);
                message.channel.send("Comando Reseteado");
            } catch (error) {
                console.error(error);
                message.channel.send(`Vaya parece que sucedio algo inesperado \`${commandName}\`:\n\`${error.message}\``);
            }
        }
    }