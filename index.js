const { Client, GatewayIntentBits, PermissionFlagsBits } = require('discord.js');
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});

const prefix = '=';

client.once('ready', () => {
    console.log(`Connecté en tant que ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // Vérifie que l'utilisateur est dans un salon vocal
    const voiceChannel = message.member.voice.channel;
    if (!voiceChannel) return message.reply("Tu dois être dans un salon vocal pour utiliser cette commande.");

    if (command === 'pv') {
        try {
            await voiceChannel.permissionOverwrites.set([
                {
                    id: message.guild.roles.everyone.id,
                    deny: [PermissionFlagsBits.Connect],
                },
                {
                    id: message.member.id,
                    allow: [PermissionFlagsBits.Connect, PermissionFlagsBits.ManageChannels],
                },
            ]);
            message.reply(`Salon vocal rendu privé !`);
        } catch (err) {
            console.error(err);
            message.reply("Impossible de rendre le salon privé !");
        }
    }

    if (command === 'unpv') {
        try {
            await voiceChannel.permissionOverwrites.set([
                {
                    id: message.guild.roles.everyone.id,
                    allow: [PermissionFlagsBits.Connect],
                },
            ]);
            message.reply(`Salon vocal rendu public !`);
        } catch (err) {
            console.error(err);
            message.reply("Impossible de rendre le salon public !");
        }
    }
});

client.login('');
