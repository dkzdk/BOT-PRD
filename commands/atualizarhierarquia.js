
const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('atualizarhierarquia')
        .setDescription('Atualiza painel da hierarquia'),

    async execute(interaction, client, config) {

        const canal = interaction.guild.channels.cache.get(config.hierarchyChannelId);

        const embed = new EmbedBuilder()
            .setTitle('🎖️ Hierarquia Oficial PRD/PRF')
            .setDescription('Atualização automática da hierarquia militar')
            .setColor('DarkBlue');

        for (const [nome, id] of Object.entries(config.roles)) {

            const role = interaction.guild.roles.cache.get(id);

            embed.addFields({
                name: nome,
                value: role ? `${role} • ${role.members.size} membros` : 'Cargo não encontrado'
            });
        }

        let mensagem;

        if (config.hierarchyMessageId) {

            try {
                mensagem = await canal.messages.fetch(config.hierarchyMessageId);
                await mensagem.edit({ embeds: [embed] });

            } catch {
                mensagem = await canal.send({ embeds: [embed] });
            }

        } else {
            mensagem = await canal.send({ embeds: [embed] });
        }

        config.hierarchyMessageId = mensagem.id;

        fs.writeFileSync('./config.json', JSON.stringify(config, null, 2));

        await interaction.reply({
            content: '✅ Hierarquia atualizada com sucesso.',
            ephemeral: true
        });
    }
};
