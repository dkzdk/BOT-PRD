
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('hierarquia')
        .setDescription('Mostra hierarquia militar'),

    async execute(interaction, client, config) {

        const embed = new EmbedBuilder()
            .setTitle('🎖️ Hierarquia Militar')
            .setColor('Blue');

        for (const [nome, id] of Object.entries(config.roles)) {

            const role = interaction.guild.roles.cache.get(id);

            embed.addFields({
                name: nome,
                value: role ? `${role} • ${role.members.size} membros` : 'Cargo não encontrado'
            });
        }

        await interaction.reply({ embeds: [embed] });
    }
};
