import { Message, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { REGEX_PATTERNS } from '../utils/regexPatterns';
import { getCachedReply } from '../utils/cachedReplies';

/**
 * 메시지 생성 이벤트 핸들러
 * 스팸/FUD 필터링 및 자동 응답 기능을 담당합니다.
 */
export const handleMessageCreate = async (message: Message) => {
  // 봇 본인의 메시지나 시스템 메시지는 무시
  if (message.author.bot || !message.guild) return;

  const content = message.content;

  // 0. 관리자 명령어: !ticket-setup
  if (content === '!ticket-setup' && message.member?.permissions.has(PermissionFlagsBits.Administrator)) {
    const embed = new EmbedBuilder()
      .setTitle('📩 고객 문의 (Support Ticket)')
      .setDescription('도움이 필요하신가요? 아래 버튼을 눌러 문의 티켓을 생성해 주세요.\n(Need help? Click the button below to create a support ticket.)')
      .setColor('#5865F2');

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
      new ButtonBuilder()
        .setCustomId('open_ticket')
        .setLabel('문의하기 (Open Ticket)')
        .setStyle(ButtonStyle.Primary)
        .setEmoji('📩')
    );

    try {
      if (message.channel.isTextBased()) {
        await (message.channel as any).send({ embeds: [embed], components: [row] });
      }
      await message.delete();
    } catch (error) {
      console.error('❌ Failed to send ticket setup message:', error);
    }
    return;
  }

  // 0.1 명령어/도움말: !명령어 또는 !help
  if (content === '!명령어' || content === '!help') {
    const embed = new EmbedBuilder()
      .setTitle('🔍 ISKRA BOT 명령어 & 키워드 안내')
      .setDescription('봇이 반응하는 주요 명령어와 자동 응답 키워드 리스트입니다.')
      .addFields(
        { name: '🛠️ 관리자 명령어', value: '`!ticket-setup`: 문의 제출용 버튼 메시지 생성' },
        { name: '❓ 일반 명령어', value: '`!명령어`, `!help`: 현재 도움말 보기' },
        { name: '💡 자동 응답 키워드', value: '`안녕`, `iskra`, `launchpad`, `dex`, `market`, `bridge`, `wallet`, `isk`, `settler`, `cp`, `tier`, `roadmap`, `update` 등' },
        { name: '🌐 언어 지원', value: '한국어 질문에는 한국어로, 영어 질문에는 영어로 답변합니다.' }
      )
      .setFooter({ text: '키워드가 포함된 문장을 자유롭게 입력해 보세요!' })
      .setColor('#00FF00');

    try {
      await message.reply({ embeds: [embed] });
    } catch (error) {
      console.error('❌ Failed to send help message:', error);
    }
    return;
  }

  // 1. Zero-Cost 스팸 및 FUD 차단 시스템
  if (REGEX_PATTERNS.SPAM.test(content) || REGEX_PATTERNS.FUD.test(content)) {
    try {
      // 메시지 즉시 삭제
      await message.delete();

      // 유저에게 60초 타임아웃 부여 (감정 배제, 경고 메시지 없음)
      if (message.member && message.member.moderatable) {
        await message.member.timeout(60 * 1000, 'Passive Mode Automatic Filter: Spam/FUD Detected');
      }
    } catch (error) {
      console.error('❌ Failed to moderate message/member:', error);
    }
    return; // 필터링된 경우 추가 처리 방지
  }

  // 2. 캐싱 기반 철벽 방어 (Zero-Cost FAQ)
  const cachedResponse = getCachedReply(content);
  if (cachedResponse) {
    try {
      await message.reply(cachedResponse);
    } catch (error) {
      console.error('❌ Failed to send cached reply:', error);
    }
  }
};
