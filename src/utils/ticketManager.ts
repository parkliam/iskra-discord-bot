import { 
  TextChannel, 
  PermissionFlagsBits, 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle, 
  Message, 
  GuildMember,
  ChannelType
} from 'discord.js';
import { CONFIG } from '../config';

/**
 * 티켓(문의 채널) 관리 유틸리티
 */
export const TicketManager = {
  /**
   * 새로운 티켓 채널을 생성합니다.
   */
  async createTicket(member: GuildMember) {
    const guild = member.guild;
    const categoryId = CONFIG.TICKET_CATEGORY_ID;

    // 채널 생성
    const channel = await guild.channels.create({
      name: `ticket-${member.user.username}`,
      type: ChannelType.GuildText,
      parent: categoryId || undefined,
      permissionOverwrites: [
        {
          id: guild.id, // @everyone
          deny: [PermissionFlagsBits.ViewChannel],
        },
        {
          id: member.id, // 티켓 생성자
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory],
        },
        {
          id: guild.members.me!.id, // 봇 자신
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ManageChannels],
        },
      ],
    });

    // 티켓 시작 메시지 전송
    const closeButton = new ActionRowBuilder<ButtonBuilder>().addComponents(
      new ButtonBuilder()
        .setCustomId('close_ticket')
        .setLabel('문의 종료 (Close Ticket)')
        .setStyle(ButtonStyle.Danger)
    );

    await channel.send({
      content: `안녕하세요 ${member}! 문의하실 내용을 남겨주시면 관리자가 확인 후 답변 드리겠습니다.\n(Hello! Please leave your inquiry here, and an administrator will respond shortly.)`,
      components: [closeButton],
    });

    return channel;
  },

  /**
   * 티켓 채널을 삭제합니다.
   */
  async closeTicket(channel: TextChannel) {
    await channel.send('티켓을 종료합니다. 잠시 후 채널이 삭제됩니다...\n(Closing ticket. This channel will be deleted shortly...)');
    setTimeout(async () => {
      try {
        await channel.delete();
      } catch (error) {
        console.error('❌ Failed to delete ticket channel:', error);
      }
    }, 5000);
  }
};
