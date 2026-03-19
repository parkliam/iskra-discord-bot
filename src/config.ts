import dotenv from 'dotenv';
dotenv.config();

/**
 * 환경변수 관리 모듈
 * 시스템 운영에 필요한 필수 설정값을 검증하고 내보냅니다.
 */
export const CONFIG = {
  DISCORD_TOKEN: process.env.DISCORD_TOKEN || '',
  ANNOUNCEMENT_CHANNEL_ID: process.env.ANNOUNCEMENT_CHANNEL_ID || '',
  TICKET_CATEGORY_ID: process.env.TICKET_CATEGORY_ID || '',
  REPORT_RECIPIENT_ID: process.env.REPORT_RECIPIENT_ID || '',
};

// 필수 환경변수 누락 시 프로세스 종료
if (!CONFIG.DISCORD_TOKEN) {
  console.error('❌ ERROR: DISCORD_TOKEN is missing in .env file.');
  process.exit(1);
}

if (!CONFIG.ANNOUNCEMENT_CHANNEL_ID) {
  console.error('❌ ERROR: ANNOUNCEMENT_CHANNEL_ID is missing in .env file.');
  process.exit(1);
}

if (!CONFIG.TICKET_CATEGORY_ID) {
  console.warn('⚠️ WARNING: TICKET_CATEGORY_ID is missing. Ticket system might not work correctly.');
}
