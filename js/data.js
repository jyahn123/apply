// ===== 전국 상급종합병원 방사선사 채용 데이터 (47개) =====
// 2025년 기준 보건복지부 지정 상급종합병원 전체 목록

const hospitalColors = [
    '#2563eb','#059669','#dc2626','#7c3aed','#d97706','#0891b2',
    '#be185d','#4f46e5','#15803d','#b45309','#0369a1','#9333ea',
    '#e11d48','#0d9488','#ca8a04','#6366f1','#ea580c','#2dd4bf',
    '#a21caf','#65a30d','#0284c7','#f43f5e','#14b8a6','#eab308',
    '#8b5cf6','#f97316','#06b6d4','#db2777','#4ade80','#3b82f6',
    '#ef4444','#10b981','#f59e0b','#6d28d9','#ec4899','#22d3ee',
    '#84cc16','#f472b6','#34d399','#fbbf24','#818cf8','#fb923c',
    '#a78bfa','#38bdf8','#4bc0c0','#ff6384','#36a2eb'
];

const hospitalData = [
    // ===== 서울 =====
    {
        id: 1, name: "서울대학교병원", region: "서울",
        talent: "환자 중심의 의료 서비스를 실천하고, 창의적 사고와 자기개발을 통해 의료 발전에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","유관 경력자 우대","CT/MRI 경험자 우대","TOEIC 700 이상 우대"],
        coverLetterFormat: ["1. 지원동기 및 입사 후 포부 (500자)","2. 본인의 강점과 약점 (500자)","3. 팀워크 경험 사례 (500자)","4. 환자 안전에 대한 본인의 가치관 (500자)"],
        recruitSchedule: { start: "2026-08-01", end: "2026-08-15", announce: "2026-08-25" },
        status: "upcoming", applyUrl: "https://www.snuh.org/global/recruit.do"
    },
    {
        id: 2, name: "연세대학교 세브란스병원", region: "서울",
        talent: "기독교 정신을 바탕으로 사랑과 봉사를 실천하며, 전문성과 창의성으로 의료 혁신을 이끄는 인재",
        preferences: ["방사선사 면허 소지자","석사 이상 우대","연구 실적 보유자 우대","외국어 능통자 우대"],
        coverLetterFormat: ["1. 성장과정 (600자)","2. 지원동기 (600자)","3. 직무 관련 역량 및 경험 (600자)","4. 입사 후 포부 (400자)"],
        recruitSchedule: { start: "2026-09-01", end: "2026-09-20", announce: "2026-10-05" },
        status: "upcoming", applyUrl: "https://sev.severance.healthcare/sev/job/recruit.do"
    },
    {
        id: 3, name: "삼성서울병원", region: "서울",
        talent: "인류의 건강과 생명을 소중히 여기며, 최고의 전문성과 열정으로 의료 서비스를 제공하는 인재",
        preferences: ["방사선사 면허 소지자","관련 학과 졸업(예정)자","인턴십 경험자 우대","컴퓨터 활용 능력 우수자"],
        coverLetterFormat: ["1. 삼성서울병원 지원동기 (500자)","2. 직무역량 및 전문성 (500자)","3. 도전정신 및 성취경험 (500자)","4. 협업 및 소통 능력 (500자)"],
        recruitSchedule: { start: "2026-07-15", end: "2026-07-31", announce: "2026-08-10" },
        status: "closed", applyUrl: "https://www.samsunghospital.com/home/recruit/main.do"
    },
    {
        id: 4, name: "서울아산병원", region: "서울",
        talent: "생명 존중의 가치를 실천하고, 끊임없는 자기혁신으로 최상의 의료서비스를 추구하는 인재",
        preferences: ["방사선사 면허 소지자","경력 2년 이상 우대","특수촬영 경험자 우대","야간/교대 근무 가능자"],
        coverLetterFormat: ["1. 지원동기 및 포부 (600자)","2. 직무 전문성 (600자)","3. 대인관계 및 협업 (500자)","4. 윤리의식 및 환자 안전 (500자)"],
        recruitSchedule: { start: "2026-10-01", end: "2026-10-15", announce: "2026-10-30" },
        status: "upcoming", applyUrl: "https://recruit.amc.seoul.kr/"
    },
    {
        id: 5, name: "고려대학교 안암병원", region: "서울",
        talent: "인본주의 정신으로 환자를 섬기며, 학문적 탐구와 사회적 책임을 다하는 의료 전문 인재",
        preferences: ["방사선사 면허 소지자","신규/경력 모두 지원 가능","관련 자격증 보유자 우대"],
        coverLetterFormat: ["1. 자기소개 및 성장과정 (500자)","2. 지원동기 (500자)","3. 역량 및 경험 (500자)","4. 입사 후 계획 (400자)"],
        recruitSchedule: { start: "2026-08-20", end: "2026-09-05", announce: "2026-09-15" },
        status: "upcoming", applyUrl: "https://recruit.kumc.or.kr/"
    },
    {
        id: 6, name: "고려대학교 구로병원", region: "서울",
        talent: "환자 중심의 따뜻한 의료를 실천하고, 지역사회 건강 증진에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","경력자 우대","3교대 가능자"],
        coverLetterFormat: ["1. 지원동기 및 본원 선택 이유 (600자)","2. 직무 관련 역량과 경험 (600자)","3. 조직 적응력 및 대인관계 (500자)","4. 입사 후 목표 (400자)"],
        recruitSchedule: { start: "2026-08-25", end: "2026-09-08", announce: "2026-09-18" },
        status: "upcoming", applyUrl: "https://recruit.kumc.or.kr/"
    },
    {
        id: 7, name: "서울성모병원 (가톨릭대)", region: "서울",
        talent: "가톨릭 정신으로 생명을 존중하고, 전인적 의료를 실천하는 인재",
        preferences: ["방사선사 면허 소지자","가톨릭 정신 이해자 우대","신규 가능"],
        coverLetterFormat: ["1. 성장과정 및 가치관 (600자)","2. 지원동기와 직업관 (500자)","3. 직무 수행 계획 (600자)","4. 사회봉사 경험 (400자)"],
        recruitSchedule: { start: "2026-09-10", end: "2026-09-25", announce: "2026-10-10" },
        status: "upcoming", applyUrl: "https://www.cmcseoul.or.kr/"
    },
    {
        id: 8, name: "강남세브란스병원", region: "서울",
        talent: "기독교 정신을 바탕으로 첨단 의료와 따뜻한 돌봄을 실천하는 인재",
        preferences: ["방사선사 면허 소지자","영상의학 경력자 우대","외국어 가능자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 (600자)","3. 팀워크 경험 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-05", end: "2026-09-18", announce: "2026-10-01" },
        status: "upcoming", applyUrl: "https://gs.severance.healthcare/"
    },
    {
        id: 9, name: "한양대학교병원", region: "서울",
        talent: "사랑의 실천으로 인류의 건강과 행복에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","신규/경력 가능","한양대 졸업생 우대"],
        coverLetterFormat: ["1. 자기소개 (500자)","2. 지원동기 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-10", end: "2026-08-25", announce: "2026-09-05" },
        status: "upcoming", applyUrl: "https://www.hyumc.com/"
    },
    {
        id: 10, name: "중앙대학교병원", region: "서울",
        talent: "의와 참의 정신으로 환자에게 최선의 의료를 제공하는 인재",
        preferences: ["방사선사 면허 소지자","경력자 우대","서울 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 직무역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-15", end: "2026-10-30", announce: "2026-11-10" },
        status: "upcoming", applyUrl: "https://ch.caumc.or.kr/"
    },
    {
        id: 11, name: "경희대학교병원", region: "서울",
        talent: "문화세계 창조의 이념으로 학문과 봉사를 겸비한 의료 인재",
        preferences: ["방사선사 면허 소지자","한의학 협진 이해자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 (500자)","3. 성장과정 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-15", end: "2026-09-30", announce: "2026-10-15" },
        status: "upcoming", applyUrl: "https://www.khmc.or.kr/"
    },
    {
        id: 12, name: "이화여자대학교 목동병원", region: "서울",
        talent: "진선미의 가치를 추구하며, 환자 중심의 의료를 실천하는 인재",
        preferences: ["방사선사 면허 소지자","여성 우대 아님(공개채용)","신규 가능"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-05", end: "2026-10-20", announce: "2026-11-01" },
        status: "upcoming", applyUrl: "https://seoul.eumc.ac.kr/"
    },
    {
        id: 13, name: "건국대학교병원", region: "서울",
        talent: "성실·신의·진취의 건학이념으로 환자와 지역사회에 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","경력자 우대","건국대 졸업생 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 경험 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-11-01", end: "2026-11-15", announce: "2026-11-25" },
        status: "upcoming", applyUrl: "https://www.kuh.ac.kr/"
    },
    {
        id: 14, name: "서울보훈병원 (중앙보훈병원)", region: "서울",
        talent: "국가유공자에 대한 예우와 보훈의료 발전에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","국가유공자 자녀 우대","공무원 채용 형태"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 (500자)","3. 공직관 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-07-20", end: "2026-08-05", announce: "2026-08-20" },
        status: "upcoming", applyUrl: "https://www.bohun.or.kr/"
    },
    // ===== 경기/인천 =====
    {
        id: 15, name: "분당서울대학교병원", region: "경기",
        talent: "서울대병원의 전통을 계승하며, 지역 의료 혁신을 선도하는 인재",
        preferences: ["방사선사 면허 소지자","경력자 우대","분당/성남 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 (600자)","3. 협업경험 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-05", end: "2026-08-20", announce: "2026-09-01" },
        status: "upcoming", applyUrl: "https://www.snubh.org/"
    },
    {
        id: 16, name: "아주대학교병원", region: "경기",
        talent: "창의적이고 진취적인 자세로 환자 중심 의료를 실현하는 인재",
        preferences: ["방사선사 면허 소지자","수원/경기 거주자 우대","3교대 가능자"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-20", end: "2026-10-05", announce: "2026-10-20" },
        status: "upcoming", applyUrl: "https://hosp.ajoumc.or.kr/"
    },
    {
        id: 17, name: "길병원 (가천대)", region: "인천",
        talent: "인천 지역 의료를 선도하며, 첨단 의료기술을 실현하는 인재",
        preferences: ["방사선사 면허 소지자","인천 거주자 우대","AI 영상 관심자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 (500자)","3. 경험 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-15", end: "2026-08-30", announce: "2026-09-10" },
        status: "upcoming", applyUrl: "https://www.gilhospital.com/"
    },
    {
        id: 18, name: "인하대학교병원", region: "인천",
        talent: "진리와 사랑의 정신으로 환자를 섬기며, 의료 기술 혁신에 앞장서는 인재",
        preferences: ["방사선사 면허 소지자","인천/경기 거주자 우대","신규 가능"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-25", end: "2026-09-10", announce: "2026-09-20" },
        status: "upcoming", applyUrl: "https://www.inha.com/recruit"
    },
    {
        id: 19, name: "인제대학교 일산백병원", region: "경기",
        talent: "인간사랑의 정신으로 최선의 의료를 제공하는 인재",
        preferences: ["방사선사 면허 소지자","고양/일산 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 직무역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-10", end: "2026-10-25", announce: "2026-11-05" },
        status: "upcoming", applyUrl: "https://www.paik.ac.kr/"
    },
    // ===== 부산/울산/경남 =====
    {
        id: 20, name: "부산대학교병원", region: "부산",
        talent: "지역사회 의료 발전에 기여하며, 환자 안전과 의료 품질 향상에 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","부산/경남 거주자 우대","경력자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 성장과정 (500자)","3. 직무경험 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-10", end: "2026-09-25", announce: "2026-10-10" },
        status: "upcoming", applyUrl: "https://www.pnuh.or.kr/pnuh/intro/recruit.do"
    },
    {
        id: 21, name: "양산부산대학교병원", region: "경남",
        talent: "경남 지역 의료 발전의 중심으로, 중증질환 진료에 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","양산/경남 거주자 우대","응급영상 경험자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-15", end: "2026-09-30", announce: "2026-10-15" },
        status: "upcoming", applyUrl: "https://www.pnuyh.or.kr/"
    },
    {
        id: 22, name: "인제대학교 부산백병원", region: "부산",
        talent: "인간사랑 정신으로 지역민의 건강을 책임지는 인재",
        preferences: ["방사선사 면허 소지자","부산 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-20", end: "2026-11-05", announce: "2026-11-15" },
        status: "upcoming", applyUrl: "https://www.paik.ac.kr/"
    },
    {
        id: 23, name: "동아대학교병원", region: "부산",
        talent: "진리·자유·봉사의 정신으로 지역 의료에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","부산 거주자 우대","신규 가능"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-11-10", end: "2026-11-25", announce: "2026-12-05" },
        status: "upcoming", applyUrl: "https://www.damc.or.kr/"
    },
    {
        id: 24, name: "고신대학교 복음병원", region: "부산",
        talent: "기독교 복음 정신으로 생명을 존중하고 섬기는 인재",
        preferences: ["방사선사 면허 소지자","기독교 정신 이해자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-05", end: "2026-10-20", announce: "2026-11-01" },
        status: "upcoming", applyUrl: "https://www.kosinmed.or.kr/"
    },
    {
        id: 25, name: "울산대학교병원", region: "울산",
        talent: "의료 기술 혁신과 환자 만족을 최우선으로 여기는 전문적이고 헌신적인 인재",
        preferences: ["방사선사 면허 소지자","울산/경남 거주자 우대","3교대 가능자"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 (600자)","3. 가치관 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-20", end: "2026-10-05", announce: "2026-10-20" },
        status: "upcoming", applyUrl: "https://www.uuh.ulsan.kr/uuh/recruit.do"
    },
    {
        id: 26, name: "경상국립대학교병원", region: "경남",
        talent: "경남 지역 공공의료를 선도하며, 환자 중심 의료를 실천하는 인재",
        preferences: ["방사선사 면허 소지자","진주/경남 거주자 우대","공공의료 관심자"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-20", end: "2026-09-05", announce: "2026-09-15" },
        status: "upcoming", applyUrl: "https://www.gnuh.co.kr/"
    },
    // ===== 대구/경북 =====
    {
        id: 27, name: "경북대학교병원", region: "대구",
        talent: "의학 발전과 지역 의료 수준 향상에 기여하며, 성실하고 책임감 있는 인재",
        preferences: ["방사선사 면허 소지자","대구/경북 거주자 우대","신규 가능"],
        coverLetterFormat: ["1. 지원동기 (400자)","2. 장단점 (400자)","3. 실습경험 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-10", end: "2026-08-25", announce: "2026-09-05" },
        status: "upcoming", applyUrl: "https://www.knuh.kr/page/recruit"
    },
    {
        id: 28, name: "계명대학교 동산병원", region: "대구",
        talent: "기독교 정신으로 지역 의료를 선도하며 환자를 섬기는 인재",
        preferences: ["방사선사 면허 소지자","대구 거주자 우대","경력자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-25", end: "2026-10-10", announce: "2026-10-25" },
        status: "upcoming", applyUrl: "https://www.dsmc.or.kr/"
    },
    {
        id: 29, name: "영남대학교병원", region: "대구",
        talent: "진리·자유·봉사 정신으로 대구경북 의료 발전에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","대구/경북 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-15", end: "2026-10-30", announce: "2026-11-10" },
        status: "upcoming", applyUrl: "https://www.yumc.ac.kr/"
    },
    {
        id: 30, name: "칠곡경북대학교병원", region: "대구",
        talent: "첨단 의료와 연구를 통해 경북권 의료 발전에 이바지하는 인재",
        preferences: ["방사선사 면허 소지자","대구 거주자 우대","신규/경력 가능"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-15", end: "2026-08-30", announce: "2026-09-10" },
        status: "upcoming", applyUrl: "https://www.knuch.kr/"
    },
    // ===== 대전/충청 =====
    {
        id: 31, name: "충남대학교병원", region: "대전",
        talent: "환자 중심 의료를 실천하며, 지역 의료 발전에 기여하는 성실하고 창의적인 인재",
        preferences: ["방사선사 면허 소지자","대전/충남 거주자 우대","컴퓨터 활용 능력자 우대"],
        coverLetterFormat: ["1. 자기소개 (500자)","2. 지원동기 (500자)","3. 특기사항 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-15", end: "2026-09-30", announce: "2026-10-15" },
        status: "upcoming", applyUrl: "https://www.cnuh.co.kr/cnuh/recruit/main.do"
    },
    {
        id: 32, name: "충북대학교병원", region: "충북",
        talent: "충북 지역 공공의료를 책임지며, 환자에게 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","청주/충북 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-01", end: "2026-10-15", announce: "2026-10-30" },
        status: "upcoming", applyUrl: "https://www.cbnuh.or.kr/"
    },
    {
        id: 33, name: "단국대학교병원", region: "충남",
        talent: "민족 의료 발전에 기여하며, 환자 중심의 따뜻한 의료를 실천하는 인재",
        preferences: ["방사선사 면허 소지자","천안/충남 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-11-05", end: "2026-11-20", announce: "2026-12-01" },
        status: "upcoming", applyUrl: "https://www.dkuh.co.kr/"
    },
    {
        id: 34, name: "을지대학교병원", region: "대전",
        talent: "환자 사랑을 실천하며, 의료 혁신을 추구하는 인재",
        preferences: ["방사선사 면허 소지자","대전 거주자 우대","신규 가능"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-20", end: "2026-11-05", announce: "2026-11-15" },
        status: "upcoming", applyUrl: "https://www.emc.ac.kr/"
    },
    // ===== 광주/전라 =====
    {
        id: 35, name: "전남대학교병원", region: "광주",
        talent: "호남 지역 의료를 선도하며, 인술제세의 정신으로 환자를 돌보는 인재",
        preferences: ["방사선사 면허 소지자","광주/전남 거주자 우대","교대근무 가능자"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 (500자)","3. 가치관 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-10", end: "2026-10-25", announce: "2026-11-05" },
        status: "upcoming", applyUrl: "https://www.cnuh.com/cnuh/recruit.cs"
    },
    {
        id: 36, name: "화순전남대학교병원", region: "전남",
        talent: "암 특화 의료를 통해 국민 건강 증진에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","방사선치료 경험자 우대","전남 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-15", end: "2026-10-30", announce: "2026-11-10" },
        status: "upcoming", applyUrl: "https://www.cnuhh.com/"
    },
    {
        id: 37, name: "조선대학교병원", region: "광주",
        talent: "개성교육·생산교육·의무교육의 정신으로 지역 의료에 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","광주 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-11-01", end: "2026-11-15", announce: "2026-11-25" },
        status: "upcoming", applyUrl: "https://hosp.chosun.ac.kr/"
    },
    {
        id: 38, name: "전북대학교병원", region: "전북",
        talent: "전북 지역 의료의 중심으로, 공공의료와 연구에 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","전주/전북 거주자 우대","신규 가능"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-05", end: "2026-09-20", announce: "2026-10-01" },
        status: "upcoming", applyUrl: "https://www.jbuh.co.kr/"
    },
    {
        id: 39, name: "원광대학교병원", region: "전북",
        talent: "지덕겸수의 원불교 정신으로 환자를 돌보는 인재",
        preferences: ["방사선사 면허 소지자","익산/전북 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-11-10", end: "2026-11-25", announce: "2026-12-05" },
        status: "upcoming", applyUrl: "https://www.wkuh.org/"
    },
    // ===== 강원 =====
    {
        id: 40, name: "강원대학교병원", region: "강원",
        talent: "지역 의료 격차 해소에 기여하며, 환자 중심 의료를 실천하는 인재",
        preferences: ["방사선사 면허 소지자","강원 거주자 우대","응급영상 경험자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-11-01", end: "2026-11-15", announce: "2026-11-25" },
        status: "upcoming", applyUrl: "https://www.knuh.or.kr/"
    },
    {
        id: 41, name: "연세대학교 원주세브란스기독병원", region: "강원",
        talent: "기독교 정신과 연세의 전통으로 원주·강원 지역 의료를 선도하는 인재",
        preferences: ["방사선사 면허 소지자","원주/강원 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-10", end: "2026-09-25", announce: "2026-10-05" },
        status: "upcoming", applyUrl: "https://www.wonjuseverance.or.kr/"
    },
    // ===== 제주 =====
    {
        id: 42, name: "제주대학교병원", region: "제주",
        talent: "제주 지역 유일 상급종합병원으로, 도민 건강에 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","제주 거주자 우대","장기근속 가능자"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-01", end: "2026-08-15", announce: "2026-08-25" },
        status: "upcoming", applyUrl: "https://www.jejunuh.co.kr/"
    },
    // ===== 추가 서울/수도권 =====
    {
        id: 43, name: "순천향대학교 서울병원", region: "서울",
        talent: "인술제세의 정신으로 국민 건강에 봉사하는 인재",
        preferences: ["방사선사 면허 소지자","수도권 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-01", end: "2026-09-15", announce: "2026-09-25" },
        status: "upcoming", applyUrl: "https://www.schmc.ac.kr/seoul/"
    },
    {
        id: 44, name: "한림대학교 성심병원", region: "경기",
        talent: "의료를 통한 사회봉사 정신으로 지역민의 건강을 책임지는 인재",
        preferences: ["방사선사 면허 소지자","안양/경기 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-01", end: "2026-10-15", announce: "2026-10-30" },
        status: "upcoming", applyUrl: "https://hallym.or.kr/"
    },
    {
        id: 45, name: "가톨릭대학교 여의도성모병원", region: "서울",
        talent: "가톨릭 정신으로 인간 생명의 존엄성을 실현하는 인재",
        preferences: ["방사선사 면허 소지자","서울 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-20", end: "2026-10-05", announce: "2026-10-15" },
        status: "upcoming", applyUrl: "https://www.cmcyouido.or.kr/"
    },
    {
        id: 46, name: "가톨릭대학교 성빈센트병원", region: "경기",
        talent: "가톨릭 사랑의 정신으로 수원/경기 지역 의료에 봉사하는 인재",
        preferences: ["방사선사 면허 소지자","수원/경기 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-10", end: "2026-10-25", announce: "2026-11-05" },
        status: "upcoming", applyUrl: "https://www.cmcvincent.or.kr/"
    },
    {
        id: 47, name: "국립암센터", region: "경기",
        talent: "국민 암 정복을 위해 연구와 진료에 헌신하는 전문 인재",
        preferences: ["방사선사 면허 소지자","방사선치료 경험자 우대","연구 관심자 우대","PET/CT 경험자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 연구역량 (500자)","3. 직무전문성 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-07-20", end: "2026-08-05", announce: "2026-08-20" },
        status: "upcoming", applyUrl: "https://www.ncc.re.kr/"
    },
    // ===== 분원 =====
    {
        id: 48, name: "삼성서울병원 창원병원", region: "경남",
        talent: "삼성서울병원의 의료 시스템을 계승하며, 경남 지역 중증진료에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","창원/경남 거주자 우대","삼성서울병원 시스템 이해자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무역량 및 경험 (600자)","3. 팀워크와 소통 (500자)","4. 입사 후 비전 (400자)"],
        recruitSchedule: { start: "2026-09-01", end: "2026-09-15", announce: "2026-09-30" },
        status: "upcoming", applyUrl: "https://www.samsungcareers.com/rec/apply/SamsungGroup"
    },
    {
        id: 49, name: "서울대병원 강남센터", region: "서울",
        talent: "서울대병원의 전문성을 바탕으로 건강검진 및 예방의학에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","건강검진 경력자 우대","CT/MRI 경험자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 검진 영상 역량 (500자)","3. 환자 서비스 마인드 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-08-10", end: "2026-08-25", announce: "2026-09-05" },
        status: "upcoming", applyUrl: "https://www.snuh.org/global/recruit.do"
    },
    {
        id: 50, name: "세브란스병원 용인세브란스", region: "경기",
        talent: "연세의료원의 전통을 이어받아 용인/경기 남부 의료를 선도하는 인재",
        preferences: ["방사선사 면허 소지자","용인/경기 거주자 우대","신규 가능"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 직무역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-10", end: "2026-09-25", announce: "2026-10-10" },
        status: "upcoming", applyUrl: "https://sev.severance.healthcare/sev/job/recruit.do"
    },
    {
        id: 51, name: "고대안산병원", region: "경기",
        talent: "고려대 의료시스템으로 안산/경기 서부 주민 건강에 기여하는 인재",
        preferences: ["방사선사 면허 소지자","안산/경기 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-01", end: "2026-10-15", announce: "2026-10-30" },
        status: "upcoming", applyUrl: "https://recruit.kumc.or.kr/"
    },
    {
        id: 52, name: "서울성모병원 은평성모병원", region: "서울",
        talent: "가톨릭 정신으로 은평 지역 주민에게 전인적 의료를 제공하는 인재",
        preferences: ["방사선사 면허 소지자","서울 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 직무 전문성 (500자)","3. 가치관 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-09-20", end: "2026-10-05", announce: "2026-10-20" },
        status: "upcoming", applyUrl: "https://www.cmcep.or.kr/"
    },
    {
        id: 53, name: "한양대학교 구리병원", region: "경기",
        talent: "한양대 의료의 전통으로 구리/남양주 지역 의료에 헌신하는 인재",
        preferences: ["방사선사 면허 소지자","구리/경기 동부 거주자 우대"],
        coverLetterFormat: ["1. 지원동기 (500자)","2. 자기소개 (500자)","3. 역량 (500자)","4. 포부 (400자)"],
        recruitSchedule: { start: "2026-10-10", end: "2026-10-25", announce: "2026-11-05" },
        status: "upcoming", applyUrl: "https://www.hyumc.com/"
    }
];

