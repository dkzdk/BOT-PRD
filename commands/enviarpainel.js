
const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    StringSelectMenuBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('enviarpainel')
        .setDescription('Envia painel de tickets'),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setTitle('🎫 Central de Tickets')
            .setDescription('Selecione uma categoria abaixo')
            .setColor('Green');

        const row = new ActionRowBuilder().addComponents(

            new StringSelectMenuBuilder()
                .setCustomId('ticket_menu')
                .setPlaceholder('Escolha uma categoria')
                .addOptions([
                    {
                        label: 'Suporte Geral',
                        value: 'Suporte Geral'
                    },
                    {
                        label: 'Denúncia',
                        value: 'Denúncia'
                    },
                    {
                        label: 'Solicitar promoção',
                        value: 'Solicitar promoção'
                    }
                ])
        );

        await interaction.channel.send({
            embeds: [embed],
            components: [row]
        });

        await interaction.reply({
            content: '✅ Painel enviado.',
            ephemeral: true
        });
    }
};
