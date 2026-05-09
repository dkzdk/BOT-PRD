
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('promover')
        .setDescription('Promove um policial')
        .addUserOption(option =>
            option.setName('usuario').setDescription('Usuário').setRequired(true))
        .addRoleOption(option =>
            option.setName('cargo').setDescription('Cargo').setRequired(true)),

    async execute(interaction) {

        const membro = interaction.options.getMember('usuario');
        const cargo = interaction.options.getRole('cargo');

        await membro.roles.add(cargo);

        await interaction.reply(`✅ ${membro} promovido para ${cargo}`);
    }
};