// ===== 외국계 기업 / 공기업 / 공무원 데이터 =====
const otherEmployers = [
    // 외국계 기업
    {
        id: 'f1', category: '외국계기업', name: "지멘스 헬시니어스 (Siemens Healthineers)",
        desc: "의료영상장비 글로벌 1위 기업. 방사선사를 Application Specialist, Field Service Engineer로 채용.",
        roles: ["Application Specialist (CT/MRI/X-ray)","Clinical Education Specialist","Field Service Engineer"],
        preferences: ["방사선사 면허 소지자","임상경력 2년 이상 우대","영어 커뮤니케이션 가능자","출장 가능자"],
        benefits: "글로벌 기업 복지, 자기계발비 지원, 유연근무제, 연봉 경쟁력",
        applyUrl: "https://www.siemens-healthineers.com/careers",
        recruitCycle: "수시채용 (연중)"
    },
    {
        id: 'f2', category: '외국계기업', name: "GE HealthCare",
        desc: "의료영상/진단 분야 글로벌 기업. CT, MRI, 초음파 등 장비 관련 포지션.",
        roles: ["Clinical Application Specialist","Product Specialist","Service Engineer"],
        preferences: ["방사선사 면허","임상경력 우대","영어 능통자 우대","관련 장비 경험자"],
        benefits: "글로벌 네트워크, 해외 트레이닝 기회, 스톡옵션",
        applyUrl: "https://careers.gehealthcare.com/",
        recruitCycle: "수시채용"
    },
    {
        id: 'f3', category: '외국계기업', name: "필립스 헬스케어 (Philips Healthcare)",
        desc: "헬스테크 글로벌 기업. 영상의학, 환자모니터링, 헬스인포매틱스.",
        roles: ["Clinical Application Consultant","Sales Specialist (Diagnostic Imaging)","Marketing Specialist"],
        preferences: ["방사선사 면허","MRI/CT 임상경력 우대","영어 가능자"],
        benefits: "유연근무, 건강관리 프로그램, 글로벌 교육",
        applyUrl: "https://www.careers.philips.com/",
        recruitCycle: "수시채용"
    },
    {
        id: 'f4', category: '외국계기업', name: "바리안 메디컬 시스템즈 (Varian)",
        desc: "방사선치료 장비 세계 1위. 방사선치료 분야 전문 인력 채용.",
        roles: ["Clinical Application Specialist (Radiation Therapy)","Service Engineer"],
        preferences: ["방사선사 면허","방사선치료 경력자 우대","영어 가능자"],
        benefits: "방사선치료 전문성 강화, 글로벌 트레이닝",
        applyUrl: "https://www.varian.com/careers",
        recruitCycle: "수시채용"
    },
    // 공기업
    {
        id: 'p1', category: '공기업', name: "국민건강보험공단",
        desc: "건강검진센터 방사선사, 의료영상 관련 업무. 공기업 안정성.",
        roles: ["건강검진센터 방사선사","의료영상 전문직"],
        preferences: ["방사선사 면허 소지자","NCS 기반 채용","건강검진 경력자 우대"],
        benefits: "공기업 복지, 안정적 근무환경, 연금, 복리후생",
        applyUrl: "https://www.nhis.or.kr/",
        recruitCycle: "연 1~2회 공채 (상반기/하반기)"
    },
    {
        id: 'p2', category: '공기업', name: "한국원자력안전기술원 (KINS)",
        desc: "방사선 안전관리, 원자력 시설 안전 검사. 방사선 전문가 채용.",
        roles: ["방사선안전 검사원","방사선방호 연구원"],
        preferences: ["방사선사 면허 또는 원자력공학 전공","방사선 안전관리 자격","석사 이상 우대"],
        benefits: "공기업 복지, 연구비 지원, 안정적 고용",
        applyUrl: "https://www.kins.re.kr/",
        recruitCycle: "수시/공채"
    },
    {
        id: 'p3', category: '공기업', name: "한국원자력의학원",
        desc: "방사선의학 연구 및 진료. 방사선사 및 연구직 채용.",
        roles: ["방사선사 (진료)","방사선의학 연구원"],
        preferences: ["방사선사 면허","연구 실적 우대","석사 이상 우대"],
        benefits: "연구기관 복지, 학위과정 지원",
        applyUrl: "https://www.kirams.re.kr/",
        recruitCycle: "수시채용"
    },
    {
        id: 'p4', category: '공기업', name: "한국보건산업진흥원",
        desc: "보건의료산업 정책지원. 의료기기 인허가, 헬스케어 사업 기획.",
        roles: ["의료기기 심사역","보건산업 기획직"],
        preferences: ["방사선 관련 전공","의료기기 인허가 경험 우대","석사 이상 우대"],
        benefits: "공기업 복지, 정책 경험",
        applyUrl: "https://www.khidi.or.kr/",
        recruitCycle: "연 1~2회 공채"
    },
    // 공무원
    {
        id: 'g1', category: '공무원', name: "보건직 공무원 (방사선)",
        desc: "보건소, 질병관리청 등에서 방사선 안전관리 및 건강검진 업무.",
        roles: ["보건소 방사선사","질병관리청 방사선 담당"],
        preferences: ["방사선사 면허","공무원 시험 합격","지역 거주자 우대 (지방직)"],
        benefits: "공무원 연금, 안정적 고용, 정년 보장",
        applyUrl: "https://www.gosi.kr/",
        recruitCycle: "연 1회 (지방직 6월, 국가직 별도)"
    },
    {
        id: 'g2', category: '공무원', name: "식품의약품안전처 (의료기기)",
        desc: "의료기기 인허가 심사, 방사선 발생장치 안전관리.",
        roles: ["의료기기 심사관","방사선안전 관리직"],
        preferences: ["방사선 관련 전공","공무원 시험 또는 경력경쟁채용","석사 우대"],
        benefits: "국가공무원 처우, 전문성 개발",
        applyUrl: "https://www.mfds.go.kr/",
        recruitCycle: "경력경쟁채용 수시"
    },
    {
        id: 'g3', category: '공무원', name: "군무원 (의무병과 방사선)",
        desc: "국군병원 방사선과 근무. 군무원 신분으로 안정적 근무.",
        roles: ["국군병원 방사선사 (군무원)"],
        preferences: ["방사선사 면허","군무원 채용시험 합격","남녀 무관"],
        benefits: "군무원 처우, 국군병원 근무, 연금",
        applyUrl: "https://recruit.mma.go.kr/",
        recruitCycle: "연 1~2회"
    },
    // ===== 국내 의료기기 기업 =====
    {
        id: 'k1', category: '국내의료기기', name: "뷰웍스 (Vieworks)",
        desc: "디지털 X-ray 디텍터, 산업용 카메라 제조. 의료영상 R&D 인력 채용.",
        roles: ["Application Engineer","영상 품질 연구원","기술영업"],
        preferences: ["방사선사 면허","영상처리 지식","영어 가능자 우대"],
        benefits: "연구개발 중심, 스톡옵션, 유연근무",
        applyUrl: "https://www.vieworks.com/company/careers",
        recruitCycle: "수시채용"
    },
    {
        id: 'k2', category: '국내의료기기', name: "레이언스 (Rayence)",
        desc: "디지털 X-ray 디텍터 세계 점유율 상위. 방사선사 출신 기술지원 채용.",
        roles: ["Application Specialist","품질관리(QA)","해외 기술지원"],
        preferences: ["방사선사 면허","DR 장비 이해","영어 커뮤니케이션 가능"],
        benefits: "글로벌 사업, 해외 출장, 성과급",
        applyUrl: "https://www.rayence.com/kr/company/recruit",
        recruitCycle: "수시채용"
    },
    {
        id: 'k3', category: '국내의료기기', name: "인피니트헬스케어 (Infinitt)",
        desc: "PACS/RIS 등 의료정보시스템 국내 1위. 의료영상 SW 전문기업.",
        roles: ["Clinical Consultant","PACS 엔지니어","의료영상 AI 연구원"],
        preferences: ["방사선사 면허","PACS/DICOM 이해","IT 관심자 우대"],
        benefits: "IT기업 문화, 유연근무, 성장 가능성",
        applyUrl: "https://www.infinitt.com/kr/company/recruit",
        recruitCycle: "수시채용"
    },
    {
        id: 'k4', category: '국내의료기기', name: "메디슨 / 삼성메디슨",
        desc: "초음파 진단장비 글로벌 기업. 삼성 계열사.",
        roles: ["Application Specialist (초음파)","임상연구","기술지원"],
        preferences: ["방사선사 또는 의공학 전공","초음파 경험 우대"],
        benefits: "삼성 계열 복지, 글로벌 환경",
        applyUrl: "https://www.samsungcareers.com/",
        recruitCycle: "삼성 공채 / 수시"
    },
    {
        id: 'k5', category: '국내의료기기', name: "바텍 (VATECH)",
        desc: "치과용 X-ray, CBCT 세계 1위. 방사선사 출신 기술영업/지원 채용.",
        roles: ["Application Specialist","해외 기술지원","제품교육 담당"],
        preferences: ["방사선사 면허","치과영상 관심자","영어 가능자 우대"],
        benefits: "글로벌 시장, 해외 출장, 성과급",
        applyUrl: "https://www.vatech.co.kr/recruit/",
        recruitCycle: "수시채용"
    },
    // ===== 국과수/한수원 등 특수기관 =====
    {
        id: 'p5', category: '공기업', name: "국립과학수사연구원 (국과수)",
        desc: "법의영상의학 분야. CT 촬영을 통한 사인 규명, 법의영상 판독 지원.",
        roles: ["법의영상 방사선사","CT 촬영 담당"],
        preferences: ["방사선사 면허","CT 경력 우대","공무원 채용 또는 연구직"],
        benefits: "국가기관 안정성, 법의학 전문성",
        applyUrl: "https://www.nfs.go.kr/site/nfs/ex/bbs/View.do?cbIdx=78",
        recruitCycle: "결원 시 수시 (경력경쟁채용)"
    },
    {
        id: 'p6', category: '공기업', name: "한국수력원자력 (한수원)",
        desc: "원전 종사자 건강관리, 방사선 피폭관리, 산업보건 분야.",
        roles: ["방사선관리 기술원","산업보건 담당","피폭선량 관리"],
        preferences: ["방사선사 면허 또는 원자력 관련 전공","방사선 안전관리 자격","NCS 기반 채용"],
        benefits: "공기업 최상위 처우, 연금, 복지",
        applyUrl: "https://recruit.khnp.co.kr/",
        recruitCycle: "연 1~2회 공채 (상/하반기)"
    },
    {
        id: 'p7', category: '공기업', name: "한국원자력환경공단",
        desc: "방사성 폐기물 관리, 방사선 환경 모니터링.",
        roles: ["방사선 환경감시 담당","방사선안전 관리"],
        preferences: ["방사선 관련 전공","방사선 안전관리 자격 우대"],
        benefits: "공기업 복지, 안정적 근무",
        applyUrl: "https://www.korad.or.kr/korad/user/bbs/BD_selectBbsList.do?q_bbsCode=1041",
        recruitCycle: "연 1회 공채"
    }
];

