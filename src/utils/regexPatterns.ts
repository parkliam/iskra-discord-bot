/**
 * FUD 및 스팸 감지를 위한 정규식 패턴 모음
 * 감정 배제 및 자동화를 위해 엄격하게 관리됩니다.
 */
export const REGEX_PATTERNS = {
  // 외부 링크 및 피싱 관련 키워드
  SPAM: /discord\.gg\/|free-airdrop|t\.me\/|giveaway|mint-now|official-link/i,
  
  // 프로젝트에 대한 부정적인 여론 형성 시도 키워드
  FUD: /스캠|러그풀|scam|rug|가격|dev do something|망했|exit-scam|liquidate|dump/i,
};
