import { Client } from 'discord.js';
import fs from 'fs';
import path from 'path';
import { CONFIG } from '../config';
import { REGEX_PATTERNS } from './regexPatterns';

const LOG_FILE = path.join(__dirname, '../../weekly_stats.json');

interface WeeklyStats {
  totalMessages: number;
  moderationCount: {
    ban: number;
    timeout: number;
  };
  sentiment: {
    pos: number;
    neg: number;
  };
  topics: {
    [key: string]: number;
  };
  startDate: string;
}

const initialStats: WeeklyStats = {
  totalMessages: 0,
  moderationCount: {
    ban: 0,
    timeout: 0,
  },
  sentiment: {
    pos: 0,
    neg: 0,
  },
  topics: {
    LAUNCHPAD: 0,
    DEX: 0,
    WALLET: 0,
    TECHNICAL: 0,
    TOKENOMICS: 0,
  },
  startDate: new Date().toISOString(),
};

/**
 * 주간 통계 및 질적 분석 서비스
 */
export const ReportService = {
  getStats(): WeeklyStats {
    if (!fs.existsSync(LOG_FILE)) {
      this.saveStats(initialStats);
      return initialStats;
    }
    const data = fs.readFileSync(LOG_FILE, 'utf-8');
    try {
      const stats = JSON.parse(data);
      // 필드 누락 방지 (마이그레이션)
      return { ...initialStats, ...stats };
    } catch (e) {
      return initialStats;
    }
  },

  saveStats(stats: WeeklyStats) {
    fs.writeFileSync(LOG_FILE, JSON.stringify(stats, null, 2));
  },

  recordMessage(content: string) {
    const stats = this.getStats();
    stats.totalMessages++;

    // 감정 분석
    if (REGEX_PATTERNS.SENTIMENT_POS.test(content)) stats.sentiment.pos++;
    if (REGEX_PATTERNS.SENTIMENT_NEG.test(content)) stats.sentiment.neg++;

    // 주제 분석
    if (REGEX_PATTERNS.TOPICS.LAUNCHPAD.test(content)) stats.topics.LAUNCHPAD++;
    if (REGEX_PATTERNS.TOPICS.DEX.test(content)) stats.topics.DEX++;
    if (REGEX_PATTERNS.TOPICS.WALLET.test(content)) stats.topics.WALLET++;
    if (REGEX_PATTERNS.TOPICS.TECHNICAL.test(content)) stats.topics.TECHNICAL++;
    if (REGEX_PATTERNS.TOPICS.TOKENOMICS.test(content)) stats.topics.TOKENOMICS++;

    this.saveStats(stats);
  },

  recordModeration(type: 'ban' | 'timeout') {
    const stats = this.getStats();
    stats.moderationCount[type]++;
    this.saveStats(stats);
  },

  async generateAndSendReport(client: Client) {
    const stats = this.getStats();
    const recipientId = CONFIG.REPORT_RECIPIENT_ID;

    if (!recipientId) return;

    // 분석 로직
    const posRatio = stats.sentiment.pos / (stats.sentiment.pos + stats.sentiment.neg || 1);
    const topTopic = Object.entries(stats.topics).sort((a, b) => b[1] - a[1])[0][0];
    
    const mood = posRatio > 0.6 ? '매우 긍정적이고 활기찬' : (posRatio < 0.4 ? '다소 우려와 질문이 많은' : '안정적이고 중립적인');
    const topicDesc = {
      LAUNCHPAD: '런치패드와 다음 프로젝트 런칭',
      DEX: 'DEX 스왑 및 유동성 공급',
      WALLET: '지갑 보안 및 사용 편의성',
      TECHNICAL: '기술적 업데이트와 개발 속도',
      TOKENOMICS: '토큰 이코노미와 시장 가치',
    }[topTopic as keyof typeof stats.topics] || '전반적인 프로젝트 진행';

    const report = [
      `📊 **Weekly Community Insight (${new Date(stats.startDate).toLocaleDateString()} ~ ${new Date().toLocaleDateString()})**`,
      `1. **전반적 분위기**: 이번 주 커뮤니티는 **${mood}** 분위기를 보였습니다. (긍정 키워드 ${stats.sentiment.pos}건 vs 우려 키워드 ${stats.sentiment.neg}건)`,
      `2. **최대 관심사**: 가장 많이 언급된 주제는 **'${topicDesc}'** 관련 내용으로, 멤버들의 이목이 집중되었습니다.`,
      `3. **여론 분석**: 프로젝트에 대해 ${posRatio > 0.5 ? '신뢰와 응원의 목소리가 높았으며' : '신중한 접근과 구체적인 답변을 원하는'} 경향이 뚜렷했습니다.`,
      `4. **커뮤니티 건강**: 총 ${stats.totalMessages}건의 대화 중 ${stats.moderationCount.ban + stats.moderationCount.timeout}건의 부적절한 시도가 차단되어 청정한 환경이 유지되었습니다.`,
      `5. **제언**: 다음 주에는 **${topicDesc}**에 대한 공식 업데이트나 Q&A를 통해 유저들의 궁금증을 해소해 주는 것이 좋을 것 같습니다.`,
    ].join('\n');

    try {
      const user = await client.users.fetch(recipientId);
      if (user) {
        await user.send(report);
        console.log(`📡 Analytical weekly report sent to ${user.tag}.`);
        this.saveStats({ ...initialStats, startDate: new Date().toISOString() });
      }
    } catch (error) {
      console.error('❌ Failed to send analytical report:', error);
    }
  }
};