// ===== 대학원 정보 =====
const graduateSchools = [
    { name: "연세대학교 보건대학원 방사선보건전공", url: "https://gsph.yonsei.ac.kr/gsph/index.do" },
    { name: "고려대학교 보건대학원 방사선학전공", url: "https://gsph.korea.ac.kr/" },
    { name: "가천대학교 보건대학원 방사선학전공", url: "https://health.gachon.ac.kr/health/7959/subview.do" },
    { name: "을지대학교 보건대학원", url: "https://hc.eulji.ac.kr/hc/index.html" },
    { name: "신한대학교 일반대학원 방사선학과", url: "https://radtech.shinhan.ac.kr/" },
    { name: "한서대학교 일반대학원 방사선학과", url: "https://radio.hanseo.ac.kr/" },
    { name: "대구가톨릭대 보건대학원 방사선학전공", url: "https://radiologic.cu.ac.kr/" },
    { name: "충남대학교 대학원 의학물리학과", url: "https://medphys.cnu.ac.kr/" },
    { name: "부산대학교 대학원 방사선응용생명과학부", url: "https://radtech.pusan.ac.kr/" },
    { name: "경희대학교 대학원 방사선학전공", url: "https://radi.khu.ac.kr/" },
    { name: "건양대학교 대학원 방사선학과", url: "https://radiology.konyang.ac.kr/" },
    { name: "강원대학교 대학원 방사선학과", url: "https://radiology.kangwon.ac.kr/" },
    { name: "KAIST 의과학대학원 의료영상공학", url: "https://gsmse.kaist.ac.kr/" },
    { name: "서울대학교 융합과학기술대학원 방사선융합의생명전공", url: "https://gscst.snu.ac.kr/radiological-science" },
    { name: "성균관대학교 의공학과 대학원 (의료영상)", url: "https://bme.skku.edu/" }
];

