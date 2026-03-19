import { Client, GatewayIntentBits, Events } from 'discord.js';
import { CONFIG } from './config';
import { handleReady } from './events/ready';
import { handleMessageCreate } from './events/messageCreate';
import { handleInteractionCreate } from './events/interactionCreate';
import { handleGuildMemberAdd } from './events/guildMemberAdd';

/**
 * 봇 엔트리 포인트
 * 디스코드 클라이언트를 초기화하고 이벤트를 연결합니다.
 */
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

// 이벤트 리스너 등록
client.once(Events.ClientReady, () => handleReady(client));
client.on(Events.MessageCreate, (message) => handleMessageCreate(message));
client.on(Events.InteractionCreate, (interaction) => handleInteractionCreate(interaction));
client.on(Events.GuildMemberAdd, (member) => handleGuildMemberAdd(member));

// 예외 처리
process.on('unhandledRejection', (error) => {
  console.error('❌ Unhandled promise rejection:', error);
});

// 로그인
client.login(CONFIG.DISCORD_TOKEN).catch((error) => {
  console.error('❌ Login failed:', error);
  process.exit(1);
});
