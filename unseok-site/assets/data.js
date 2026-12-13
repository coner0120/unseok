/*
  새 연도 공개·새 소식은 이 파일에만 추가하면 됩니다.

  - 금액은 원 단위 정수로 씁니다(쉼표 없이). 아직 모르는 금액은 null → 화면에 "명세서 참고"
  - 새 연도는 DISCLOSURES 맨 위에 추가합니다.
  - 수정공시: 원래 숫자는 두고 해당 연도 corrections 에 추가합니다.
      { date: '2025-01-01', text: '수정 내용', file: 'files/수정공시.pdf' }
*/

var DISCLOSURES = [
  {
    year: 2023, posted: '2024-10-30',
    carry: 188105552, income: 510000, expense: 11508909, next: 177106643,
    items: [
      { name: '통신비', amount: 273690 },
      { name: '수도광열비', amount: 343390 },
      { name: '지급수수료', amount: 1141400 },
      { name: '건물관리비', amount: 1786660 },
      { name: '건물감가비 등', amount: 7441729 },
      { name: '세금과공과', amount: 492040 },
      { name: '자료구입비 외', amount: 30000 }
    ],
    docs: [{ label: '명세서(블로그 사본)', file: 'files/2023_기부금명세서_블로그사본.jpg' }],
    corrections: []
  },
  {
    year: 2022, posted: '2024-10-30',
    carry: 188356112, income: 7500000, expense: 7750560, next: 188105552,
    items: [
      { name: '통신비', amount: 251460 },
      { name: '수도광열비', amount: 387141 },
      { name: '지급임차료', amount: 740000 },
      { name: '세금과공과', amount: 221480 },
      { name: '소모품비', amount: 24000 },
      { name: '지급수수료', amount: 1311129 },
      { name: '자료구입비', amount: 365050 },
      { name: '시설소모품비', amount: 4450300 }
    ],
    docs: [{ label: '명세서(블로그 사본)', file: 'files/2022_기부금명세서_블로그사본.jpg' }],
    corrections: []
  },
  {
    year: 2021, posted: '2024-10-30',
    carry: 114515362, income: 83395000, expense: 9554250, next: 188356112,
    items: [
      { name: '여비교통비', amount: 50000 },
      { name: '통신비', amount: 892130 },
      { name: '수도광열비', amount: 253300 },
      { name: '지급임차료', amount: 920000 },
      { name: '세금과공과', amount: 509230 },
      { name: '운반비', amount: 1500000 },
      { name: '회의비', amount: 122000 },
      { name: '소모품비', amount: 466300 },
      { name: '지급수수료', amount: 4184750 },
      { name: '자료구입비', amount: 430540 },
      { name: '시설소모품비(추정)', amount: 226000, memo: '사진에서 잘린 줄: 총지출에서 뺀 금액, 원본 확인 필요' }
    ],
    docs: [{ label: '명세서(블로그 사본)', file: 'files/2021_기부금명세서_블로그사본.jpg' }],
    corrections: []
  },
  {
    year: 2020, posted: '2024-10-30',
    carry: 113738516, income: 16630256, expense: 15853410, next: 114515362,
    items: [
      { name: '여비교통비', amount: 252000 },
      { name: '통신비', amount: 287160 },
      { name: '수도광열비', amount: 333310 },
      { name: '지급임차료', amount: 720000 },
      { name: '세금과공과', amount: 360550 },
      { name: '회의비', amount: 316600 },
      { name: '소모품비', amount: 558070 },
      { name: '지급수수료', amount: 12004400 },
      { name: '시설소모품비', amount: 828000 },
      { name: '자료구입비', amount: 193320 }
    ],
    docs: [{ label: '명세서(블로그 사본)', file: 'files/2020_기부금명세서_블로그사본.jpg' }],
    corrections: []
  },
  {
    year: 2019, posted: '2024-10-30',
    carry: 114310444, income: null, expense: null, next: 113738516,
    items: [],
    docs: [],
    corrections: []
  },
  {
    year: 2018, posted: '2024-10-30',
    carry: 121258737, income: 21761627, expense: 28709920, next: 114310444,
    items: [
      { name: '여비교통비', amount: 580000 },
      { name: '통신비', amount: 350020 },
      { name: '수도광열비', amount: 403540 },
      { name: '지급임차료', amount: 1380000 },
      { name: '운반비', amount: 268850 },
      { name: '도서인쇄비', amount: 1859000 },
      { name: '회의비', amount: 4115710 },
      { name: '소모품비', amount: 3040990 },
      { name: '지급수수료', amount: 8359400 },
      { name: '프로그램사용료', amount: 1801800 },
      { name: '잡비', amount: 137880 },
      { name: '시설소모품비', amount: 445910 },
      { name: '자료구입비', amount: 5966820 }
    ],
    docs: [
      { label: '명세서 원본(엑셀)', file: 'files/2018_기부금명세서_원본.xls' },
      { label: '명세서 1쪽', file: 'files/2018_기부금명세서_블로그사본_1.jpg' },
      { label: '명세서 2쪽', file: 'files/2018_기부금명세서_블로그사본_2.jpg' }
    ],
    corrections: []
  }
];

