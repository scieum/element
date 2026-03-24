import { QuizQuestion } from './types';

export type Branch = 'science' | 'humanities' | 'arts' | 'undecided';

export const BRANCH_QUESTION: QuizQuestion = {
  id: 0,
  question: '나는 어떤 분야에 더 관심이 있나요?',
  options: ['자연·공학 계열', '인문·사회 계열', '예체능 계열', '아직 잘 모르겠어요'],
  category: 'branch',
};

export function branchFromAnswer(answer: string): Branch {
  if (answer === '자연·공학 계열') return 'science';
  if (answer === '인문·사회 계열') return 'humanities';
  if (answer === '예체능 계열') return 'arts';
  return 'undecided';
}

const SCIENCE_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '과학 분야 중 가장 흥미로운 것은?',
    options: ['물리학·천문학', '화학·재료과학', '생명과학·의학', '환경·에너지', '컴퓨터·전자공학'],
    category: 'interest',
  },
  {
    id: 2,
    question: '쉬는 시간에 주로 무엇을 하나요?',
    options: ['게임·프로그래밍', '운동·야외활동', '실험·만들기', '유튜브·다큐 시청', '음악·악기연주'],
    category: 'hobby',
  },
  {
    id: 3,
    question: '미래에 어떤 직업에 관심이 있나요?',
    options: ['엔지니어·개발자', '의사·약사·간호사', '연구원·과학자', '건축가·디자이너', '환경전문가·에너지연구원'],
    category: 'career',
  },
  {
    id: 4,
    question: '어떤 대학 학과에 관심이 있나요?',
    options: ['공학계열 (기계, 전기, 화학공학 등)', '자연과학계열 (물리, 화학, 생물 등)', '의약학계열', '컴퓨터·AI 계열', '아직 잘 모르겠어요'],
    category: 'career',
  },
  {
    id: 5,
    question: '다음 중 가장 흥미로운 주제는?',
    options: ['우주와 별', '인체와 건강', '전자기기의 원리', '신소재와 나노기술', '에너지와 환경문제'],
    category: 'interest',
  },
  {
    id: 6,
    question: '좋아하는 물건이나 소재는?',
    options: ['스마트폰·노트북', '자동차·로봇', '운동용품', '화장품·생활용품', '카메라·전자기기'],
    category: 'preference',
  },
  {
    id: 7,
    question: '나를 가장 잘 표현하는 성격은?',
    options: ['호기심이 많고 탐구적이다', '꼼꼼하고 논리적이다', '활발하고 도전적이다', '창의적이고 독특하다', '차분하고 관찰력이 좋다'],
    category: 'personality',
  },
  {
    id: 8,
    question: '과학 시간에 가장 재미있었던 실험이나 활동은?',
    options: ['불꽃 반응 실험', '화학 반응·색 변화 실험', '전기 회로 만들기', '현미경 관찰·해부', '아직 특별히 없어요'],
    category: 'interest',
  },
  {
    id: 9,
    question: '인포그래픽을 만들 때 강조하고 싶은 것은?',
    options: ['원소의 실생활 활용', '원소의 신기한 성질', '원소 발견의 역사', '원소와 관련된 기술·산업', '원소의 화학 반응'],
    category: 'preference',
  },
];

const HUMANITIES_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '인문·사회 분야 중 가장 흥미로운 것은?',
    options: ['역사·문화', '경제·경영', '법·정치', '심리·교육', '문학·언어'],
    category: 'interest',
  },
  {
    id: 2,
    question: '쉬는 시간에 주로 무엇을 하나요?',
    options: ['독서·글쓰기', '영화·드라마 시청', '음악 감상·악기연주', '친구와 대화·SNS', '그림·디자인'],
    category: 'hobby',
  },
  {
    id: 3,
    question: '미래에 어떤 직업에 관심이 있나요?',
    options: ['교사·교수', '변호사·법조인', '기자·작가·PD', '공무원·외교관', '경영인·마케터'],
    category: 'career',
  },
  {
    id: 4,
    question: '어떤 대학 학과에 관심이 있나요?',
    options: ['인문계열 (국어국문, 사학, 철학 등)', '사회과학계열 (정치, 경제, 심리 등)', '교육계열', '상경계열 (경영, 경제 등)', '아직 잘 모르겠어요'],
    category: 'career',
  },
  {
    id: 5,
    question: '다음 중 가장 흥미로운 주제는?',
    options: ['화폐와 경제의 역사', '예술 작품 속 색과 재료', '환경 문제와 사회적 영향', '음식 문화와 건강', '보석·장신구의 문화적 의미'],
    category: 'interest',
  },
  {
    id: 6,
    question: '좋아하는 물건이나 소재는?',
    options: ['책·문구류', '악세서리·주얼리', '화장품·향수', '카페·음식', '옷·패션소품'],
    category: 'preference',
  },
  {
    id: 7,
    question: '나를 가장 잘 표현하는 성격은?',
    options: ['감성적이고 공감을 잘한다', '사교적이고 소통을 좋아한다', '창의적이고 상상력이 풍부하다', '꼼꼼하고 계획적이다', '정의감이 강하고 비판적이다'],
    category: 'personality',
  },
  {
    id: 8,
    question: '관심 있는 사회 이슈는?',
    options: ['환경오염·기후변화', '빈부격차·경제 불평등', '인권·다양성', '교육 문제', '미디어·가짜뉴스'],
    category: 'interest',
  },
  {
    id: 9,
    question: '인포그래픽을 만들 때 강조하고 싶은 것은?',
    options: ['원소의 역사와 발견 이야기', '원소가 일상생활에 미치는 영향', '원소와 관련된 문화·예술', '원소와 환경·사회 문제의 연결', '원소와 관련된 직업·진로'],
    category: 'preference',
  },
];