const defaultInterviewQuestions = {
    common: ["자기소개를 해주세요","지원동기가 무엇인가요?","본원을 선택한 이유는?","5년 후 본인의 모습은?","방사선사로서의 비전은?"],
    technical: ["CT에서 조영제 부작용 발생 시 대처법은?","MRI 금기사항을 설명해주세요","방사선 방어 3원칙은?","PACS 시스템에 대해 설명하세요","환자 선량 관리 방법은?"],
    personality: ["팀 내 갈등 상황을 어떻게 해결하나요?","스트레스 관리법은?","본인의 장단점은?","리더십을 발휘한 경험은?","실패 경험과 극복 과정은?"],
    situation: ["응급환자와 예약환자가 동시에 왔을 때?","환자가 검사를 거부한다면?","장비 오류 발생 시 대처는?","감염환자 촬영 시 대처법은?","촬영 중 환자 급변 시 대처?"],
    personal: ["취미가 무엇인가요?","특기가 있다면 무엇인가요?","좌우명이 있다면?","존경하는 인물은?","마지막으로 하고 싶은 말은?","주말에 주로 무엇을 하나요?","본인을 한 단어로 표현한다면?","최근에 읽은 책이 있나요?"]
};

// 면접 팁
const interviewTips = {
    general: [
        "면접 10분 전 도착하여 마음을 가다듬으세요",
        "깔끔한 정장 차림으로 전문성을 보여주세요",
        "답변은 두괄식(결론 먼저)으로 구성하세요",
        "STAR 기법(상황-과제-행동-결과)으로 경험을 설명하세요",
        "병원의 최근 뉴스와 비전을 미리 파악하세요",
        "방사선사 관련 최신 이슈(AI 영상진단, 디지털 전환 등)를 숙지하세요"
    ],
    technical: [
        "촬영 조건(kVp, mAs)의 의미와 조절 원리를 명확히 이해하세요",
        "CT, MRI, 핵의학 등 각 장비의 기본 원리를 설명할 수 있어야 합니다",
        "환자 안전과 방사선 방어에 대한 답변을 준비하세요",
        "PACS, RIS 등 의료정보 시스템에 대한 이해를 보여주세요",
        "의료법, 진단용 방사선 안전관리에 관한 법규를 숙지하세요"
    ],
    personality: [
        "구체적인 사례를 들어 답변하면 설득력이 높아집니다",
        "환자 중심 사고를 보여주는 경험을 준비하세요",
        "팀워크와 협업 능력을 강조할 수 있는 에피소드를 준비하세요",
        "자신의 약점을 솔직하게 인정하되, 개선 노력을 함께 언급하세요"
    ]
};

