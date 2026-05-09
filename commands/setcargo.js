
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setcargo')
        .setDescription('Define um cargo')
        .addUserOption(option =>
            option.setName('usuario').setDescription('Usuário').setRequired(true))
        .addRoleOption(option =>
            option.setName('cargo').setDescription('Cargo').setRequired(true)),

    async execute(interaction) {

        const membro = interaction.options.getMember('usuario');
        const cargo = interaction.options.getRole('cargo');

        await membro.roles.set([cargo.id]);

        await interaction.reply(`✅ Cargo atualizado para ${cargo}`);
    }
};
