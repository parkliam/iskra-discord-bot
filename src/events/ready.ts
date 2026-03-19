import { Client, TextChannel } from 'discord.js';
import cron from 'node-cron';
import { CONFIG } from '../config';
import { ReportService } from '../utils/reportService';

/**
 * 봇 준비 이벤트 핸들러
 * 시스템 초기화 및 정기적인 생존 시그널(Heartbeat) 스케줄링을 수행합니다.
 */
export const handleReady = (client: Client) => {
  console.log(`✅ Logged in as ${client.user?.tag}! Passive Mode Activated.`);

  /*
  // 3. 자동 생존 시그널 (Automated Heartbeat)
  // 테스트를 위해 '매 1분' 주기로 설정 (실제 운영 시에는 매주 금요일 오후 6시: '0 18 * * 5')
  cron.schedule('* * * * *', async () => {
    try {
      const channel = await client.channels.fetch(CONFIG.ANNOUNCEMENT_CHANNEL_ID);
      
      if (channel && channel instanceof TextChannel) {
        await channel.send("🛠️ [Weekly Dev Report] 팀은 현재 v2 컨트랙트 최적화를 진행 중이며 이번 주 깃허브 메인 브랜치에 코드가 병합되었습니다.");
        console.log('📡 Heartbeat message sent to announcement channel.');
      } else {
        console.warn('⚠️ Announcement channel not found or is not a text channel.');
      }
    } catch (error) {
      console.error('❌ Failed to send heartbeat message:', error);
    }
  });

  console.log('📅 Heartbeat scheduler started (Every 1 minute).');
  */

  // 4. 주간 커뮤니티 보고서 스케줄링 (매주 월요일 오전 9시)
  cron.schedule('0 9 * * 1', async () => {
    console.log('🕒 Starting weekly community report generation...');
    await ReportService.generateAndSendReport(client);
  });

  console.log('📅 Weekly report scheduler started (Every Monday at 9:00 AM).');
};