// ===== 자기소개서 생성 함수 =====
function generateCoverLetter(hospital, specs, selectedTopics) {
    const appealPoints = analyzeAppealPoints(hospital, specs);
    const draft = createDraft(hospital, specs, appealPoints, selectedTopics);
    return { appealPoints, draft };
}

function analyzeAppealPoints(hospital, specs) {
    const points = [];
    if (specs.certifications) {
        const certs = specs.certifications.toLowerCase();
        if (certs.includes('ct') || certs.includes('mri') || certs.includes('전문')) {
            points.push({ icon: "fa-certificate", text: "전문 자격증 보유 - " + hospital.name + "에서 즉시 활용 가능한 전문성 어필 가능" });
        }
        if (certs.includes('면허')) {
            points.push({ icon: "fa-id-card", text: "방사선사 면허 보유 - 필수 자격요건 충족" });
        }
    }
    if (specs.clinical) {
        points.push({ icon: "fa-hospital", text: "임상실습 경험 - 실무 적응력과 현장 이해도를 보여줄 수 있는 강점" });
        if (specs.clinical.includes('대학병원')) {
            points.push({ icon: "fa-star", text: "대학병원 실습 경험 - " + hospital.name + " 업무 환경에 대한 이해를 어필 가능" });
        }
    }
    if (specs.research) {
        points.push({ icon: "fa-flask", text: "학술/연구 활동 - 학문적 탐구심과 전문성 향상 의지를 보여줄 수 있음" });
    }
    if (specs.activities && (specs.activities.includes('의료') || specs.activities.includes('봉사'))) {
        points.push({ icon: "fa-hand-holding-heart", text: "의료봉사 활동 - 환자 중심 마인드와 봉사정신을 증명하는 활동" });
    }
    if (specs.language && (specs.language.toLowerCase().includes('toeic') || specs.language.toLowerCase().includes('토익'))) {
        points.push({ icon: "fa-language", text: "어학 능력 - 글로벌 의료 환경 적응력과 외국인 환자 응대 역량" });
    }
    if (specs.motivation) {
        const talent = hospital.talent.toLowerCase();
        const motivation = specs.motivation.toLowerCase();
        if (talent.includes('환자') && motivation.includes('환자')) {
            points.push({ icon: "fa-bullseye", text: "병원 인재상 일치 - '환자 중심' 가치관이 " + hospital.name + "의 인재상과 부합" });
        }
    }
    if (points.length === 0) {
        points.push({ icon: "fa-info-circle", text: "더 많은 스펙 정보를 입력하면 맞춤형 매력 포인트를 분석해드립니다" });
    }
    return points;
}

