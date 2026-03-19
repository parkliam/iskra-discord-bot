/**
 * FUD 및 스팸 감지를 위한 정규식 패턴 모음
 * 감정 배제 및 자동화를 위해 엄격하게 관리됩니다.
 */
export const REGEX_PATTERNS = {
  // 외부 링크 및 피싱 관련 키워드
  SPAM: /discord\.gg\/|free-airdrop|t\.me\/|giveaway|mint-now|official-link/i,
  
  // 프로젝트에 대한 부정적인 여론 형성 시도 키워드
  FUD: /스캠|러그풀|scam|rug|가격|dev do something|망했|exit-scam|liquidate|dump/i,

  // 피싱 사이트 및 악성 링크 감색
  PHISHING: /airdrop-claim|connect-wallet-now|exclusive-reward|pancakeswap-bonus|official-link-bonus|claim-rewards-now|verify-wallet/i,

  // 일반적인 URL 및 링크 감색
  URL: /https?:\/\/[^\s]+|www\.[^\s]+|[\w-]+\.(com|net|org|xyz|io|gov|edu|me|info|biz|co|us|kr|jp|link|online|tech|site|store|app)/i,

  // 욕설 및 인신공격 (타임아웃 대상) - 예시 패턴
  ABUSE: /바보|멍청이|시발|꺼져|fuck|shit|bastard|idiot|asshole/i,

  // 감정 분석 키워드 (긍정)
  SENTIMENT_POS: /대박|최고|믿음|신뢰|가즈아|기대|호재|좋은|우와|awesome|great|trust|moon|gem|best/i,

  // 감정 분석 키워드 (부정/우려)
  SENTIMENT_NEG: /걱정|불안|스캠|느림|의심|문제|별로|실망|왜|언제|bad|slow|why|when|scam|concern/i,

  // 주요 주제 키워드
  TOPICS: {
    LAUNCHPAD: /런치패드|launchpad|ido|igo/i,
    DEX: /덱스|dex|스왑|swap/i,
    WALLET: /지갑|wallet|여권|passport/i,
    TECHNICAL: /컨트랙트|개발|속도|최적화|contract|dev|optimize/i,
    TOKENOMICS: /토큰|발행|공급|공급량|매수|token|supply|buy/i,
  }
};