/* 결산·공시 보고서. 파일을 files/ 에 올린 뒤 file 에 'files/파일이름.pdf' 를 적습니다. */
var REPORTS = [
  { date: '2024-07-01', title: '2024년 결산보고서', file: '' },
  { date: '2024-07-01', title: '2024년 연간기부금모금액 및 활용실적보고서 (기부금단체 점검결과 보고서 포함)', file: '' },
  { date: '2024-07-01', title: '2024년 공익법인 출연재산등에 대한 보고서 (공익법인 결산서류등의 공시 접수증 포함)', file: '' }
];

/*
  입출금 내역. 비어 있으면 화면에서 숨겨집니다.
  기부자 이름은 공개하지 않고 "개인 기부"처럼 적습니다.
  잔액은 첫 줄부터 더해서 계산하므로, 첫 줄에 이월금을 입금으로 적어 주세요.
  예) { date: '2024-01-02', desc: '개인 기부', income: 10000, expense: 0, proof: '' }
*/
var LEDGER = [];

/* 소식. tag 는 '기부금', '공지', '언론·연구' 중 하나 */
var POSTS = [
  { date: '2024-10-30', tag: '기부금', title: '2018~2023년도 연간 기부금 모금액 및 활용실적 명세서 게시', body: '연도별 명세서를 기부금 공개 페이지에 올렸습니다.', link: 'disclosure.html' },
  { date: '2024-08-30', tag: '공지', title: '운석장면기념사업회 조직도', body: '역대 이사장과 현재 조직은 사업회 소개 페이지에서 볼 수 있습니다.', link: 'about.html#org' },
  { date: '2024-07-23', tag: '공지', title: '기부금 계좌 안내', body: 'KB국민은행 354801-04-028696 (사단법인 운석장면기념사업회)', link: 'support.html' },
  { date: '2024-07-10', tag: '공지', title: '운석장면기념사업회 연혁', body: '', link: 'about.html#history' },
  { date: '2024-07-10', tag: '공지', title: '운석 장면 선생 연보', body: '', link: 'person.html' },
  { date: '2024-07-01', tag: '기부금', title: '2024년 결산·기부금 활용실적·공익법인 출연재산 보고서 게시', body: '결산보고서, 연간기부금모금액 및 활용실적보고서, 공익법인 출연재산등에 대한 보고서를 올렸습니다.', link: 'disclosure.html#reports' },
  { date: '2024-06-25', tag: '언론·연구', title: '한국재속프란치스코회 연구발표회 "우리시대 신앙인, 장면 박사 시복시성을"', body: "재속프란치스칸연구회가 '교회의 사람 장면'을 주제로 연 연구발표회 소식입니다. 정치인보다 신앙인으로서의 삶을 조명했습니다. (가톨릭신문, 2018. 3. 4.)", link: 'https://www.catholictimes.org/article/201802260249908' },
  { date: '2024-06-21', tag: '언론·연구', title: '장면(張勉) 평가 제대로 이뤄져야', body: "주교회의 '유엔의 대한민국 승인과 가톨릭교회의 역할' 세미나 소식입니다. 정부 승인 과정에서 장면 박사가 한 역할을 바로 평가해야 한다는 내용입니다. (가톨릭신문, 2009. 2. 15.)", link: 'https://www.catholictimes.org/article/200902150211102' },
  { date: '2024-06-21', tag: '언론·연구', title: '격동의 현대사 속 민족사랑 헌신 <운석 장면> (공유 글)', body: '다른 블로그의 운석 장면 소개 글을 공유했습니다.', link: 'https://blog.naver.com/db0353/10092972697' },
  { date: '2024-06-20', tag: '언론·연구', title: '신앙인 장면(張勉)을 말한다', body: '한국교회의 대표적 평신도 지도자이자 재속 프란치스코회 한국인 첫 회원으로서의 삶을 다룬 글입니다. (가톨릭신문, 2009. 2. 15.)', link: 'https://www.catholictimes.org/article/200902150202310' },
  { date: '2024-05-31', tag: '공지', title: '대표자 인사말씀', body: '', link: 'about.html' }
];