function createDraft(hospital, specs, appealPoints, selectedTopics) {
    const sections = [];
    const selectedExps = selectedTopics || [];
    hospital.coverLetterFormat.forEach((item, idx) => {
        const title = item.replace(/^\d+\.\s*/, '').replace(/\s*\(\d+자\)/, '');
        const chosenExp = selectedExps[idx] || '';
        let content = "";

        if (chosenExp) {
            // 선택한 경험이 있으면 그 경험에 집중해서 작성
            content = buildFocusedContent(title, chosenExp, hospital, specs);
        } else {
            // 선택 안 한 항목은 일반적 내용
            content = buildGeneralContent(title, hospital, specs);
        }
        sections.push({ title: item, content });
    });
    return sections;
}

function buildFocusedContent(title, chosenExp, hospital, specs) {
    const t = title.toLowerCase();
    const exp = chosenExp;

    if (t.includes('지원동기') || t.includes('선택') || t.includes('이유')) {
        return `${exp}은(는) 제가 ${hospital.name}에 지원하게 된 결정적 계기입니다. ` +
            `이 경험에서 ${hospital.name}이 추구하는 의료 환경과 조직 문화를 직접 체감할 수 있었고, ` +
            `"이곳에서 방사선사로 일하고 싶다"는 확신을 갖게 되었습니다. ` +
            `${hospital.name}의 인재상인 "${hospital.talent.substring(0,25)}..."은 저의 가치관과 정확히 일치하며, ` +
            `입사 후에는 이 경험을 바탕으로 환자에게 안전하고 정확한 영상 서비스를 제공하는 방사선사가 되겠습니다.`;
    }
    
    if (t.includes('성장과정') || t.includes('자기소개') || t.includes('자기소개')) {
        return `저를 가장 잘 보여주는 경험은 ${exp}입니다. ` +
            `이 활동을 통해 의료인으로서 갖추어야 할 자세와 역량을 배울 수 있었습니다. ` +
            `단순한 참여를 넘어 주도적으로 임하며, 과정에서 만난 어려움을 극복한 경험이 ` +
            `현재의 저를 만들었다고 생각합니다. ` +
            `이러한 성장 과정을 바탕으로 ${hospital.name}에서 신뢰받는 방사선사로 자리매김하겠습니다.`;
    }

    if (t.includes('역량') || t.includes('경험') || t.includes('전문성') || t.includes('강점') || t.includes('직무')) {
        return `저의 핵심 직무 역량을 보여주는 경험은 ${exp}입니다. ` +
            `이 경험에서 방사선사에게 요구되는 전문 지식과 실무 감각을 체득하였으며, ` +
            `이론과 현장을 연결하는 능력을 길렀습니다. ` +
            `특히 문제 상황에서 스스로 해결책을 찾아가는 과정을 통해 ` +
            `단순 기술자가 아닌 "생각하는 방사선사"로 성장할 수 있었습니다. ` +
            `${hospital.name}에서도 이 역량을 발휘하여 영상 품질 향상과 환자 안전에 기여하겠습니다.`;
    }

    if (t.includes('협업') || t.includes('팀워크') || t.includes('소통') || t.includes('대인') || t.includes('조직')) {
        return `${exp} 경험에서 팀 내 소통과 협업의 중요성을 깊이 깨달았습니다. ` +
            `구성원들의 다양한 의견을 조율하고, 공동의 목표를 향해 함께 나아가는 과정에서 ` +
            `갈등을 건설적으로 해결하는 방법을 배웠습니다. ` +
            `방사선과는 의사, 간호사, 동료 방사선사와 긴밀히 협업해야 하는 부서이기에, ` +
            `이 경험은 ${hospital.name}에서 원활한 팀워크를 발휘하는 데 큰 자산이 될 것입니다.`;
    }

    if (t.includes('계획') || t.includes('비전') || t.includes('입사 후') || t.includes('목표') || t.includes('포부')) {
        return `${exp} 경험은 저의 미래 비전을 구체화하는 계기가 되었습니다. ` +
            `입사 후 먼저 ${hospital.name}의 업무 시스템과 프로토콜을 빠르게 습득하고, ` +
            `이 경험에서 쌓은 역량을 실무에 적용하여 팀에 기여하겠습니다. ` +
            `장기적으로는 전문 분야를 확립하고, 후배 양성과 의료 기술 발전에도 이바지하는 ` +
            `${hospital.name}을 대표하는 방사선사로 성장하겠습니다.`;
    }

    if (t.includes('가치관') || t.includes('윤리') || t.includes('환자') || t.includes('인성') || t.includes('봉사')) {
        return `${exp} 경험은 저의 환자 중심 가치관을 형성하는 데 결정적 영향을 주었습니다. ` +
            `이 활동을 통해 "환자를 위한다"는 것이 단순한 구호가 아니라 ` +
            `매 순간의 작은 실천에서 비롯됨을 깨달았습니다. ` +
            `ALARA 원칙 준수, 정확한 환자 확인, 따뜻한 응대 — ` +
            `이 모든 것이 환자 안전과 직결된다는 사명감으로 ${hospital.name}에서도 임하겠습니다.`;
    }

    if (t.includes('도전') || t.includes('성취')) {
        return `${exp}은(는) 제가 도전정신을 발휘한 대표적 경험입니다. ` +
            `처음에는 익숙하지 않은 분야였지만, 체계적으로 계획을 세우고 끈기 있게 실행하며 ` +
            `목표를 달성할 수 있었습니다. ` +
            `이 과정에서 "할 수 있다"는 자신감과 함께 실패를 성장의 발판으로 삼는 자세를 배웠으며, ` +
            `${hospital.name}에서도 어떤 과제든 책임감 있게 완수하겠습니다.`;
    }

    if (t.includes('장단점') || t.includes('성격')) {
        return `${exp} 경험은 저의 강점을 가장 잘 보여줍니다. ` +
            `이 활동에서 발휘한 꼼꼼함과 책임감은 영상검사에서 정확한 포지셔닝과 ` +
            `적정 선량 관리에 직결되는 자질입니다. ` +
            `다소 완벽을 추구하는 면이 있으나, 우선순위를 정하는 연습으로 보완하고 있으며 ` +
            `${hospital.name}에서 이 강점을 살려 신뢰받는 방사선사가 되겠습니다.`;
    }

    // 기본
    return `${exp}은(는) 제가 ${hospital.name}에 적합한 인재임을 보여주는 핵심 경험입니다. ` +
        `이 경험에서 배운 것들을 바탕으로 전문성과 인성을 겸비한 방사선사로서 ` +
        `환자와 동료에게 신뢰받는 의료인이 되겠습니다.`;
}

