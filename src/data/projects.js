export const projects = [
  {
    id: 1,
    title: "PIECE",
    subtitle: "문화생활 한 조각을 제공하는 서비스",
    description: "영수증 정보의 영화티켓들은 시간이 지나 명작가 사라짐. Chat GPT, DALL·E 등을 해 나만의 티켓 이미지를 만들어 기록하고 공유함으로써 문화생활의 마지막 조각(Piece)을 제공고자 함",
    period: "2024.04 - 2024.05",
    teamSize: "6명 팀프로젝트",
    role: "Backend, Frontend, Infrastructure",
    features: [
      "문화생활 정보 관리",
      "소비통계 시각화", 
      "다양한 집계 기능",
      "실시간 채팅 기능"
    ],
    techStack: {
      backend: ["Java", "Spring Boot", "JPA", "MySQL"],
      frontend: ["JavaScript", "Vue.js", "Chart.js"],
      infrastructure: ["AWS EC2", "S3", "Route 53", "CloudFront", "Docker", "Jenkins", "GitLab", "NginX"]
    },
    image: "https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=PIECE",
    github: "https://github.com/piece",
    demo: null
  },
  {
    id: 2,
    title: "JOBIS",
    subtitle: "맞춤형 기업 추천 서비스",
    description: "사용자에게 기존의 대기업 및 상위 기업 이외에도 경영이 안정적인 기업들을 재무제표를 통해 5가지 지표로 분류하고 해당 지표를 기반으로 사용자의 선호도에 맞춰 추천하고 저장",
    period: "2024.03 - 2024.04",
    teamSize: "6명 팀프로젝트", 
    role: "Backend, Data Engineering",
    features: [
      "기업 월드컵을 통한 선호도 수집",
      "재무제표 기반 기업 분석",
      "5가지 지표를 통한 기업 분류",
      "사용자 맞춤형 기업 추천",
      "기업 강점 및 미래발전가능성 분석"
    ],
    techStack: {
      backend: ["Java", "Spring Boot", "JPA", "MySQL", "Python"],
      infrastructure: ["Docker", "Hadoop", "GitLab"]
    },
    image: "https://via.placeholder.com/600x400/8B5CF6/FFFFFF?text=JOBIS",
    github: "https://github.com/jobis",
    demo: null
  },
  {
    id: 3,
    title: "모꼬지",
    subtitle: "WebRTC 기반 온라인 화상채팅 게임",
    description: "OpenVidu를 활용한 화상기능을 통해 채팅으로 제시어를 맞히는 '몸으로 말해요' 게임 구현",
    period: "2024.01 - 2024.02",
    teamSize: "5명 팀프로젝트",
    role: "Backend",
    features: [
      "비회원 게임 참여 가능",
      "멀티룸 구조의 게임 대기방",
      "WebRTC 기반 실시간 화상채팅",
      "실시간 채팅을 통한 정답 맞히기"
    ],
    techStack: {
      backend: ["Java", "Spring Boot", "JPA", "MyBatis", "MySQL", "OAuth2", "Spring Security", "JWT"],
      infrastructure: ["Gerrit", "GitLab"]
    },
    image: "https://via.placeholder.com/600x400/10B981/FFFFFF?text=모꼬지",
    github: "https://github.com/mokoji",
    demo: null
  }
];