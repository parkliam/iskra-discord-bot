/**
 * 지능형 FAQ 시스템: 다중 키워드 및 언어별 개별 답변 지원
 */
export const KNOWLEDGE_BASE = [
  {
    keywords: ["안녕", "반가워", "하이", "hello", "hi"],
    ko: "반갑습니다! ISKRA 커뮤니티에 오신 것을 환영합니다. 무엇을 도와드릴까요?",
    en: "Welcome! Glad to have you here in the ISKRA community. How can we help you today?"
  },
  {
    keywords: ["iskra", "이스크라", "platform", "플랫폼"],
    ko: "ISKRA는 블록체인 게임의 미래를 여는 허브로, 유저와 개발자 중심의 'Play-and-Earn' 생태계를 지향합니다. LINE, Disney 등 출신의 전문가들이 이끄는 프로젝트입니다.",
    en: "ISKRA is a blockchain gaming hub pursuing a 'Play-and-Earn' ecosystem centered on users and developers, led by veterans from LINE, Disney, and more."
  },
  {
    keywords: ["launchpad", "런치패드", "initial offering", "ido", "igo"],
    ko: "ISKRA Launchpad는 웹3 게임 프로젝트의 성공적인 런칭을 돕는 가속기입니다. 기존의 Lock-up 문제를 해결한 'Iskra Launchpad 2.0'을 통해 유저와 스튜디오 모두에게 최적의 경험을 제공합니다.",
    en: "Iskra Launchpad is an accelerator for Web3 gaming projects. It redefines Initial Offerings with Launchpad 2.0, solving the lock-up dilemma."
  },
  {
    keywords: ["dex", "덱스", "swap", "스왑", "exchange", "거래소"],
    ko: "Iskra DEX는 게임 토큰과 $ISK 간의 거래를 지원하는 탈중앙화 거래소입니다. 유저는 원활하게 자산을 교환하거나 유동성을 공급하고 보상을 받을 수 있습니다.",
    en: "Iskra DEX is an AMM-based decentralized exchange where game tokens and $ISK can be traded. Users can swap assets or provide liquidity to earn rewards."
  },
  {
    keywords: ["market", "마켓", "nft", "nftmarketplace"],
    ko: "Iskra NFT Marketplace는 게임 아이템과 캐릭터를 거래하는 곳입니다. 1차 마켓(스튜디오 판매)과 2차 마켓(유저 간 거래)으로 구성되어 있습니다.",
    en: "The NFT Marketplace features a Primary Market for initial NFT offerings and a Secondary Market for user-to-user trading."
  },
  {
    keywords: ["bridge", "브리지", "chain", "허브", "hub"],
    ko: "Iskra Bridge는 이스크라 허브 체인과 외부 메인넷(Ethereum, Klaytn 등)을 연결하여 자유로운 자산 이동을 가능하게 하는 핵심 인프라입니다.",
    en: "Iskra Bridge connects the Iskra Hub Chain, game chains, and external blockchains for frictionless asset transfers."
  },
  {
    keywords: ["wallet", "지갑", "passport", "여권"],
    ko: "Iskra Wallet은 우리 생태계의 여권과 같습니다. 자산 관리부터 스테이킹, 거버넌스 투표까지 모든 서비스를 한곳에서 이용할 수 있는 게이트웨이입니다.",
    en: "Iskra Wallet is your passport to the community, serving as the gateway to manage assets, staking, and participation in governance."
  },
  {
    keywords: ["isk", "토큰", "token", "currency"],
    ko: "$ISK는 이스크라 생태계의 핵심 통화이자 거버넌스 토큰입니다. 플랫폼 내 결제 및 거버넌스 제안과 투표에 사용됩니다.",
    en: "$ISK is the native utility and governance token used for payments and ecosystem decisions through the Iskra DAO."
  },
  {
    keywords: ["settler", "snft", "세틀러", "node", "노드"],
    ko: "Settler NFT(SNFT)는 이스크라 네트워크의 노드 운영 권한을 나타냅니다. 홀더는 노드 운영에 기여하고 $ISK 보상과 기여도 점수(CP)를 획득합니다.",
    en: "Settler NFT grants the right to operate a node on the platform. Holders earn $ISK rewards and CPs for their network contribution."
  },
  {
    keywords: ["cp", "기여도", "기여 점수", "contribution"],
    ko: "Contribution Point(CP)는 플랫폼 성장에 기여한 정도를 나타내는 지표입니다. 서비스 이용, 스테이킹 등을 통해 획득하며 커뮤니티 티어 결정의 기준이 됩니다.",
    en: "CP reflects your platform contribution. It's earned through activity and determines your community tier and rewards."
  },
  {
    keywords: ["tier", "티어", "등급", "ranking", "rank"],
    ko: "커뮤니티 티어 시스템은 누적 CP에 따라 Iron부터 Diamond까지 5개 등급으로 나뉩니다. 등급이 높을수록 플랫폼 수수료 공유 등 더 많은 보상을 받습니다.",
    en: "The Tier System ranks members from Iron to Diamond based on CP. Higher tiers receive greater rewards, including a share of platform fees."
  },
  {
    keywords: ["decentralization", "탈중앙화", "로드맵", "roadmap", "진화"],
    ko: "ISKRA는 3단계를 거치며 완전한 커뮤니티 소유 플랫폼으로 진화합니다. 로드맵 v1.2에 따라 운영되며 최종적으로 거버넌스에 의해 자율 운영될 계획입니다.",
    en: "ISKRA evolves into a community-owned platform over three phases. Following roadmap v1.2, it will eventually achieve full autonomous governance."
  },
  {
    keywords: ["update", "업데이트", "dev", "개발팀"],
    ko: "현재 팀은 백서 로드맵 v1.2에 따라 컨트랙트 최적화 및 생태계 확장에 집중하고 있습니다. 최신 현황은 공식 공지 채널을 확인해 주세요.",
    en: "The team is focusing on contract optimization and ecosystem expansion per roadmap v1.2. Check official channels for latest updates."
  }
];

/**
 * 입력된 메시지에서 FAQ 키워드를 찾아 언어에 부합하는 답변을 반환합니다.
 */
export const getCachedReply = (content: string): string | null => {
  const lowerContent = content.toLowerCase();
  
  // 한국어 포함 여부 확인 (한글 범위: AC00-D7A3)
  const isKorean = /[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(content);
  
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some(keyword => lowerContent.includes(keyword))) {
      return isKorean ? entry.ko : entry.en;
    }
  }
  return null;
};