function buildGeneralContent(title, hospital, specs) {
    const t = title.toLowerCase();
    if (t.includes('지원동기') || t.includes('포부')) return createMotivationSection(hospital, specs);
    if (t.includes('성장과정') || t.includes('자기소개')) return createIntroSection(hospital, specs);
    if (t.includes('역량') || t.includes('경험') || t.includes('전문성') || t.includes('직무')) return createCompetencySection(hospital, specs);
    if (t.includes('협업') || t.includes('팀워크') || t.includes('소통')) return createTeamworkSection(hospital, specs);
    if (t.includes('계획') || t.includes('비전') || t.includes('입사 후') || t.includes('목표')) return createVisionSection(hospital, specs);
    if (t.includes('장단점') || t.includes('성격') || t.includes('인성')) return createPersonalitySection(hospital, specs);
    if (t.includes('가치관') || t.includes('윤리') || t.includes('환자') || t.includes('봉사')) return createEthicsSection(hospital, specs);
    if (t.includes('도전') || t.includes('성취')) return createChallengeSection(hospital, specs);
    if (t.includes('특기') || t.includes('학업') || t.includes('연구')) return createAcademicSection(hospital, specs);
    if (t.includes('공직')) return createPublicServiceSection(hospital, specs);
    return createGenericSection(hospital, specs, title);
}