const ARTS_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '예체능 분야 중 가장 흥미로운 것은?',
    options: ['미술·회화', '음악·작곡', '체육·스포츠', '디자인·영상', '연극·무용'],
    category: 'interest',
  },
  {
    id: 2,
    question: '쉬는 시간에 주로 무엇을 하나요?',
    options: ['그림 그리기·창작', '음악 감상·악기연주', '운동·스포츠', '영상 편집·사진 촬영', '공연·무대 관련 활동'],
    category: 'hobby',
  },
  {
    id: 3,
    question: '미래에 어떤 직업에 관심이 있나요?',
    options: ['화가·일러스트레이터', '음악가·작곡가', '운동선수·트레이너', '영상감독·디자이너', '무대예술가·안무가'],
    category: 'career',
  },
  {
    id: 4,
    question: '어떤 대학 학과에 관심이 있나요?',
    options: ['미술·조형계열', '음악계열', '체육계열', '디자인·영상계열', '아직 잘 모르겠어요'],
    category: 'career',
  },
  {
    id: 5,
    question: '다음 중 가장 흥미로운 주제는?',
    options: ['물감·안료의 색 원리', '악기의 소리와 금속', '스포츠 장비의 소재', '조명·네온사인의 원리', '보석과 광물의 아름다움'],
    category: 'interest',
  },
  {
    id: 6,
    question: '좋아하는 물건이나 소재는?',
    options: ['물감·미술도구', '악기·음향장비', '운동용품·스포츠기어', '카메라·디자인도구', '악세서리·주얼리'],
    category: 'preference',
  },
  {
    id: 7,
    question: '나를 가장 잘 표현하는 성격은?',
    options: ['감각적이고 미적 감각이 뛰어나다', '열정적이고 에너지가 넘친다', '섬세하고 감성적이다', '자유롭고 독창적이다', '끈기 있고 성실하다'],
    category: 'personality',
  },
  {
    id: 8,
    question: '예체능 활동에서 가장 중요하게 생각하는 것은?',
    options: ['색감과 시각적 표현', '소리와 음색', '신체 능력과 건강', '기술과 도구 활용', '감정 표현과 소통'],
    category: 'interest',
  },
  {
    id: 9,
    question: '인포그래픽을 만들 때 강조하고 싶은 것은?',
    options: ['원소가 만들어내는 색과 빛', '원소와 예술·문화의 연결', '원소의 시각적으로 흥미로운 성질', '원소가 쓰이는 스포츠·악기 소재', '원소 발견의 드라마틱한 역사'],
    category: 'preference',
  },
];

const UNDECIDED_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '평소에 가장 관심 있는 분야는?',
    options: ['과학·기술', '예술·디자인', '사회·역사', '의료·건강', '경제·경영'],
    category: 'interest',
  },
  {
    id: 2,
    question: '쉬는 시간에 주로 무엇을 하나요?',
    options: ['게임·전자기기', '독서·영상시청', '운동·야외활동', '음악·악기연주', '친구와 대화·SNS'],
    category: 'hobby',
  },
  {
    id: 3,
    question: '미래에 어떤 직업에 관심이 있나요?',
    options: ['엔지니어·개발자', '의사·약사', '교사·교수', '디자이너·예술가', '아직 잘 모르겠어요'],
    category: 'career',
  },
  {
    id: 4,
    question: '어떤 대학 학과에 관심이 있나요?',
    options: ['공학계열', '자연과학계열', '인문·사회계열', '예체능계열', '아직 잘 모르겠어요'],
    category: 'career',
  },
  {
    id: 5,
    question: '다음 중 가장 흥미로운 주제는?',
    options: ['우주와 별', '예술 작품 속 색과 재료', '전자기기의 원리', '화폐와 경제의 역사', '인체와 건강'],
    category: 'interest',
  },
  {
    id: 6,
    question: '좋아하는 물건이나 소재는?',
    options: ['스마트폰·노트북', '악세서리·주얼리', '책·문구류', '화장품·스킨케어', '운동용품'],
    category: 'preference',
  },
  {
    id: 7,
    question: '나를 가장 잘 표현하는 성격은?',
    options: ['호기심이 많다', '꼼꼼하고 차분하다', '활발하고 에너지가 넘친다', '창의적이고 독특하다', '따뜻하고 배려심이 많다'],
    category: 'personality',
  },
  {
    id: 8,
    question: '학교 수업 중 가장 재미있는 과목은?',
    options: ['과학', '국어·영어', '사회·역사', '수학', '예체능'],
    category: 'interest',
  },
  {
    id: 9,
    question: '인포그래픽을 만들 때 강조하고 싶은 것은?',
    options: ['원소의 실생활 활용', '원소의 신기한 성질', '원소 발견의 역사', '원소와 관련된 직업', '원소의 화학 반응'],
    category: 'preference',
  },
];

export function getQuestionsForBranch(branch: Branch): QuizQuestion[] {
  switch (branch) {
    case 'science': return SCIENCE_QUESTIONS;
    case 'humanities': return HUMANITIES_QUESTIONS;
    case 'arts': return ARTS_QUESTIONS;
    case 'undecided': return UNDECIDED_QUESTIONS;
  }
}
