import { Interaction, GuildMember, TextChannel } from 'discord.js';
import { TicketManager } from '../utils/ticketManager';

/**
 * 인터랙션(버튼 클릭 등) 핸들러
 */
export const handleInteractionCreate = async (interaction: Interaction) => {
  if (!interaction.isButton()) return;

  const { customId, member, channel } = interaction;

  if (customId === 'open_ticket') {
    await interaction.deferReply({ ephemeral: true });
    try {
      const ticketChannel = await TicketManager.createTicket(member as GuildMember);
      await interaction.editReply({
        content: `티켓이 생성되었습니다: ${ticketChannel}\n(Ticket created: ${ticketChannel})`,
      });
    } catch (error) {
      console.error('❌ Ticket creation failed:', error);
      await interaction.editReply({
        content: '티켓 생성 중 오류가 발생했습니다. 카테고리 설정 등을 확인해 주세요.\n(An error occurred while creating the ticket. Please check the category settings.)',
      });
    }
  }

  if (customId === 'close_ticket') {
    if (channel instanceof TextChannel) {
      await interaction.reply('티켓 종료 요청을 확인했습니다.\n(Ticket closure requested.)');
      await TicketManager.closeTicket(channel);
    }
  }
};