function createMotivationSection(hospital, specs) {
    let t = `${hospital.name}은(는) "${hospital.talent.substring(0, 30)}..."이라는 인재상 아래 최고 수준의 의료서비스를 제공하고 있습니다. `;
    if (specs.motivation) t += `저는 ${specs.motivation}을(를) 핵심 가치로 삼고 있으며, 이는 ${hospital.name}의 비전과 일맥상통합니다. `;
    if (specs.clinical) t += `${specs.clinical} 경험을 통해 대학병원 방사선사의 역할과 책임감을 직접 체감하였고, `;
    t += `입사 후에는 전문성을 갖춘 방사선사로서 환자에게 안전하고 정확한 영상 서비스를 제공하며, ${hospital.name}의 의료 발전에 기여하는 인재가 되겠습니다.`;
    return t;
}
function createIntroSection(hospital, specs) {
    let t = "";
    if (specs.education) t += `${specs.education}을(를) 통해 방사선학의 전문 지식을 체계적으로 습득하였습니다. `;
    t += `학창시절부터 의료인으로서의 사명감을 갖고 꾸준히 역량을 쌓아왔습니다. `;
    if (specs.activities) t += `${specs.activities}을(를) 통해 타인을 배려하고 협력하는 자세를 기르며 의료인으로서 갖추어야 할 인성을 함양하였습니다. `;
    t += `이러한 경험들을 바탕으로 ${hospital.name}에서 신뢰받는 방사선사로 성장하고자 합니다.`;
    return t;
}
function createCompetencySection(hospital, specs) {
    let t = "";
    if (specs.certifications) t += `${specs.certifications} 등의 자격을 보유하고 있으며, `;
    if (specs.clinical) t += `${specs.clinical} 경험을 통해 실무 역량을 갖추었습니다. `;
    if (specs.research) t += `학술활동으로는 ${specs.research}에 참여하여 최신 의료영상 기술에 대한 이해를 넓혔습니다. `;
    t += `이러한 전문 역량을 바탕으로 ${hospital.name}에서 정확하고 안전한 영상검사를 수행하며 진단의 질적 향상에 기여하겠습니다.`;
    return t;
}
function createTeamworkSection(hospital, specs) {
    let t = `방사선과는 의사, 간호사, 동료 방사선사 등 다양한 직종과 긴밀히 협업해야 하는 부서입니다. `;
    if (specs.activities) t += `저는 ${specs.activities} 경험을 통해 팀 내에서 원활하게 소통하고 공동의 목표를 향해 협력하는 능력을 길렀습니다. `;
    t += `${hospital.name}에서도 동료들과 적극적으로 소통하며, 환자에게 최상의 의료서비스를 제공하기 위해 협업하는 방사선사가 되겠습니다.`;
    return t;
}
function createVisionSection(hospital, specs) {
    let t = `입사 후 먼저 ${hospital.name}의 업무 시스템과 프로토콜을 빠르게 습득하여 팀에 기여할 수 있는 방사선사가 되겠습니다. `;
    t += `장기적으로는 전문 분야(CT/MRI/핵의학 등)의 심화 역량을 갖추고, `;
    if (specs.research) t += `학회 활동과 연구 참여를 통해 학문적으로도 성장하며, `;
    t += `후배 양성과 의료 기술 발전에 기여하는 선배 방사선사로 성장하겠습니다.`;
    return t;
}
function createPersonalitySection(hospital, specs) {
    return `저의 강점은 꼼꼼함과 책임감입니다. 영상검사에서 정확한 포지셔닝과 적정 선량 관리는 환자 안전에 직결되기에, 항상 세심하게 업무에 임합니다. 다소 완벽주의적 성향으로 시간이 걸릴 수 있으나, 이를 보완하기 위해 업무의 우선순위를 정하고 효율적으로 시간을 관리하는 연습을 하고 있습니다.`;
}
function createEthicsSection(hospital, specs) {
    let t = `방사선사는 환자에게 방사선을 조사하는 직업이기에, 환자 안전과 윤리의식은 무엇보다 중요합니다. 저는 ALARA 원칙을 항상 준수하며, 불필요한 피폭을 최소화하는 것이 방사선사의 기본 윤리라고 생각합니다. `;
    if (specs.clinical) t += `실습 기간 동안에도 환자 확인, 방어구 착용, 적정 조건 설정 등을 철저히 실천하며 환자 안전의 중요성을 체감하였습니다. `;
    t += `${hospital.name}에서도 환자의 안전을 최우선으로 생각하는 방사선사가 되겠습니다.`;
    return t;
}
function createChallengeSection(hospital, specs) {
    let t = "";
    if (specs.research) t += `${specs.research} 과정에서 처음 접하는 연구 방법론에 도전하며 끈기와 문제해결능력을 키웠습니다. `;
    if (specs.certifications) t += `또한 ${specs.certifications}을(를) 취득하기 위해 체계적으로 학습 계획을 세우고 실행하며 목표를 달성하는 성취감을 경험했습니다. `;
    t += `이처럼 새로운 도전을 두려워하지 않고, 끊임없이 성장하고자 하는 자세로 ${hospital.name}에서도 주어진 과제를 책임감 있게 완수하겠습니다.`;
    return t;
}
function createAcademicSection(hospital, specs) {
    let t = "";
    if (specs.education) t += `${specs.education} 과정에서 영상의학, 방사선물리학, 해부학 등 전문 교과를 우수한 성적으로 이수하였습니다. `;
    if (specs.language) t += `또한 ${specs.language} 등의 자격을 갖추어 자기개발에도 노력하고 있습니다. `;
    t += `이러한 학문적 기반 위에 ${hospital.name}에서의 실무 경험을 더해 이론과 실무를 겸비한 방사선사로 성장하겠습니다.`;
    return t;
}
function createPublicServiceSection(hospital, specs) {
    return `공공의료기관에서 근무하는 것은 국민 건강 증진에 직접적으로 기여할 수 있는 의미 있는 일이라 생각합니다. ${hospital.name}에서 방사선사로서의 전문성을 발휘하여 환자에게 최선의 영상의료서비스를 제공하고, 공공의료의 가치를 실현하는 데 기여하겠습니다.`;
}
function createGenericSection(hospital, specs, title) {
    return `${title}과 관련하여, 저는 ${hospital.name}의 인재상인 "${hospital.talent.substring(0, 25)}..."에 부합하는 역량을 갖추기 위해 끊임없이 노력해왔습니다. 앞으로도 전문성과 인성을 균형 있게 발전시키며 환자와 동료에게 신뢰받는 방사선사가 되겠습니다.`;
}
