import { GuildMember, TextChannel } from 'discord.js';
import { CONFIG } from '../config';

/**
 * 새 멤버 입장 이벤트 핸들러
 * 유저가 서버에 입장했을 때 영어로 환영 인사를 전송합니다.
 */
export const handleGuildMemberAdd = async (member: GuildMember) => {
  try {
    const channel = await member.guild.channels.fetch(CONFIG.ANNOUNCEMENT_CHANNEL_ID);
    
    if (channel && channel instanceof TextChannel) {
      await channel.send(`Welcome to the server, **${member.user.tag}**! 🚀 We're thrilled to have you here. Feel free to explore and ask any questions in the community channels!`);
      console.log(`📡 Welcome message sent to ${member.user.tag} in announcement channel.`);
    } else {
      console.warn('⚠️ Announcement channel not found or is not a text channel for welcome message.');
    }
  } catch (error) {
    console.error('❌ Failed to send welcome message:', error);
  }
};
