
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rebaixar')
        .setDescription('Rebaixa um policial')
        .addUserOption(option =>
            option.setName('usuario').setDescription('Usuário').setRequired(true))
        .addRoleOption(option =>
            option.setName('cargo').setDescription('Cargo').setRequired(true)),

    async execute(interaction) {

        const membro = interaction.options.getMember('usuario');
        const cargo = interaction.options.getRole('cargo');

        await membro.roles.remove(cargo);

        await interaction.reply(`✅ ${cargo} removido de ${membro}`);
    }
};
