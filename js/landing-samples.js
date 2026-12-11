/* ─────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 랜딩페이지 레퍼런스 시안 12종
   ─────────────────────────────────────────────────────────────
   로그인하지 않아도(lp.html?sample=pilates) 바로 볼 수 있는
   완성된 가게 소개 페이지 샘플입니다. DB에는 저장되지 않습니다.
   아래 구조가 곧 landing_pages.page_data 의 표준 모양입니다.
   ───────────────────────────────────────────────────────────── */
window.LP_SAMPLES = {
  pilates: {
    key: 'pilates',
    lpCat: 'beauty',
    label: '숨 필라테스',
    toneLabel: '크림 소나무',
    industry: '운동·스튜디오',
    page: {
      version: 1,
      name: '숨 필라테스',
      eyebrow: '울산 삼산동 · 소수정예 필라테스',
      tagline: '한 명씩 봐 주는 필라테스,\n몸이 먼저 편해집니다',
      theme: 'cream',
      menu_title: '수업 안내',
      hero_image: '',
      story: {
        title: '우리가 이렇게 하는 이유',
        body: '열 명이 한 줄로 서서 같은 동작을 따라 하는 수업은 잘 맞지 않았습니다.\n\n숨은 한 타임에 네 명까지만 받습니다. 오늘 몸이 어디가 뻐근한지 말씀하시면, 그 자리에 맞춰 동작을 바꿔 드립니다. 잘 따라 하는 것보다, 내 몸이 편해지는 게 먼저니까요.'
      },
      features: [
        { t: '1:4 소수정예', d: '한 타임 네 명까지만. 동작을 하나씩 봐 드립니다.' },
        { t: '6년째 같은 자리', d: '삼산동에서 6년. 선생님도, 회원님도 거의 그대로예요.' },
        { t: '처음인 분 전용', d: '몸이 굳어 있어도 괜찮습니다. 첫 달은 기초 동작부터.' }
      ],
      menu: [
        { name: '체험 수업 1회 (50분)', price: '20,000원', note: '처음 오시는 분' },
        { name: '4:4 그룹 수업 8회', price: '240,000원', note: '한 달 기준' },
        { name: '1:1 개인 레슨 60분', price: '55,000원', note: '재활·교정' }
      ],
      menu_note: '',
      quote: {
        text: '허리가 아파서 시작했는데, 세 번째 수업부터 계단이 편해졌어요. 여기는 제 몸을 봐 주는 느낌이에요.',
        from: '김O영 · 3개월째'
      },
      cta: { label: '체험 수업 예약하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 남구 삼산로 000, 2층 (삼산동)',
        hours: '평일 07:00 – 21:00 · 토 09:00 – 14:00',
        note: '일요일·공휴일 휴무 · 주차 2대'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @숨필라테스' }
    }
  },

  nail: {
    key: 'nail',
    lpCat: 'beauty',
    label: '손끝 네일',
    toneLabel: '버건디 살롱',
    industry: '뷰티·네일',
    page: {
      version: 1,
      name: '손끝 네일',
      eyebrow: '울산 달동 · 1:1 프라이빗 네일',
      tagline: '손끝 하나만 봐 드리는\n예약제 네일 스튜디오',
      theme: 'rose',
      menu_title: '시술 메뉴',
      hero_image: '',
      story: {
        title: '한 번에 한 분만',
        body: '예약 시간을 넉넉히 잡고 한 분만 받습니다. 다른 손님 기다리게 하지 않고, 원하는 디자인이 나올 때까지 같이 고릅니다.\n\n손톱이 얇아지지 않게 파일링부터 다르게 합니다. 오래 다니시는 분들이 그 차이를 먼저 알아보세요.'
      },
      features: [
        { t: '1:1 예약제', d: '시간 겹치지 않게, 한 분씩만 받습니다.' },
        { t: '손톱 아끼는 시술', d: '얇아지지 않게 파일링·리무빙을 따로 합니다.' },
        { t: '디자인 상담 20분', d: '사진 보여 주시면 손 모양에 맞춰 다시 잡아 드려요.' }
      ],
      menu: [
        { name: '시럽 젤 원컬러', price: '45,000원', note: '리무빙 포함' },
        { name: '프렌치·그라데이션', price: '55,000원', note: '디자인 +10,000원' },
        { name: '손톱 케어 + 컬러', price: '60,000원', note: '손상된 손톱' }
      ],
      menu_note: '',
      quote: {
        text: '다른 데서 두 시간 걸리던 게 여기선 한 시간이면 끝나요. 그런데 디자인은 더 예뻐요.',
        from: '박O진 · 1년째 단골'
      },
      cta: { label: '네이버로 예약하기', href: 'https://booking.naver.com/', kind: 'link' },
      place: {
        address: '울산 남구 달동 000-00, 3층',
        hours: '화–토 11:00 – 20:00 (예약제)',
        note: '일·월 휴무 · 예약 없이 방문은 어려워요'
      },
      contact: { phone: '052-000-0000', detail: '인스타 DM @sonkkeut_nail' }
    }
  },

  laundry: {
    key: 'laundry',
    lpCat: 'life',
    label: '새하얀 세탁',
    toneLabel: '클린 네이비',
    industry: '청소·이사·생활',
    page: {
      version: 1,
      name: '새하얀 세탁',
      eyebrow: '울산 전지역 · 문 앞 픽업·배송',
      tagline: '이불도 운동화도,\n문 앞에서 맡기고\n문 앞에서 받으세요',
      theme: 'clean',
      menu_title: '서비스 요금',
      hero_image: '',
      story: {
        title: '맡기고 싶은데 들고 나가기 번거로우셨죠',
        body: '이불 한 장 때문에 세탁소까지 갔다 오는 시간이 아까우셨을 거예요. 새하얀 세탁은 문 앞에서 맡기고 문 앞에서 돌려드립니다.\n\n얼룩은 부위별로 먼저 처리하고, 소재에 맞는 온도로만 세탁합니다. 못 지우는 얼룩은 미리 말씀드리고 시작해요.'
      },
      features: [
        { t: '문 앞 픽업·배송', d: '울산 전지역. 맡기고 2일 안에 돌려드립니다.' },
        { t: '소재별 세탁', d: '오리털·울·린넨은 온도와 세제를 따로 씁니다.' },
        { t: '얼룩 사전 확인', d: '지워지지 않는 얼룩은 시작 전에 알려 드려요.' }
      ],
      menu: [
        { name: '이불 세탁 (퀸 1채)', price: '12,000원', note: '픽업·배송 포함' },
        { name: '운동화 세탁 (1켤레)', price: '9,000원', note: '3켤레 이상 8,000원' },
        { name: '커튼 세탁 (1장)', price: '15,000원', note: '암막 커튼 별도' }
      ],
      menu_note: '',
      quote: {
        text: '10년 쓴 이불인데 돌려받고 새 이불인 줄 알았어요. 문 앞에 두고 나갔는데 그냥 가져다 놓으셨어요.',
        from: '이O미 · 옥동'
      },
      cta: { label: '카톡으로 픽업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 남구 옥동 000-00, 1층',
        hours: '월–토 09:00 – 19:00',
        note: '일요일 휴무 · 픽업은 18시까지 신청'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @새하얀세탁' }
    }
  },

  frame09: {
    key: 'frame09',
    lpCat: 'life',
    label: 'FRAME/09 스튜디오',
    toneLabel: '매거진 블랙',
    industry: '사진관·웨딩',
    page: {
      version: 1,
      name: 'FRAME/09',
      eyebrow: '울산 성남동 · 인물 사진 스튜디오',
      tagline: '얼굴을 바꾸지 않고,\n빛과 표정만 남깁니다',
      theme: 'dark',
      menu_title: '촬영 상품',
      hero_image: '',
      story: {
        title: '보정은 적게, 조명은 오래',
        body: 'FRAME/09는 얼굴을 다른 사람으로 만드는 보정을 하지 않습니다. 대신 조명을 잡는 데 시간을 씁니다. 같은 얼굴도 빛이 어디서 오느냐에 따라 전혀 다르게 보이니까요.\n\n촬영은 한 팀만 받습니다. 스튜디오 전체를 쓰시고, 원하는 컷이 나올 때까지 서두르지 않습니다.'
      },
      features: [
        { t: '하루 한 팀', d: '스튜디오를 통째로 씁니다. 다른 팀과 마주치지 않아요.' },
        { t: '보정 최소화', d: '피부톤과 빛만 정리합니다. 이목구비는 그대로.' },
        { t: '원본 전체 제공', d: '촬영 원본을 모두 드립니다. 고르는 건 천천히.' }
      ],
      menu: [
        { name: '프로필 30분', price: '90,000원', note: '보정 3컷' },
        { name: '커플 60분', price: '180,000원', note: '보정 8컷' },
        { name: '브랜드·제품 3시간', price: '450,000원', note: '컷수 협의' }
      ],
      menu_note: '',
      quote: {
        text: '사진관 가면 얼굴이 낯설어지는 게 싫었는데, 여기서는 제 얼굴 그대로였어요. 그게 제일 좋았습니다.',
        from: '정O호 · 프로필 촬영'
      },
      palette: [
        { c: '#F4F1EA', n: 'WHITE' },
        { c: '#E9A7B4', n: 'PINK' },
        { c: '#F2C94C', n: 'YELLOW' },
        { c: '#E0703A', n: 'ORANGE' },
        { c: '#4C7EA8', n: 'BLUE' },
        { c: '#5E7A5E', n: 'GREEN' },
        { c: '#8C8C8C', n: 'GREY' },
        { c: '#14141A', n: 'BLACK' }
      ],
      cta: { label: '촬영 문의하기', href: 'https://instagram.com/', kind: 'link' },
      place: {
        address: '울산 중구 성남동 00-0, 2층 (예약제)',
        hours: '수–일 10:00 – 19:00',
        note: '월·화 휴무 · 촬영은 예약제로만'
      },
      contact: { phone: '052-000-0000', detail: '인스타 DM @frame09.studio' }
    }
  },

  /* ── 5. 카페 · 웜 에스프레소 ───────────────────────────── */
  cafe: {
    key: 'cafe',
    lpCat: 'life',
    label: '온기 로스터리',
    toneLabel: '웜 에스프레소',
    industry: '식당·카페',
    page: {
      version: 1,
      name: '온기 로스터리',
      eyebrow: '울산 태화동 · 직접 볶는 스페셜티',
      tagline: '커피는 볶은 날로부터\n2주 안에 마시는 게 제일 좋아요',
      theme: 'cafe',
      menu_title: '메뉴와 가격',
      hero_image: '',
      story: {
        title: '매주 화요일에 굽습니다',
        body: '원두는 한 번에 3kg씩만 굽습니다. 많이 구워 두면 편하지만, 열흘만 지나도 향이 확 죽어요.\n\n그래서 화요일과 금요일에 나눠 굽고, 봉투에 구운 날짜를 그대로 적어 드립니다. 2주를 넘긴 원두는 다음에 오실 때 새 원두로 바꿔 드려요.'
      },
      features: [
        { t: '로스팅 날짜 표기', d: '봉투에 구운 날을 그대로 적어 드립니다.' },
        { t: '3kg 소량 로스팅', d: '한 번에 조금씩, 자주 굽습니다.' },
        { t: '홈카페 상담', d: '머신·그라인더 이야기도 편하게 물어보세요.' }
      ],
      menu: [
        { name: '드립커피 (핸드드립)', price: '5,500원', note: '오늘의 싱글 오리진' },
        { name: '플랫화이트', price: '5,000원', note: '우유 160ml' },
        { name: '원두 200g', price: '16,000원~', note: '로스팅 날짜 기재' }
      ],
      menu_note: '',
      stats: [
        { v: '3kg', k: '1회 로스팅량' },
        { v: '2주', k: '권장 음용 기간' },
        { v: '화·금', k: '로스팅 요일' }
      ],
      quote: {
        text: '집에서 내리면 늘 밍밍했는데, 여기 원두로 바꾸고 나서 왜 그랬는지 알았어요.',
        from: '김O수 · 8개월째'
      },
      cta: { label: '원두 주문하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 중구 태화로 000, 1층',
        hours: '화–일 10:00 – 19:00',
        note: '월요일 휴무 · 원두는 택배도 됩니다'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @온기로스터리' }
    }
  },

  /* ── 6. 인테리어 · 스톤 그레이 ─────────────────────────── */
  interior: {
    key: 'interior',
    lpCat: 'beforeafter',
    label: '선과 면 인테리어',
    toneLabel: '스톤 그레이',
    industry: '인테리어·시공',
    page: {
      version: 1,
      name: '선과 면 인테리어',
      eyebrow: '울산 구영리 · 도배·장판·부분 시공',
      tagline: '견적서에 없던 금액은\n마지막 날에도 없습니다',
      theme: 'interior',
      menu_title: '시공 항목과 기준 금액',
      hero_image: '',
      story: {
        title: '우리가 이렇게 하는 이유',
        body: '인테리어에서 제일 많이 나오는 말이 "이건 처음에 안 들었는데요"입니다. 선과 면은 실측하고 나서 자재·인건비·철거비를 한 장에 다 적어 드립니다.\n\n시공 중에 추가가 생기면 사진과 금액을 먼저 보내고, 사장님 확인 없이는 손대지 않습니다.'
      },
      features: [
        { t: '추가금 없는 견적', d: '실측 후 자재·인건비·철거비를 한 장에 적습니다.' },
        { t: '직영 시공 팀', d: '중간에 다른 업체로 넘기지 않습니다.' },
        { t: '매일 사진 공유', d: '어디까지 했는지 카톡으로 보내 드려요.' }
      ],
      menu: [
        { name: '도배 (24평 기준)', price: '1,150,000원', note: '실크·합지 선택' },
        { name: '장판 (24평 기준)', price: '980,000원', note: '2.0T 기준' },
        { name: '강마루 (24평 기준)', price: '2,400,000원', note: '걸레받이 포함' }
      ],
      menu_note: '정확한 금액은 실측 후 확정합니다',
      stats: [
        { v: '24평', k: '기본 시공 기준' },
        { v: '0원', k: '추가금' },
        { v: '직영', k: '시공 팀' }
      ],
      quote: {
        text: '견적서 금액이랑 청구서 금액이 똑같았어요. 그게 제일 놀라웠습니다.',
        from: '박O진 · 구영리 24평'
      },
      cta: { label: '실측 상담 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 울주군 구영리 000-00, 1층',
        hours: '평일 09:00 – 18:00 (상담 예약제)',
        note: '토요일은 실측만 진행합니다'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @선과면' }
    }
  },

  /* ── 7. 병원 · 세이지 민트 ─────────────────────────────── */
  clinic: {
    key: 'clinic',
    lpCat: 'premium',
    label: '바른결 한의원',
    toneLabel: '세이지 민트',
    industry: '병원·의원',
    page: {
      version: 1,
      name: '바른결 한의원',
      eyebrow: '울산 달동 · 추나·침 치료',
      tagline: '아픈 곳만 보지 않고,\n왜 아픈지를 같이 봅니다',
      theme: 'clinic',
      menu_title: '진료 항목',
      hero_image: '',
      story: {
        title: '첫 진료에 20분을 씁니다',
        body: '허리가 아프다고 다 같은 허리가 아닙니다. 오래 앉아서 생긴 것인지, 다리를 다쳐서 생긴 것인지에 따라 치료가 달라요.\n\n바른결은 초진에 20분을 잡고 앉은 자세, 걸음, 잠자는 자세까지 확인합니다. 치료는 그다음에 정합니다.'
      },
      features: [
        { t: '1인 20분 진료', d: '급하게 보지 않습니다.' },
        { t: '치료 전 설명', d: '왜 이 치료를 하는지 먼저 말씀드려요.' },
        { t: '재진 체크', d: '지난번보다 나아졌는지 매번 확인합니다.' }
      ],
      menu: [
        { name: '초진 상담 + 진찰', price: '12,000원', note: '약 20분' },
        { name: '침 치료', price: '8,000원~', note: '부위·개수에 따라' },
        { name: '추나요법', price: '25,000원~', note: '보험 적용 여부 확인' }
      ],
      menu_note: '비급여 항목은 진료 전에 금액을 안내합니다',
      quote: {
        text: '다른 데선 침만 놓고 끝이었는데, 여기선 왜 아픈지부터 설명해 주셨어요.',
        from: '이O영 · 2개월째'
      },
      badges: ['추나·침 치료', '초진 20분', '토요일 진료'],
      cta: { label: '진료 예약하기', href: '052-000-0000', kind: 'phone' },
      place: {
        address: '울산 남구 달동 000-00, 3층',
        hours: '평일 09:00 – 19:00 · 토 09:00 – 13:00',
        note: '점심시간 13:00 – 14:00 · 일·공휴일 휴무'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @바른결한의원' }
    }
  },

  /* ── 8. 전문직 · 네이비 & 골드 ─────────────────────────── */
  lawyer: {
    key: 'lawyer',
    lpCat: 'trust',
    label: '윤슬 법률사무소',
    toneLabel: '네이비 & 골드',
    industry: '전문직·상담',
    page: {
      version: 1,
      name: '윤슬 법률사무소',
      eyebrow: '울산 법조타운 · 이혼·상속·형사',
      tagline: '상담실 문을 나설 때쯤엔\n다음 절차가 보이게',
      theme: 'lawyer',
      menu_title: '상담·수임 항목',
      hero_image: '',
      story: {
        title: '먼저 듣고, 그다음에 말합니다',
        body: '법률 상담을 받고 나면 더 답답해지는 경우가 있습니다. 용어는 어렵고, 내 사건이 어디까지 왔는지는 모르겠고요.\n\n윤슬은 첫 상담에서 사건을 시간 순서대로 정리해 한 장으로 적어 드립니다. 그 종이 한 장이면 변호사가 바뀌어도 상황이 이어집니다.'
      },
      features: [
        { t: '첫 상담 60분', d: '말씀하실 시간을 넉넉히 잡습니다.' },
        { t: '사건 정리 노트', d: '시간 순서로 한 장에 정리해 드려요.' },
        { t: '진행 상황 공유', d: '다음 기일과 준비물을 미리 알려 드립니다.' }
      ],
      menu: [
        { name: '첫 상담 (60분)', price: '110,000원', note: '사건 정리 노트 포함' },
        { name: '사건 수임', price: '별도 협의', note: '사건 규모에 따라' },
        { name: '서면 검토', price: '150,000원~', note: '계약서·내용증명' }
      ],
      menu_note: '',
      quote: {
        text: '상담만 받고 나왔는데 머릿속이 정리가 됐어요. 뭘 준비해야 하는지 종이에 다 적혀 있었습니다.',
        from: '최O미 · 상속 상담'
      },
      badges: ['이혼·상속·형사', '첫 상담 60분', '사건 정리 노트'],
      cta: { label: '상담 예약하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 남구 법대로 00, 5층',
        hours: '평일 09:30 – 18:30 (예약제)',
        note: '토·일·공휴일 휴무 · 야간 상담은 협의'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @윤슬법률사무소' }
    }
  },

  /* ── 9. 자동차 수출 · 테크 블루 다크 ───────────────────── */
  exportcar: {
    key: 'exportcar',
    lpCat: 'evidence',
    label: '수출카 다이렉트',
    toneLabel: '테크 블루 다크',
    industry: '자동차·수출',
    page: {
      version: 1,
      name: '수출카 다이렉트',
      eyebrow: '중고차 수출 · 말소·선적·통관 대행',
      tagline: '차 한 대부터,\n말소·선적·통관까지 한 번에',
      theme: 'exportcar',
      menu_title: '대행 항목과 금액',
      hero_image: '',
      story: {
        title: '서류에서 막히지 않게',
        body: '수출은 차를 보내는 일보다 서류가 오래 걸립니다. 말소 등록, 수출 신고, 선적 서류, 통관 — 하나만 빠져도 배는 그냥 떠납니다.\n\n수출카 다이렉트는 접수부터 선적까지 한 창구에서 처리하고, 단계마다 사진과 서류 사본을 보내 드립니다.'
      },
      features: [
        { t: '서류 일괄 대행', d: '말소·수출신고·통관을 한 번에 처리합니다.' },
        { t: '단계별 알림', d: '어디까지 됐는지 사진과 서류로 보내 드려요.' },
        { t: '항구 비교', d: '일정에 맞는 항구와 선사를 골라 드립니다.' }
      ],
      menu: [
        { name: '수출 대행 (경차·소형)', price: '견적', note: '차종·항구에 따라' },
        { name: '말소 등록 대행', price: '80,000원', note: '서류 포함' },
        { name: '선적·통관 대행', price: '견적', note: '컨테이너·RORO' }
      ],
      menu_note: '차량 사진과 항구만 알려 주시면 당일 견적 드립니다',
      stats: [
        { v: '10일', k: '평균 선적까지' },
        { v: '3곳', k: '울산·부산·인천' },
        { v: '1창구', k: '접수부터 통관까지' }
      ],
      quote: {
        text: '처음 수출할 때 서류 때문에 두 달을 날렸는데, 여기선 열흘 만에 배에 실었습니다.',
        from: '정O호 · 중고차 매매상'
      },
      cta: { label: '수출 견적 받기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '',
        hours: '평일 09:00 – 18:00',
        note: '',
        online_only: true
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @수출카다이렉트' }
    }
  },

  /* ── 10. 꽃집 · 소프트 피치 ────────────────────────────── */
  flower: {
    key: 'flower',
    lpCat: 'life',
    label: '아틀리에 블룸',
    toneLabel: '소프트 피치',
    industry: '꽃집·플라워',
    page: {
      version: 1,
      name: '아틀리에 블룸',
      eyebrow: '울산 삼산동 · 꽃다발·꽃바구니',
      tagline: '꽃 이름부터 고르지 않아도\n괜찮아요',
      theme: 'flower',
      menu_title: '꽃다발·꽃바구니',
      hero_image: '',
      story: {
        title: '받는 분 이야기부터 듣습니다',
        body: '꽃을 사러 오시면 대부분 "예쁜 걸로 주세요"라고 하십니다. 그게 제일 어려운 주문이에요.\n\n아틀리에 블룸은 누구에게, 왜 보내는지부터 여쭙습니다. 좋아하는 색이 있는지, 회사 책상에 둘 건지, 차에 실어 갈 건지에 따라 꽃도 달라지니까요.'
      },
      features: [
        { t: '예산 먼저', d: '금액 말씀하시면 그 안에서 제일 낫게 짭니다.' },
        { t: '당일 준비', d: '오전 주문은 오후에 받으실 수 있어요.' },
        { t: '보내기 전 사진', d: '다 만든 모습을 먼저 보여 드립니다.' }
      ],
      menu: [
        { name: '꽃다발 (기본)', price: '35,000원~', note: '계절 꽃 기준' },
        { name: '꽃바구니', price: '55,000원~', note: '배송 포함' },
        { name: '개업 화환', price: '80,000원~', note: '당일 배달' }
      ],
      menu_note: '',
      quote: {
        text: '그냥 예쁜 걸로 하겠다고 했는데, 받는 분이 좋아하는 색까지 물어봐 주셔서 놀랐어요.',
        from: '한O정 · 생일 선물'
      },
      cta: { label: '카톡으로 주문하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 남구 삼산로 000, 1층',
        hours: '월–토 09:00 – 20:00',
        note: '일요일은 예약 주문만 · 배송은 울산 전지역'
      },
      contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bloom' }
    }
  },

  /* ── 11. 펜션 · 내추럴 샌드 ────────────────────────────── */
  stay: {
    key: 'stay',
    lpCat: 'life',
    label: '윤슬 스테이',
    toneLabel: '내추럴 샌드',
    industry: '펜션·숙소',
    page: {
      version: 1,
      name: '윤슬 스테이',
      eyebrow: '울산 울주 · 독채 스테이',
      tagline: '아무것도 안 해도 되는\n하루를 빌려 드립니다',
      theme: 'stay',
      menu_title: '요금 안내',
      hero_image: '',
      story: {
        title: '한 팀만 받는 집',
        body: '윤슬 스테이는 한 번에 한 팀만 받습니다. 옆방에 누가 있는지 신경 쓰지 않아도 되고, 마당과 바비큐 시설도 두 분만 씁니다.\n\n청소와 정리는 주인이 직접 합니다. 그래서 다음 손님을 받기 전에 하루를 비워 둡니다.'
      },
      features: [
        { t: '독채 한 팀', d: '다른 손님과 마주치지 않습니다.' },
        { t: '주인 직접 관리', d: '청소와 정리를 주인이 직접 합니다.' },
        { t: '조용한 자리', d: '번화가에서 떨어져 밤이 조용합니다.' }
      ],
      menu: [
        { name: '평일 1박 (2인)', price: '180,000원', note: '바비큐 그릴 포함' },
        { name: '주말·공휴일 1박', price: '220,000원', note: '2인 기준' },
        { name: '추가 인원', price: '20,000원', note: '1인당 · 최대 4인' }
      ],
      menu_note: '',
      quote: {
        text: '아이들 재우고 마당에서 맥주 한 캔 했는데, 그게 그렇게 좋더라고요.',
        from: '서O진 · 2박'
      },
      cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 울주군 상북면 000-00',
        hours: '체크인 15:00 · 체크아웃 11:00',
        note: '반려동물 동반 가능 · 바비큐 가능'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @윤슬스테이' }
    }
  },

  /* ── 12. 교육 · 바이올렛 에이전시 ──────────────────────── */
  academy: {
    key: 'academy',
    lpCat: 'life',
    label: '숏폼레시피 아카데미',
    toneLabel: '바이올렛 에이전시',
    industry: '교육·클래스',
    page: {
      version: 1,
      name: '숏폼레시피 아카데미',
      eyebrow: '숏폼레시피 · 3주 완성 클래스',
      tagline: '릴스 한 편을 처음부터 끝까지\n혼자 만들 수 있게',
      theme: 'academy',
      menu_title: '과정과 수강료',
      hero_image: '',
      story: {
        title: '촬영보다 기획이 오래 걸립니다',
        body: '릴스를 못 만드는 이유는 편집이 어려워서가 아닙니다. 무엇을 말할지 정하는 데서 멈추는 경우가 대부분이에요.\n\n아카데미는 3주를 기획 1주, 촬영 1주, 편집·업로드 1주로 나눠 진행합니다. 매주 과제를 내고, 올린 영상에 1:1로 피드백합니다.'
      },
      features: [
        { t: '3주 6회', d: '기획·촬영·편집을 순서대로 배웁니다.' },
        { t: '1:1 피드백', d: '올린 영상을 한 편씩 보고 짚어 드려요.' },
        { t: '내 계정으로 실습', d: '수업이 끝나면 내 계정에 영상이 남습니다.' }
      ],
      menu: [
        { name: '3주 기초반', price: '390,000원', note: '6회 · 소수 정원' },
        { name: '1:1 코칭 (1회)', price: '120,000원', note: '90분' },
        { name: '기업 출강', price: '별도 협의', note: '인원·시간에 따라' }
      ],
      menu_note: '',
      stats: [
        { v: '3주', k: '기획·촬영·편집' },
        { v: '6회', k: '주 2회 수업' },
        { v: '1:1', k: '매주 피드백' }
      ],
      quote: {
        text: '첫 주에 기획안 쓰는 법만 배웠는데, 그 뒤로는 촬영이 10분 만에 끝나요.',
        from: '김O라 · 2기 수료'
      },
      cta: { label: '클래스 신청하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '',
        hours: '',
        note: '',
        online_only: true
      },
      contact: { phone: '', detail: '카카오톡 채널 @shortform.recipe' }
    }
  },

  /* ── 2단계 추가: 신뢰·상담형(세무) ─────────────────────── */
  tax: {
    key: 'tax',
    lpCat: 'trust',
    label: '한결 세무회계',
    toneLabel: '네이비 & 골드',
    industry: '전문직·상담',
    page: {
      version: 1,
      name: '한결 세무회계',
      eyebrow: '울산 남구 · 개인사업자 세무·노무',
      tagline: '신고 달이 아니어도\n전화할 수 있는 세무사',
      theme: 'lawyer',
      menu_title: '상담·수임 항목',
      hero_image: '',
      story: {
        title: '숫자보다 장부를 먼저 봅니다',
        body: '신고 때만 연락하는 세무사는 놓치는 경비가 생깁니다. 한결은 매달 장부를 한 번씩 열어 보고, 빠진 증빙과 줄일 수 있는 세금을 먼저 알려 드립니다.\n\n연말에 몰아서 정리하지 않아도 되게, 달마다 짧게 확인하는 방식으로 일합니다.'
      },
      features: [
        { t: '매달 장부 점검', d: '신고 전에 빠진 증빙을 먼저 알려 드립니다.' },
        { t: '신고 전 사전 안내', d: '얼마를 내게 되는지 미리 말씀드려요.' },
        { t: '노무 상담 함께', d: '직원 계약·급여 질문도 같은 창구에서.' }
      ],
      menu: [
        { name: '기장 대행 (개인사업자)', price: '110,000원/월', note: '매출 1억 이하 기준' },
        { name: '종합소득세 신고', price: '150,000원~', note: '장부 유무에 따라' },
        { name: '노무 상담 (1회)', price: '80,000원', note: '계약서 검토 포함' }
      ],
      menu_note: '',
      quote: {
        text: '작년에 몰라서 놓친 경비를 올해는 미리 알려 주셨어요. 세금이 줄었습니다.',
        from: '정O수 · 카페 운영 3년째'
      },
      badges: ['기장 대행', '종합소득세', '노무 상담'],
      cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 남구 삼산로 00, 4층',
        hours: '평일 09:00 – 18:00 (상담 예약제)',
        note: '토·일·공휴일 휴무 · 방문 전 예약'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @한결세무' },
      process_steps: [
        { t: '자료 정리', d: '매출·카드 내역을 카톡으로 보내 주세요.' },
        { t: '장부 점검', d: '빠진 증빙과 경비 처리할 항목을 표시해 드립니다.' },
        { t: '신고·납부 안내', d: '금액과 납부일을 미리 알려 드려요.' },
        { t: '다음 달 체크', d: '한 달 뒤 다시 한 번 확인합니다.' }
      ],
      trust_caption: '실제 상담 장면'
    }
  },

  /* ── 2단계 추가: 프리미엄 의료형(피부과) ───────────────── */
  derma: {
    key: 'derma',
    lpCat: 'premium',
    label: '온유 피부과',
    toneLabel: '로지 뷰티',
    industry: '병원·의원',
    page: {
      version: 1,
      name: '온유 피부과',
      eyebrow: '울산 삼산동 · 피부 시술 상담',
      tagline: '시술보다 먼저,\n피부가 편한 순서를 정합니다',
      theme: 'rose',
      example_photo: 'clinic',
      menu_title: '진료 항목',
      hero_image: '',
      story: {
        title: '상담에 30분을 씁니다',
        body: '같은 고민도 피부 상태에 따라 순서가 다릅니다. 온유는 상담에서 피부를 측정하고, 지금 해도 되는 시술과 나중에 하는 게 나은 시술을 나눠서 알려 드립니다.\n\n시술 전 확인표를 같이 채우고, 다운타임과 사후관리까지 설명한 뒤에 시작합니다.'
      },
      features: [
        { t: '상담 30분', d: '급하게 정하지 않고 함께 순서를 정합니다.' },
        { t: '시술 전 확인표', d: '다운타임·재시술 간격을 서면으로 드려요.' },
        { t: '사후관리 안내', d: '다음 날 상태를 문자로 확인합니다.' }
      ],
      menu: [
        { name: '피부 상담 (30분)', price: '10,000원', note: '측정 포함' },
        { name: '레이저 토닝 1회', price: '80,000원~', note: '부위·횟수에 따라' },
        { name: '재생 관리 1회', price: '120,000원~', note: '시술 후 관리' }
      ],
      menu_note: '비급여 항목은 시술 전에 금액을 안내합니다',
      quote: {
        text: '물어볼 다섯 가지를 알려 주셔서 그대로 물었더니, 설명이 훨씬 자세했어요.',
        from: '김O아 · 2회차'
      },
      cta: { label: '상담 예약하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 남구 삼산로 00, 6층',
        hours: '평일 10:00 – 19:00 · 토 10:00 – 15:00',
        note: '점심시간 13:00 – 14:00 · 일·공휴일 휴무'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @온유피부과' },
      process_steps: [
        { t: '상담·피부 측정', d: '지금 상태를 사진과 수치로 확인합니다.' },
        { t: '시술 계획 안내', d: '순서와 간격, 비용을 한 장으로 정리해 드려요.' },
        { t: '시술', d: '다운타임과 주의사항을 설명하고 진행합니다.' },
        { t: '경과 확인', d: '다음 날과 일주일 뒤 상태를 확인합니다.' }
      ]
    }
  },

  /* ── 2단계 추가: 사례·증거형(중고차 4컷) ───────────────── */
  usedcar: {
    key: 'usedcar',
    lpCat: 'evidence',
    label: '든든 중고차',
    toneLabel: '테크 블루 다크',
    industry: '자동차·중고차',
    page: {
      version: 1,
      name: '든든 중고차',
      eyebrow: '울산 중고차 · 실물 4컷 공개',
      tagline: '사진 네 장으로\n먼저 확인하고 오세요',
      theme: 'exportcar',
      menu_title: '매물과 가격',
      hero_image: '',
      story: {
        title: '가격보다 먼저 사진 네 장',
        body: '중고차는 사진에서 갈립니다. 든든은 매물마다 전면·측면·계기판·엔진룸을 같은 날 찍어 그대로 올립니다. 손상 부위도 숨기지 않고 표시합니다.\n\n가격은 주행거리·정비 이력·사고 유무로 나눠 설명하고, 수출 문의는 말소·통관 비용까지 함께 알려 드립니다.'
      },
      features: [
        { t: '실물 4컷 공개', d: '전면·측면·계기판·엔진룸을 그대로 올립니다.' },
        { t: '가격 이유 설명', d: '왜 이 가격인지 네 가지로 나눠 알려 드려요.' },
        { t: '말소·이전 대행', d: '서류를 한 창구에서 처리합니다.' }
      ],
      menu: [
        { name: '2019 K5 1.6T', price: '1,250만원', note: '8.2만km · 무사고' },
        { name: '2018 아반떼 AD', price: '980만원', note: '11.4만km · 정비 이력 12건' },
        { name: '수출 문의', price: '견적', note: '차종·항구에 따라' }
      ],
      menu_note: '실물 영상과 4컷은 카톡으로 먼저 보내 드립니다',
      quote: {
        text: '계기판이랑 엔진룸 사진을 먼저 보내줘서 헛걸음 안 했어요.',
        from: '박O호 · 울주'
      },
      cta: { label: '실물 영상 받기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
      place: {
        address: '울산 울주군 구영리 00-0',
        hours: '평일 09:00 – 19:00 · 토 10:00 – 17:00',
        note: '일요일 휴무 · 방문 전 매물 확인'
      },
      contact: { phone: '052-000-0000', detail: '카카오톡 채널 @든든중고차' },
      process_steps: [
        { t: '입고·세차', d: '입고 당일 실물 상태를 사진으로 남깁니다.' },
        { t: '4컷 촬영', d: '전면·측면·계기판·엔진룸을 같은 자리에서 찍습니다.' },
        { t: '가격 산정', d: '주행거리·이력·사고 유무로 가격을 설명합니다.' },
        { t: '말소·이전', d: '서류와 말소를 한 번에 처리합니다.' }
      ],
      car_cases: [
        {
          title: '2019 기아 K5 1.6T',
          price: '1,250만원',
          note: '주행 8.2만km · 무사고 · 정비 이력 12건 · 실물 확인 후 계약',
          shots: { front: '', side: '', dash: '', engine: '' }
        }
      ]
    }
  }
};
/* ══════════════════════════════════════════════════════════════
   프리미엄 테마 시안 3종 + 사진 매칭 수정
   landing-samples.js 맨 끝에 통째로 붙여넣으세요
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'flower', noir: 'cafe', sage: 'pilates'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (m) raw.example_photo = m;
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 새 테마 시안 3종 추가 ───────────────────────────── */
  if (S.__premiumSamples) return;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: '',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'premium',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: '',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: '',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });
})();
/* ══════════════════════════════════════════════════════════════
   프리미엄 테마 시안 3종 + 사진 매칭 수정
   landing-samples.js 맨 끝에 통째로 붙여넣으세요
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'https://images.pexels.com/photos/6790941/pexels-photo-6790941.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/6453883/pexels-photo-6453883.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (!m) return raw;
        if (m.indexOf('http') === 0) {
          /* 업종 사진이 외부 주소면 hero_image 로 넣습니다 (직접 올린 사진이 없을 때만) */
          if (!raw.hero_image) raw.hero_image = m;
        } else {
          raw.example_photo = m;
        }
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 시안별 사진이 업종과 맞는지 한 번 더 맞춥니다 ──────────
     예전 시안 중 세무회계(tax)가 병원 사진을 쓰고 있었습니다. */
  var SAMPLE_PHOTO = {
    pilates: 'pilates', nail: 'nail', laundry: 'laundry', frame09: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    tax: 'lawyer',        /* 전문직·상담 → 서재 사진 */
    derma: 'clinic',      /* 병원·의원 → 진료실 사진 */
    usedcar: 'exportcar', /* 자동차 → 차량 사진 */
    atelier: 'https://images.pexels.com/photos/6790941/pexels-photo-6790941.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/6453883/pexels-photo-6453883.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  Object.keys(SAMPLE_PHOTO).forEach(function (k) {
    var s0 = S[k];
    if (!s0 || !s0.page) return;
    var v = SAMPLE_PHOTO[k];
    if (v.indexOf('http') === 0) {
      s0.page.hero_image = v;
      delete s0.page.example_photo;
    } else {
      s0.page.example_photo = v;
      s0.page.hero_image = '';
    }
  });

  /* ── 2. 새 테마 시안 3종 추가 ───────────────────────────── */
  if (S.__premiumSamples) return;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: 'https://images.pexels.com/photos/6790941/pexels-photo-6790941.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'premium',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: 'https://images.pexels.com/photos/6453883/pexels-photo-6453883.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });
})();
/* ══════════════════════════════════════════════════════════════
   프리미엄 테마 시안 3종 + 사진 매칭 수정
   landing-samples.js 맨 끝에 통째로 붙여넣으세요
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'https://images.pexels.com/photos/5974012/pexels-photo-5974012.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/8851561/pexels-photo-8851561.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/7593193/pexels-photo-7593193.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (!m) return raw;
        if (m.indexOf('http') === 0) {
          /* 업종 사진이 외부 주소면 hero_image 로 넣습니다 (직접 올린 사진이 없을 때만) */
          if (!raw.hero_image) raw.hero_image = m;
        } else {
          raw.example_photo = m;
        }
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 시안별 사진이 업종과 맞는지 한 번 더 맞춥니다 ──────────
     예전 시안 중 세무회계(tax)가 병원 사진을 쓰고 있었습니다. */
  var SAMPLE_PHOTO = {
    pilates: 'pilates', nail: 'nail', laundry: 'laundry', frame09: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    tax: 'lawyer',        /* 전문직·상담 → 서재 사진 */
    derma: 'clinic',      /* 병원·의원 → 진료실 사진 */
    usedcar: 'exportcar', /* 자동차 → 차량 사진 */
    atelier: 'https://images.pexels.com/photos/5974012/pexels-photo-5974012.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/8851561/pexels-photo-8851561.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/7593193/pexels-photo-7593193.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  Object.keys(SAMPLE_PHOTO).forEach(function (k) {
    var s0 = S[k];
    if (!s0 || !s0.page) return;
    var v = SAMPLE_PHOTO[k];
    if (v.indexOf('http') === 0) {
      s0.page.hero_image = v;
      delete s0.page.example_photo;
    } else {
      s0.page.example_photo = v;
      s0.page.hero_image = '';
    }
  });

  /* ── 2. 새 테마 시안 3종 추가 ───────────────────────────── */
  if (S.__premiumSamples) return;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: 'https://images.pexels.com/photos/5974012/pexels-photo-5974012.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'premium',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: 'https://images.pexels.com/photos/8851561/pexels-photo-8851561.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: 'https://images.pexels.com/photos/7593193/pexels-photo-7593193.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });
})();
/* ══════════════════════════════════════════════════════════════
   프리미엄 테마 시안 3종 + 사진 매칭 수정
   landing-samples.js 맨 끝에 통째로 붙여넣으세요
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'https://images.pexels.com/photos/5974012/pexels-photo-5974012.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/8851561/pexels-photo-8851561.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/7593193/pexels-photo-7593193.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (!m) return raw;
        if (m.indexOf('http') === 0) {
          /* 업종 사진이 외부 주소면 hero_image 로 넣습니다 (직접 올린 사진이 없을 때만) */
          if (!raw.hero_image) raw.hero_image = m;
        } else {
          raw.example_photo = m;
        }
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 시안별 사진이 업종과 맞는지 한 번 더 맞춥니다 ──────────
     예전 시안 중 세무회계(tax)가 병원 사진을 쓰고 있었습니다. */
  var SAMPLE_PHOTO = {
    pilates: 'pilates', nail: 'nail', laundry: 'laundry', frame09: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    tax: 'lawyer',        /* 전문직·상담 → 서재 사진 */
    derma: 'clinic',      /* 병원·의원 → 진료실 사진 */
    usedcar: 'exportcar', /* 자동차 → 차량 사진 */
    atelier: 'https://images.pexels.com/photos/5974012/pexels-photo-5974012.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/8851561/pexels-photo-8851561.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/7593193/pexels-photo-7593193.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  Object.keys(SAMPLE_PHOTO).forEach(function (k) {
    var s0 = S[k];
    if (!s0 || !s0.page) return;
    var v = SAMPLE_PHOTO[k];
    if (v.indexOf('http') === 0) {
      s0.page.hero_image = v;
      delete s0.page.example_photo;
    } else {
      s0.page.example_photo = v;
      s0.page.hero_image = '';
    }
  });

  /* ── 2. 새 테마 시안 3종 추가 ─────────────────────────────
     같은 블록이 파일에 여러 번 붙어 있을 수 있습니다.
     그때는 가장 최근 판(버전이 높은 것)이 이깁니다. */
  var VER = 4;
  if ((window.__lpSamplesVer || 0) >= VER) return;
  window.__lpSamplesVer = VER;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: 'https://images.pexels.com/photos/5974012/pexels-photo-5974012.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'premium',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: 'https://images.pexels.com/photos/8851561/pexels-photo-8851561.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: 'https://images.pexels.com/photos/7593193/pexels-photo-7593193.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });

  /* 앞선 판이 남긴 내부 표시(__ 로 시작)는 목록에서 빼 둡니다 */
  Object.keys(S).forEach(function (k) {
    if (k.charAt(0) === '_') { try { delete S[k]; } catch (e) {} }
  });
})();
/* ══════════════════════════════════════════════════════════════
   프리미엄 테마 시안 3종 + 사진 매칭 수정
   landing-samples.js 맨 끝에 통째로 붙여넣으세요
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'https://images.pexels.com/photos/12277128/pexels-photo-12277128.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/35215418/pexels-photo-35215418.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (!m) return raw;
        if (m.indexOf('http') === 0) {
          /* 업종 사진이 외부 주소면 hero_image 로 넣습니다 (직접 올린 사진이 없을 때만) */
          if (!raw.hero_image) raw.hero_image = m;
        } else {
          raw.example_photo = m;
        }
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 시안별 사진이 업종과 맞는지 한 번 더 맞춥니다 ──────────
     예전 시안 중 세무회계(tax)가 병원 사진을 쓰고 있었습니다. */
  var SAMPLE_PHOTO = {
    pilates: 'pilates', nail: 'nail', laundry: 'laundry', frame09: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    tax: 'lawyer',        /* 전문직·상담 → 서재 사진 */
    derma: 'clinic',      /* 병원·의원 → 진료실 사진 */
    usedcar: 'exportcar', /* 자동차 → 차량 사진 */
    atelier: 'https://images.pexels.com/photos/12277128/pexels-photo-12277128.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://images.pexels.com/photos/35215418/pexels-photo-35215418.jpeg?auto=compress&cs=tinysrgb&w=1600'
  };

  Object.keys(SAMPLE_PHOTO).forEach(function (k) {
    var s0 = S[k];
    if (!s0 || !s0.page) return;
    var v = SAMPLE_PHOTO[k];
    if (v.indexOf('http') === 0) {
      s0.page.hero_image = v;
      delete s0.page.example_photo;
    } else {
      s0.page.example_photo = v;
      s0.page.hero_image = '';
    }
  });

  /* ── 2. 새 테마 시안 3종 추가 ─────────────────────────────
     같은 블록이 파일에 여러 번 붙어 있을 수 있습니다.
     그때는 가장 최근 판(버전이 높은 것)이 이깁니다. */
  var VER = 7;
  if ((window.__lpSamplesVer || 0) >= VER) return;
  window.__lpSamplesVer = VER;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: 'https://images.pexels.com/photos/12277128/pexels-photo-12277128.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'premium',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: 'https://images.pexels.com/photos/35215418/pexels-photo-35215418.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });

  /* 앞선 판이 남긴 내부 표시(__ 로 시작)는 목록에서 빼 둡니다 */
  Object.keys(S).forEach(function (k) {
    if (k.charAt(0) === '_') { try { delete S[k]; } catch (e) {} }
  });
})();
/* ══════════════════════════════════════════════════════════════
   프리미엄 테마 시안 3종 + 사진 매칭 수정
   landing-samples.js 맨 끝에 통째로 붙여넣으세요
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (!m) return raw;
        if (m.indexOf('http') === 0) {
          /* 업종 사진이 외부 주소면 hero_image 로 넣습니다 (직접 올린 사진이 없을 때만) */
          if (!raw.hero_image) raw.hero_image = m;
        } else {
          raw.example_photo = m;
        }
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 시안별 사진이 업종과 맞는지 한 번 더 맞춥니다 ──────────
     예전 시안 중 세무회계(tax)가 병원 사진을 쓰고 있었습니다. */
  var SAMPLE_PHOTO = {
    pilates: 'pilates', nail: 'nail', laundry: 'laundry', frame09: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    tax: 'lawyer',        /* 전문직·상담 → 서재 사진 */
    derma: 'clinic',      /* 병원·의원 → 진료실 사진 */
    usedcar: 'exportcar', /* 자동차 → 차량 사진 */
    atelier: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS'
  };

  Object.keys(SAMPLE_PHOTO).forEach(function (k) {
    var s0 = S[k];
    if (!s0 || !s0.page) return;
    var v = SAMPLE_PHOTO[k];
    if (v.indexOf('http') === 0) {
      s0.page.hero_image = v;
      delete s0.page.example_photo;
    } else {
      s0.page.example_photo = v;
      s0.page.hero_image = '';
    }
  });

  /* ── 2. 새 테마 시안 3종 추가 ─────────────────────────────
     같은 블록이 파일에 여러 번 붙어 있을 수 있습니다.
     그때는 가장 최근 판(버전이 높은 것)이 이깁니다. */
  var VER = 9;
  if ((window.__lpSamplesVer || 0) >= VER) return;
  window.__lpSamplesVer = VER;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'premium',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });

  /* 앞선 판이 남긴 내부 표시(__ 로 시작)는 목록에서 빼 둡니다 */
  Object.keys(S).forEach(function (k) {
    if (k.charAt(0) === '_') { try { delete S[k]; } catch (e) {} }
  });
})();
/* ══════════════════════════════════════════════════════════════
   프리미엄 테마 시안 3종 + 사진 매칭 수정
   landing-samples.js 맨 끝에 통째로 붙여넣으세요
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (!m) return raw;
        if (m.indexOf('http') === 0) {
          /* 업종 사진이 외부 주소면 hero_image 로 넣습니다 (직접 올린 사진이 없을 때만) */
          if (!raw.hero_image) raw.hero_image = m;
        } else {
          raw.example_photo = m;
        }
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 시안별 사진이 업종과 맞는지 한 번 더 맞춥니다 ──────────
     예전 시안 중 세무회계(tax)가 병원 사진을 쓰고 있었습니다. */
  var SAMPLE_PHOTO = {
    pilates: 'pilates', nail: 'nail', laundry: 'laundry', frame09: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    tax: 'lawyer',        /* 전문직·상담 → 서재 사진 */
    derma: 'clinic',      /* 병원·의원 → 진료실 사진 */
    usedcar: 'exportcar', /* 자동차 → 차량 사진 */
    atelier: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS'
  };

  Object.keys(SAMPLE_PHOTO).forEach(function (k) {
    var s0 = S[k];
    if (!s0 || !s0.page) return;
    var v = SAMPLE_PHOTO[k];
    if (v.indexOf('http') === 0) {
      s0.page.hero_image = v;
      delete s0.page.example_photo;
    } else {
      s0.page.example_photo = v;
      s0.page.hero_image = '';
    }
  });

  /* ── 2. 새 테마 시안 3종 추가 ─────────────────────────────
     같은 블록이 파일에 여러 번 붙어 있을 수 있습니다.
     그때는 가장 최근 판(버전이 높은 것)이 이깁니다. */
  var VER = 11;
  if ((window.__lpSamplesVer || 0) >= VER) return;
  window.__lpSamplesVer = VER;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'dining',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });

  /* 앞선 판이 남긴 내부 표시(__ 로 시작)는 목록에서 빼 둡니다 */
  Object.keys(S).forEach(function (k) {
    if (k.charAt(0) === '_') { try { delete S[k]; } catch (e) {} }
  });

  /* ── 3. 사진을 여러 장, 크기와 위치를 달리해 배치 ────────────────
     · 히어로 아래 전폭 띠 사진
     · 본문 중간 2단 사진(큰 세로 + 작은 정사각, 높이 어긋남)
     · 마무리 직전 작은 인셋 사진 + 설명
     새 테마 3종은 업종에 맞는 사진을 여러 장 쓰고,
     나머지 시안은 원래 사진을 다른 비율로 한 번 더 씁니다. */
  var GALLERY = {
    atelier: {
      band: 'https://images.pexels.com/photos/12277128/pexels-photo-12277128.jpeg?auto=compress&cs=tinysrgb&w=1600',
      bandCap: '원목 수납장과 의자',
      duo: [
        'https://images.pexels.com/photos/11011890/pexels-photo-11011890.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/29546532/pexels-photo-29546532.jpeg?auto=compress&cs=tinysrgb&w=1000'
      ],
      inset: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=600',
      insetT: '작업실 풍경',
      insetD: '원목을 고르고 다듬는 자리입니다. 상담은 이 공방에서 합니다.'
    },
    noir: {
      band: 'https://images.pexels.com/photos/6154067/pexels-photo-6154067.jpeg?auto=compress&cs=tinysrgb&w=1600',
      bandCap: '저녁 상차림',
      duo: [
        'https://images.pexels.com/photos/35420084/pexels-photo-35420084.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/2899737/pexels-photo-2899737.jpeg?auto=compress&cs=tinysrgb&w=1000'
      ],
      inset: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=600',
      insetT: '열두 석 다이닝',
      insetD: '한 번에 열두 분만 앉습니다. 테이블 간격을 넓게 두었습니다.'
    },
    sage: {
      band: 'https://images.pexels.com/photos/38470685/pexels-photo-38470685.jpeg?auto=compress&cs=tinysrgb&w=1600',
      bandCap: '수업 공간',
      duo: [
        'https://images.pexels.com/photos/7011939/pexels-photo-7011939.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/8437013/pexels-photo-8437013.jpeg?auto=compress&cs=tinysrgb&w=1000'
      ],
      inset: 'https://images.pexels.com/photos/7318664/pexels-photo-7318664.jpeg?auto=compress&cs=tinysrgb&w=600',
      insetT: '매트와 소도구',
      insetD: '매트·블록·담요는 모두 준비되어 있습니다. 준비물 없이 오세요.'
    }
  };

  var GX_CSS = [
    '.lp-gx--band{margin:0 -24px}',
    '.lp-gx--band figure{margin:0;position:relative;aspect-ratio:21/9;overflow:hidden;background:var(--soft)}',
    '.lp-gx--band img{width:100%;height:100%;object-fit:cover;display:block}',
    '.lp-gx--band figcaption{position:absolute;right:14px;bottom:12px;font-size:10.5px;letter-spacing:.06em;color:#fff;background:rgba(12,12,16,.46);padding:4px 11px;border-radius:999px;backdrop-filter:blur(4px)}',
    '.lp-gx--duo{display:grid;grid-template-columns:1.22fr .82fr;gap:10px;align-items:start;margin:30px 0 8px}',
    '.lp-gx--duo figure{margin:0;overflow:hidden;background:var(--soft)}',
    '.lp-gx--duo figure:first-child{aspect-ratio:4/5}',
    '.lp-gx--duo figure:last-child{aspect-ratio:1/1;margin-top:34px}',
    '.lp-gx--duo img{width:100%;height:100%;object-fit:cover;display:block}',
    '.lp-gx--inset{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:center;margin:26px 0 4px;padding:13px;border:1px solid var(--line);border-radius:var(--radius);background:var(--card)}',
    '.lp-gx--inset figure{margin:0;aspect-ratio:1/1;overflow:hidden;border-radius:calc(var(--radius) - 2px);background:var(--soft)}',
    '.lp-gx--inset img{width:100%;height:100%;object-fit:cover;display:block}',
    '.lp-gx--inset p{margin:0;font-size:12.5px;line-height:1.62;color:var(--muted)}',
    '.lp-gx--inset b{display:block;font-size:13px;font-weight:800;color:var(--ink);margin-bottom:3px;letter-spacing:-.01em}',
    '@media (max-width:520px){.lp-gx--band{margin:0 -20px}.lp-gx--duo{grid-template-columns:1fr 1fr;gap:8px}.lp-gx--duo figure:last-child{margin-top:20px}.lp-gx--inset{grid-template-columns:76px 1fr;gap:11px}}'
  ].join('');

  function gxAfterNth(html, needle, n, add) {
    var i = -1, k = 0;
    while (k < n) { i = html.indexOf(needle, i + 1); if (i < 0) return html; k++; }
    var end = i + needle.length;
    return html.slice(0, end) + add + html.slice(end);
  }

  function gxPhotoOf(raw, opts) {
    try {
      if (raw && raw.hero_image) return raw.hero_image;
      var t = (R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
      return R.examplePhotoUrl(t, { baseUrl: (opts && opts.baseUrl) || location.href }) || '';
    } catch (e) { return ''; }
  }

  function patchGallery(R) {
    if (!R || typeof R.docHtml !== 'function' || R.__gxPatched) return !!R;
    R.__gxPatched = 1;
    var gxBaseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      var html = gxBaseDoc.apply(R, arguments);
      try {
        opts = opts || {};
        if (opts.mini) return html;                     /* 작은 미리보기에는 넣지 않습니다 */
        var theme = (R.themeOf) ? R.themeOf(raw && raw.theme) : (raw && raw.theme);
        var g = GALLERY[theme];
        if (raw && raw.gallery === false) g = null;   /* 시안이 직접 끌 수 있습니다 */
        /* 사진 배치 변형(collage·metrics_grid·zigzag)은 사진을 직접 배치합니다. */
        try {
          var lay = (R.layoutOfP ? R.layoutOfP(raw) : '');
          if (lay === 'collage' || lay === 'metrics_grid' || lay === 'zigzag') g = null;
        } catch (e) {}
        if (!g) return html;   /* 새 시안 3종에만 넣습니다 */
        var band = '<div class="lp-gx lp-gx--band"><figure><img src="' + R.esc(g.band) +
          '" alt="" loading="lazy" />' +
          (g.bandCap ? '<figcaption>' + R.esc(g.bandCap) + '</figcaption>' : '') +
          '</figure></div>';
        html = html.replace('</header>', '</header>' + band);

        if (g.duo && g.duo.length === 2) {
          var duo = '<div class="lp-gx lp-gx--duo">' +
            '<figure><img src="' + R.esc(g.duo[0]) + '" alt="" loading="lazy" /></figure>' +
            '<figure><img src="' + R.esc(g.duo[1]) + '" alt="" loading="lazy" /></figure></div>';
          html = gxAfterNth(html, '</section>', 2, duo);
        }

        if (g.inset) {
          var inset = '<div class="lp-gx lp-gx--inset"><figure><img src="' + R.esc(g.inset) +
            '" alt="" loading="lazy" /></figure><p><b>' + R.esc(g.insetT) + '</b>' + R.esc(g.insetD) + '</p></div>';
          var at = html.indexOf('<section class="lp-close');
          if (at > 0) html = html.slice(0, at) + inset + html.slice(at);
        }

        html = html.replace('</style>', GX_CSS + '</style>');
      } catch (e) {}
      return html;
    };
    return true;
  }

  /* landing-samples.js 는 landing-render.js 보다 먼저 실행됩니다.
     렌더러가 준비되는 순간(또는 잠시 뒤)에 붙입니다. */
  if (!patchGallery(window.LPRender)) {
    try {
      var _gd = Object.getOwnPropertyDescriptor(window, 'LPRender');
      var _prevSet = _gd && _gd.set;
      var _cur = window.LPRender;
      Object.defineProperty(window, 'LPRender', {
        configurable: true, enumerable: true,
        get: function () { return _cur; },
        set: function (v) {
          if (_prevSet) { try { _prevSet.call(window, v); } catch (e) {} }
          _cur = v;
          try { patchGallery(v); } catch (e) {}
        }
      });
    } catch (e) {
      var _gn = 0;
      var _gi = setInterval(function () {
        if (patchGallery(window.LPRender) || ++_gn > 900) clearInterval(_gi);
      }, 16);
    }
  }



  /* ── 4. 시안 카드의 업종·특징 줄에 포인트 색 ──────────────────
     카드마다 "분류 · 톤 · 업종" 세 조각이 한 줄로 나옵니다.
     분류는 업종별 색 배지, 톤은 보라, 업종은 그 배지 색으로 칠합니다.
     주의: 분류 이름 자체에 가운뎃점이 들어갑니다(일상·체험형).
     그래서 ' · ' (앞뒤 공백 있는 점)로만 나눕니다. */
  var CAT_COLOR = {
    '신뢰·상담형': '#3B5BDB',
    '프리미엄 의료형': '#0E8C82',
    '전후·사례형': '#B4661B',
    '사례·증거형': '#6D4BC7',
    '다이닝·외식형': '#A8522B',
    '뷰티·웰니스형': '#BE3F76',
    '일상·체험형': '#2F7D4F'
  };

  var META_CSS = [
    '.sflp-sample__meta .lp-cat__tag{display:inline-block;padding:2px 9px;border-radius:999px;font-size:10.8px;font-weight:800;letter-spacing:-.01em;color:#fff;background:var(--catc,#6C5CE7)}',
    '.sflp-sample__meta .lp-meta-tone{color:#6C5CE7;font-weight:700}',
    '.sflp-sample__meta .lp-meta-ind{color:var(--catc,#6C5CE7);font-weight:700;opacity:.92}',
    '.sflp-sample__meta .lp-meta-dot{color:#C9C3D8;margin:0 5px}',
    '.detail__sub .lp-cat__tag{display:inline-block;padding:2px 9px;border-radius:999px;font-size:10.8px;font-weight:800;color:#fff;background:var(--catc,#6C5CE7)}',
    '.detail__sub .lp-meta-tone{color:#6C5CE7;font-weight:700}',
    '.detail__sub .lp-meta-ind{color:var(--catc,#6C5CE7);font-weight:700}'
  ].join('');

  /* 필터 목록에 '다이닝·외식형'을 넣습니다 (없을 때만) */
  (function () {
    try {
      var cats = window.LPRender && window.LPRender.LP_CATS;
      if (!cats || !cats.length) return;
      for (var i = 0; i < cats.length; i++) if (cats[i].k === 'dining') return;
      var at = -1;
      for (var j = 0; j < cats.length; j++) if (cats[j].k === 'life') { at = j; break; }
      var item = { k: 'dining', label: '다이닝·외식형', note: '레스토랑·다이닝·바' };
      if (at < 0) cats.push(item); else cats.splice(at, 0, item);
    } catch (e) {}
  })();

  function escMeta(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function paintCardMeta(el) {
    if (el.getAttribute('data-gxmeta') === '1') return;
    var b = el.querySelector('.lp-cat__tag');
    if (!b) return;
    var cat = b.textContent.trim();
    if (!cat) return;
    var clone = el.cloneNode(true);
    var cb = clone.querySelector('.lp-cat__tag');
    if (cb) cb.parentNode.removeChild(cb);
    var rest = clone.textContent.split(/\s+·\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var c = CAT_COLOR[cat] || '#6C5CE7';
    var h = '<b class="lp-cat__tag">' + escMeta(cat) + '</b>';
    if (rest[0]) h += '<span class="lp-meta-dot">·</span><span class="lp-meta-tone">' + escMeta(rest[0]) + '</span>';
    if (rest[1]) h += '<span class="lp-meta-dot">·</span><span class="lp-meta-ind">' + escMeta(rest[1]) + '</span>';
    el.innerHTML = h;
    el.style.setProperty('--catc', c);
    el.setAttribute('data-gxmeta', '1');
  }

  /* 상세 머리줄: [예시 시안][분류][톤][업종][저장되지 않음] 다섯 조각 */
  function paintDetailMeta(el) {
    if (el.getAttribute('data-gxmeta') === '1') return;
    var spans = el.querySelectorAll('span');
    if (spans.length < 4) return;
    var catEl = null, i;
    for (i = 0; i < spans.length; i++) {
      if (CAT_COLOR[spans[i].textContent.trim()]) { catEl = spans[i]; break; }
    }
    if (!catEl) return;
    var idx = Array.prototype.indexOf.call(spans, catEl);
    var c = CAT_COLOR[catEl.textContent.trim()];
    catEl.className = 'lp-cat__tag';
    if (spans[idx + 1]) spans[idx + 1].className = 'lp-meta-tone';
    if (spans[idx + 2]) spans[idx + 2].className = 'lp-meta-ind';
    el.style.setProperty('--catc', c);
    el.setAttribute('data-gxmeta', '1');
  }

  function paintAllMeta() {
    try {
      var cards = document.querySelectorAll('.sflp-sample__meta');
      for (var i = 0; i < cards.length; i++) { try { paintCardMeta(cards[i]); } catch (e) {} }
      var dets = document.querySelectorAll('.detail__sub');
      for (var j = 0; j < dets.length; j++) { try { paintDetailMeta(dets[j]); } catch (e) {} }
    } catch (e) {}
  }

  function bootMeta() {
    try {
      if (!document.head) return;
      if (!document.querySelector('style[data-gxmeta]')) {
        var st = document.createElement('style');
        st.setAttribute('data-gxmeta', '1');
        st.textContent = META_CSS;
        document.head.appendChild(st);
      }
      paintAllMeta();
      if (window.MutationObserver && document.body && !window.__gxMetaMo) {
        window.__gxMetaMo = new MutationObserver(function () { paintAllMeta(); });
        window.__gxMetaMo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (e) {}
  }

  if (typeof document !== 'undefined') {
    bootMeta();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootMeta);
    }
    var _mt = 0;
    var _mi = setInterval(function () {
      bootMeta();
      if (++_mt > 40) clearInterval(_mi);
    }, 250);
  }

})();
/* ══════════════════════════════════════════════════════════════
   숏폼레시피 스튜디오 랜딩페이지 패치 · VER 15
   ─ 프리미엄 테마 시안 3종 + 사진 배치 + 카드 포인트 색
   ─ 자주 묻는 질문(FAQ) 섹션 자동 생성
   ─ 예상 금액 계산기 (메뉴에 숫자 가격이 2개 이상일 때)
   ─ 화면이 나타날 때 살짝 떠오르는 애니메이션
   ─ 아뜰리에 봄 테마 글씨 가독성 수정

   사용법: js/landing-samples.js 맨 끝(마지막 })(); 다음 줄)에
           이 코드를 통째로 붙여넣고 Commit 하세요.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var S = window.LP_SAMPLES;
  var R = window.LPRender;
  if (!S) return;

  /* ── 1. 테마별 예시 사진이 실제로 나오게 고칩니다 ──────────────
     렌더러는 사진을 page_data.example_photo 로만 찾습니다.
     새 테마는 그 값이 비어 있어서 기본 사진으로 떨어지고 있었습니다. */
  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS'
  };

  function seedPhoto(raw) {
    try {
      if (raw && typeof raw === 'object' && !raw.example_photo) {
        var t = (R && R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
        var m = THEME_PHOTO[t];
        if (!m) return raw;
        if (m.indexOf('http') === 0) {
          /* 업종 사진이 외부 주소면 hero_image 로 넣습니다 (직접 올린 사진이 없을 때만) */
          if (!raw.hero_image) raw.hero_image = m;
        } else {
          raw.example_photo = m;
        }
      }
    } catch (e) {}
    return raw;
  }

  if (R && typeof R.docHtml === 'function' && !R.__photoSeeded) {
    R.__photoSeeded = 1;
    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      seedPhoto(raw);
      return baseDoc.apply(R, arguments);
    };
    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        seedPhoto(raw);
        return baseBody.apply(R, arguments);
      };
    }
  }

  /* ── 2. 시안별 사진이 업종과 맞는지 한 번 더 맞춥니다 ──────────
     예전 시안 중 세무회계(tax)가 병원 사진을 쓰고 있었습니다. */
  var SAMPLE_PHOTO = {
    pilates: 'pilates', nail: 'nail', laundry: 'laundry', frame09: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    tax: 'lawyer',        /* 전문직·상담 → 서재 사진 */
    derma: 'clinic',      /* 병원·의원 → 진료실 사진 */
    usedcar: 'exportcar', /* 자동차 → 차량 사진 */
    atelier: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
    noir: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    sage: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS'
  };

  Object.keys(SAMPLE_PHOTO).forEach(function (k) {
    var s0 = S[k];
    if (!s0 || !s0.page) return;
    var v = SAMPLE_PHOTO[k];
    if (v.indexOf('http') === 0) {
      s0.page.hero_image = v;
      delete s0.page.example_photo;
    } else {
      s0.page.example_photo = v;
      s0.page.hero_image = '';
    }
  });

  /* ── 2. 새 테마 시안 3종 추가 ─────────────────────────────
     같은 블록이 파일에 여러 번 붙어 있을 수 있습니다.
     그때는 가장 최근 판(버전이 높은 것)이 이깁니다. */
  var VER = 15;
  if ((window.__lpSamplesVer || 0) >= VER) return;
  window.__lpSamplesVer = VER;
  S.__premiumSamples = 1;

  var ADD = {
    atelier: {
      key: 'atelier',
      lpCat: 'life',
      label: '아뜰리에 봄',
      toneLabel: '아뜰리에 아이보리',
      industry: '공방·원목가구',
      page: {
        version: 1,
        name: '아뜰리에 봄',
        eyebrow: '울산 중구 · 원목 가구 제작',
        tagline: '빠르게 만들지 않고\n오래 쓰게 만듭니다',
        theme: 'atelier',
        menu_title: '제작 항목',
        hero_image: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'flower',
        story: {
          title: '주문 전에\n제작 기간을 알려드립니다',
          body: '모든 제품은 주문을 받은 뒤 하나씩 만듭니다.\n\n제작 기간은 평균 3주, 원목 종류에 따라 달라집니다. 주문하시기 전에 정확한 날짜를 말씀드리고, 만드는 중간 사진도 보내 드려요. 기다리는 시간이 아깝지 않게요.'
        },
        features: [
          { t: '1:1 제작 상담', d: '원목 종류와 사이즈를 직접 보고 정합니다.' },
          { t: '제작 사진 공유', d: '만드는 과정을 사진으로 보내 드려요.' },
          { t: '평생 A/S', d: '목재가 갈라지면 평생 무상으로 고쳐 드립니다.' }
        ],
        menu: [
          { name: '원목 사이드테이블', price: '280,000원', note: '3주 · 오크' },
          { name: '원목 의자', price: '190,000원', note: '2주 · 월넛' },
          { name: '주문제작 수납장', price: '600,000원~', note: '실측 후 견적' }
        ],
        menu_note: '주문제작 · 제작 기간 평균 3주',
        quote: {
          text: '급하게 만든 가구가 아니라, 오래 쓸 가구를 사고 싶었어요.',
          from: '김O현 · 신혼집 의자'
        },
        badges: ['원목가구', '주문제작', '평생 A/S'],
        cta: { label: '카톡으로 상담하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 성남동 00, 1층',
          hours: '화–토 11:00 – 19:00',
          note: '일·월 휴무 · 공방 방문은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @atelier.bom' }
      }
    },

    noir: {
      key: 'noir',
      lpCat: 'dining',
      label: '레스토랑 누아',
      toneLabel: '누아르 샴페인',
      industry: '다이닝·레스토랑',
      page: {
        version: 1,
        name: '레스토랑 누아',
        eyebrow: '울산 남구 · 코스 요리',
        tagline: '여섯 개의 코스,\n한 번에 앉아서',
        theme: 'noir',
        menu_title: '코스 안내',
        hero_image: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=1600',
        example_photo: 'cafe',
        story: {
          title: '코스는\n계절마다 바뀝니다',
          body: '제철 재료로만 구성합니다. 예약하실 때 알레르기와 드시지 못하는 재료를 미리 알려 주세요.\n\n하루 열두 석만 받습니다. 예약 없이 오시면 자리가 없을 수 있어요.'
        },
        features: [
          { t: '하루 12석', d: '예약제로만 운영합니다.' },
          { t: '제철 코스', d: '계절마다 메뉴가 완전히 바뀝니다.' },
          { t: '알레르기 대응', d: '미리 알려 주시면 코스를 조정합니다.' }
        ],
        menu: [
          { name: '디너 코스 (6코스)', price: '120,000원', note: '1인 · 페어링 별도' },
          { name: '런치 코스 (4코스)', price: '65,000원', note: '주중 한정' },
          { name: '와인 페어링', price: '55,000원', note: '4잔' }
        ],
        menu_note: '예약제 · 하루 12석 · 3일 전까지 취소 가능',
        quote: {
          text: '기념일에 갔는데, 한 접시씩 나올 때마다 설명을 해 주셔서 좋았어요.',
          from: '박O진 · 결혼기념일'
        },
        badges: ['코스요리', '예약제', '12석'],
        cta: { label: '예약 문의하기', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 남구 삼산로 00, 2층',
          hours: '화–일 18:00 – 23:00',
          note: '월요일 휴무 · 예약제로만 운영'
        },
        contact: { phone: '052-000-0000', detail: '카카오톡 채널 @누아' }
      }
    },

    sage: {
      key: 'sage',
      lpCat: 'beauty',
      label: '고요 요가',
      toneLabel: '세이지 스파',
      industry: '요가·웰니스',
      page: {
        version: 1,
        name: '고요 요가',
        eyebrow: '울산 중구 · 소수정예 요가',
        tagline: '숨을 고르는\n한 시간',
        theme: 'sage',
        menu_title: '수업 안내',
        hero_image: 'https://assets.lummi.ai/assets/QmdK6iuGczJZkPRAREGydGmBeTJTxRFRxdhKjRbSkifxpS',
        example_photo: 'pilates',
        story: {
          title: '수업은\n여덟 명까지만',
          body: '한 클래스에 여덟 명까지만 받습니다. 처음 오시는 분은 개인 자세를 먼저 확인한 뒤 수업에 들어갑니다.\n\n매트와 소도구는 모두 준비되어 있어요. 몸이 불편한 곳이 있으면 미리 말씀해 주세요.'
        },
        features: [
          { t: '8명 정원', d: '한 클래스에 여덟 명까지만 받습니다.' },
          { t: '첫 방문 자세 확인', d: '들어가기 전에 개인 자세를 먼저 봅니다.' },
          { t: '매트·소도구 무료', d: '준비물 없이 오시면 됩니다.' }
        ],
        menu: [
          { name: '주 2회 클래스', price: '160,000원', note: '한 달 · 8회' },
          { name: '개인 레슨 (10회)', price: '500,000원', note: '1:1 · 60분' },
          { name: '1회 체험', price: '25,000원', note: '첫 방문' }
        ],
        menu_note: '8명 정원 · 매트와 소도구 무료',
        quote: {
          text: '여덟 명이라 선생님이 제 자세를 매번 봐 주세요. 그것만으로도 달라요.',
          from: '이O아 · 6개월째'
        },
        badges: ['소수정예', '요가', '체험 가능'],
        cta: { label: '체험 수업 신청', href: 'https://pf.kakao.com/_shortform', kind: 'kakao' },
        place: {
          address: '울산 중구 옥교동 00, 3층',
          hours: '평일 07:00 – 21:00 · 토 09:00 – 13:00',
          note: '일요일 휴무 · 수업은 예약제'
        },
        contact: { phone: '052-000-0000', detail: '인스타 DM @goyo.yoga' }
      }
    }
  };

  /* 새 시안을 맨 앞에 놓아 눈에 띄게 합니다 */
  var out = {};
  ['atelier', 'noir', 'sage'].forEach(function (k) { out[k] = ADD[k]; });
  Object.keys(S).forEach(function (k) {
    if (k !== '__premiumSamples' && !out[k]) out[k] = S[k];
  });
  Object.keys(S).forEach(function (k) { try { delete S[k]; } catch (e) {} });
  Object.keys(out).forEach(function (k) { S[k] = out[k]; });

  /* 앞선 판이 남긴 내부 표시(__ 로 시작)는 목록에서 빼 둡니다 */
  Object.keys(S).forEach(function (k) {
    if (k.charAt(0) === '_') { try { delete S[k]; } catch (e) {} }
  });

  /* ── 3. 사진을 여러 장, 크기와 위치를 달리해 배치 ────────────────
     · 히어로 아래 전폭 띠 사진
     · 본문 중간 2단 사진(큰 세로 + 작은 정사각, 높이 어긋남)
     · 마무리 직전 작은 인셋 사진 + 설명
     새 테마 3종은 업종에 맞는 사진을 여러 장 쓰고,
     나머지 시안은 원래 사진을 다른 비율로 한 번 더 씁니다. */
  var GALLERY = {
    atelier: {
      band: 'https://images.pexels.com/photos/12277128/pexels-photo-12277128.jpeg?auto=compress&cs=tinysrgb&w=1600',
      bandCap: '원목 수납장과 의자',
      duo: [
        'https://images.pexels.com/photos/11011890/pexels-photo-11011890.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/29546532/pexels-photo-29546532.jpeg?auto=compress&cs=tinysrgb&w=1000'
      ],
      inset: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&w=600',
      insetT: '작업실 풍경',
      insetD: '원목을 고르고 다듬는 자리입니다. 상담은 이 공방에서 합니다.'
    },
    noir: {
      band: 'https://images.pexels.com/photos/6154067/pexels-photo-6154067.jpeg?auto=compress&cs=tinysrgb&w=1600',
      bandCap: '저녁 상차림',
      duo: [
        'https://images.pexels.com/photos/35420084/pexels-photo-35420084.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/2899737/pexels-photo-2899737.jpeg?auto=compress&cs=tinysrgb&w=1000'
      ],
      inset: 'https://images.pexels.com/photos/37307284/pexels-photo-37307284.jpeg?auto=compress&cs=tinysrgb&w=600',
      insetT: '열두 석 다이닝',
      insetD: '한 번에 열두 분만 앉습니다. 테이블 간격을 넓게 두었습니다.'
    },
    sage: {
      band: 'https://images.pexels.com/photos/38470685/pexels-photo-38470685.jpeg?auto=compress&cs=tinysrgb&w=1600',
      bandCap: '수업 공간',
      duo: [
        'https://images.pexels.com/photos/7011939/pexels-photo-7011939.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/8437013/pexels-photo-8437013.jpeg?auto=compress&cs=tinysrgb&w=1000'
      ],
      inset: 'https://images.pexels.com/photos/7318664/pexels-photo-7318664.jpeg?auto=compress&cs=tinysrgb&w=600',
      insetT: '매트와 소도구',
      insetD: '매트·블록·담요는 모두 준비되어 있습니다. 준비물 없이 오세요.'
    }
  };

  var GX_CSS = [
    '.lp-gx--band{margin:0 -24px}',
    '.lp-gx--band figure{margin:0;position:relative;aspect-ratio:21/9;overflow:hidden;background:var(--soft)}',
    '.lp-gx--band img{width:100%;height:100%;object-fit:cover;display:block}',
    '.lp-gx--band figcaption{position:absolute;right:14px;bottom:12px;font-size:10.5px;letter-spacing:.06em;color:#fff;background:rgba(12,12,16,.46);padding:4px 11px;border-radius:999px;backdrop-filter:blur(4px)}',
    '.lp-gx--duo{display:grid;grid-template-columns:1.22fr .82fr;gap:10px;align-items:start;margin:30px 0 8px}',
    '.lp-gx--duo figure{margin:0;overflow:hidden;background:var(--soft)}',
    '.lp-gx--duo figure:first-child{aspect-ratio:4/5}',
    '.lp-gx--duo figure:last-child{aspect-ratio:1/1;margin-top:34px}',
    '.lp-gx--duo img{width:100%;height:100%;object-fit:cover;display:block}',
    '.lp-gx--inset{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:center;margin:26px 0 4px;padding:13px;border:1px solid var(--line);border-radius:var(--radius);background:var(--card)}',
    '.lp-gx--inset figure{margin:0;aspect-ratio:1/1;overflow:hidden;border-radius:calc(var(--radius) - 2px);background:var(--soft)}',
    '.lp-gx--inset img{width:100%;height:100%;object-fit:cover;display:block}',
    '.lp-gx--inset p{margin:0;font-size:12.5px;line-height:1.62;color:var(--muted)}',
    '.lp-gx--inset b{display:block;font-size:13px;font-weight:800;color:var(--ink);margin-bottom:3px;letter-spacing:-.01em}',
    '@media (max-width:520px){.lp-gx--band{margin:0 -20px}.lp-gx--duo{grid-template-columns:1fr 1fr;gap:8px}.lp-gx--duo figure:last-child{margin-top:20px}.lp-gx--inset{grid-template-columns:76px 1fr;gap:11px}}'
  ].join('');

  var R0 = null;
  var esc0 = function (t) { return String(t == null ? '' : t); };

  function gxAfterNth(html, needle, n, add) {
    var i = -1, k = 0;
    while (k < n) { i = html.indexOf(needle, i + 1); if (i < 0) return html; k++; }
    var end = i + needle.length;
    return html.slice(0, end) + add + html.slice(end);
  }

  function gxPhotoOf(raw, opts) {
    try {
      if (raw && raw.hero_image) return raw.hero_image;
      var t = (R.themeOf) ? R.themeOf(raw.theme) : raw.theme;
      return R.examplePhotoUrl(t, { baseUrl: (opts && opts.baseUrl) || location.href }) || '';
    } catch (e) { return ''; }
  }

  function gxInject(html, raw, opts) {
    try {
      opts = opts || {};
      if (opts.mini) return html;                    /* 카드 썸네일에는 넣지 않습니다 */
      if (raw && raw.gallery === false) return html;  /* 시안이 직접 끌 수 있습니다 */
      /* 사진 배치 변형(collage·metrics_grid·zigzag)은 히어로·섹션에서 사진을 직접
         배치하므로, 예전 갤러리 컷(밴드·듀오·인셋)은 넣지 않습니다. */
      try {
        var lay0 = (R0 && R0.layoutOfP) ? R0.layoutOfP(raw) : '';
        if (lay0 === 'collage' || lay0 === 'metrics_grid' || lay0 === 'zigzag') return html;
      } catch (e) {}
      var theme = (R0 && R0.themeOf) ? R0.themeOf(raw && raw.theme) : (raw && raw.theme);
      var g = GALLERY[theme];
      if (!g) return html;                           /* 새 시안 3종에만 */

      var band = '<div class="lp-gx lp-gx--band"><figure><img src="' + esc0(g.band) +
        '" alt="" loading="lazy" />' +
        (g.bandCap ? '<figcaption>' + esc0(g.bandCap) + '</figcaption>' : '') +
        '</figure></div>';
      if (html.indexOf('lp-gx--band') < 0) {
        html = html.replace('</header>', '</header>' + band);
      }

      if (g.duo && g.duo.length === 2 && html.indexOf('lp-gx--duo') < 0) {
        var duo = '<div class="lp-gx lp-gx--duo">' +
          '<figure><img src="' + esc0(g.duo[0]) + '" alt="" loading="lazy" /></figure>' +
          '<figure><img src="' + esc0(g.duo[1]) + '" alt="" loading="lazy" /></figure></div>';
        html = gxAfterNth(html, '</section>', 2, duo);
      }

      if (g.inset && html.indexOf('lp-gx--inset') < 0) {
        var inset = '<div class="lp-gx lp-gx--inset"><figure><img src="' + esc0(g.inset) +
          '" alt="" loading="lazy" /></figure><p><b>' + esc0(g.insetT) + '</b>' + esc0(g.insetD) + '</p></div>';
        var at = html.indexOf('<section class="lp-close');
        if (at > 0) html = html.slice(0, at) + inset + html.slice(at);
      }
    } catch (e) {}
    return html;
  }

  function patchGallery(R) {
    addDiningCat();
    if (!R || typeof R.docHtml !== 'function') return false;
    if (R.__gxV15) return true;
    R.__gxV15 = 1;
    R0 = R;
    esc0 = function (t) {
      return (typeof R.esc === 'function') ? R.esc(t) : String(t == null ? '' : t);
    };

    /* ① 문서 전체를 그리는 경로 (스튜디오 미리보기·시안 열기) */
    var gxBaseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      var html = gxBaseDoc.apply(R, arguments);
      html = gxInject(html, raw, opts);
      try { if (html.indexOf('lp-gx--band') > 0 && html.indexOf('.lp-gx--band{margin') < 0) html = html.replace('</style>', GX_CSS + '</style>'); } catch (e) {}
      return html;
    };

    /* ② 본문만 그리는 경로 (lp.html 상세 페이지가 이걸 씁니다) */
    if (typeof R.bodyHtml === 'function') {
      var gxBaseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        var html = gxBaseBody.apply(R, arguments);
        html = gxInject(html, raw, opts);
        /* bodyHtml 은 <style> 이 없는 조각이라, lp.html 처럼 이 조각만 꽂는 화면에서는
           사진 배치 CSS 가 빠집니다. 조각 맨 앞에 한 번만 넣어 줍니다. */
        try {
          if (html.indexOf('lp-gx--') > 0 && html.indexOf('.lp-gx--band') < 0) {
            html = '<style>' + GX_CSS + '</style>' + html;
          }
        } catch (e) {}
        return html;
      };
    }
    try { patchFx(R); } catch (e) {}
    return true;
  }


  /* ══════════════════════════════════════════════════════════════
     VER 15 · 자주 묻는 질문(FAQ) + 등장 애니메이션
     ─ 페이지 데이터만으로 자동으로 만듭니다. 위저드에 칸을 늘리지 않습니다.
     ─ page.faq 배열이 있으면 그걸 우선 씁니다.
     ══════════════════════════════════════════════════════════════ */

  var FX_CSS = [
    /* ── 등장 애니메이션 (페이지를 열 때 한 번, 순서대로) ── */
    '@keyframes lpFadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
    '.lp .lp-poster,.lp .lp-sec,.lp .lp-close{animation:lpFadeUp .62s cubic-bezier(.22,.61,.36,1) both}',
    '.lp .lp-sec:nth-of-type(1){animation-delay:.02s}',
    '.lp .lp-sec:nth-of-type(2){animation-delay:.06s}',
    '.lp .lp-sec:nth-of-type(3){animation-delay:.1s}',
    '.lp .lp-sec:nth-of-type(4){animation-delay:.14s}',
    '.lp .lp-sec:nth-of-type(5){animation-delay:.18s}',
    '.lp .lp-sec:nth-of-type(6){animation-delay:.22s}',
    '.lp .lp-sec:nth-of-type(7){animation-delay:.26s}',
    '.lp .lp-sec:nth-of-type(n+8){animation-delay:.3s}',
    '.lp .lp-close{animation-delay:.1s}',
    '@media (prefers-reduced-motion:reduce){.lp .lp-poster,.lp .lp-sec,.lp .lp-close{animation:none!important}}',
    '@media print{.lp .lp-poster,.lp .lp-sec,.lp .lp-close{animation:none!important}}',

    /* ── FAQ ── */
    '.lp-faq{margin-top:20px;border-top:1px solid var(--line)}',
    '.lp-faq details{border-bottom:1px solid var(--line)}',
    '.lp-faq summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr 18px;gap:14px;align-items:start;padding:16px 0;font-size:15.5px;font-weight:750;letter-spacing:-.02em;line-height:1.55}',
    '.lp-faq summary::-webkit-details-marker{display:none}',
    '.lp-faq summary::after{content:"";width:9px;height:9px;margin-top:7px;border-right:1.8px solid var(--muted);border-bottom:1.8px solid var(--muted);transform:rotate(45deg);transition:transform .22s;justify-self:center}',
    '.lp-faq details[open] summary::after{transform:rotate(-135deg);margin-top:10px}',
    '.lp-faq .lp-faq__a{margin:0 0 16px;padding-right:32px;font-size:14.5px;line-height:1.8;color:var(--muted);white-space:pre-line}',
    '.lp-faq .lp-faq__a a{color:var(--accent);font-weight:700;text-decoration:none;border-bottom:1px solid currentColor}',
    '.lp-faq details[open] .lp-faq__a{animation:lpFaqIn .3s ease both}',
    '@keyframes lpFaqIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}',
    '@media (max-width:520px){.lp-faq summary{font-size:15px;padding:15px 0}.lp-faq .lp-faq__a{padding-right:24px}}',

    /* ── 아뜰리에 봄: 흰 글씨가 밝은 사진 위에서 안 읽히던 문제 ──
       editorial 레이아웃이 크림색 그라데이션을 깔아서, 아이보리 테마에서는
       흰 제목이 밝은 배경에 묻혔습니다. 아래쪽만 어둡게 깔아 살립니다. */
    '.lp--editorial[data-theme="atelier"] .lp-poster::after{background:linear-gradient(180deg,rgba(26,22,17,0) 0%,rgba(26,22,17,.04) 26%,rgba(26,22,17,.16) 44%,rgba(26,22,17,.52) 66%,rgba(26,22,17,.84) 84%,rgba(26,22,17,.92) 100%)}',
    '.lp--editorial[data-theme="atelier"] .lp-poster__eyebrow{color:rgba(255,250,240,.9);text-shadow:0 1px 10px rgba(0,0,0,.35)}',
    '.lp--editorial[data-theme="atelier"] .lp-poster__name{text-shadow:0 2px 18px rgba(0,0,0,.42)}',
    '.lp--editorial[data-theme="atelier"] .lp-poster__tag{color:rgba(255,252,246,.94);text-shadow:0 1px 12px rgba(0,0,0,.4)}',
    '.lp--editorial[data-theme="atelier"] .lp-poster__chip{color:#FFF9EF;border-color:rgba(255,249,239,.42);background:rgba(26,22,17,.24);backdrop-filter:blur(3px)}'
  ].join('');

  function fxEsc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* 페이지 데이터에서 답할 수 있는 것만 골라 질문을 만듭니다. */
  function buildFaq(raw) {
    var out = [];
    try {
      if (raw && raw.faq && raw.faq.length) {
        for (var i = 0; i < raw.faq.length && i < 8; i++) {
          var f = raw.faq[i] || {};
          var q = String(f.q || f.question || '').trim();
          var a = String(f.a || f.answer || '').trim();
          if (q && a) out.push({ q: q, a: a, link: String(f.link || '').trim(), linkLabel: String(f.linkLabel || '').trim() });
        }
        if (out.length) return out;
      }

      var cta = (raw && raw.cta) || {};
      var ctaLabel = String(cta.label || '').trim();
      var ctaHref = String(cta.href || '').trim();
      var contact = (raw && raw.contact) || {};
      var phone = String(contact.phone || '').trim();
      var detail = String(contact.detail || '').trim();
      var place = (raw && raw.place) || {};
      var hours = String(place.hours || '').trim();
      var note = String(place.note || '').trim();
      var address = String(place.address || '').trim();
      var menu = (raw && raw.menu) || [];
      var menuNote = String(raw && raw.menu_note || '').trim();

      /* 1. 예약·문의 방법 */
      var how = [];
      if (ctaLabel && ctaHref) how.push('아래 「' + ctaLabel + '」 버튼을 눌러 주세요.');
      if (phone) how.push('전화로도 받습니다: ' + phone);
      if (detail) how.push(detail);
      if (how.length) out.push({ q: '예약은 어떻게 하나요?', a: how.join('\n'), link: ctaHref, linkLabel: ctaLabel });

      /* 2. 영업시간 */
      if (hours) {
        out.push({ q: '언제 문을 여나요?', a: hours + (note ? '\n' + note : '') });
      } else if (note) {
        out.push({ q: '이용할 때 알아 둘 점이 있나요?', a: note });
      }

      /* 3. 위치 */
      if (address) {
        out.push({
          q: '어디에 있나요?',
          a: address,
          link: 'https://map.naver.com/p/search/' + encodeURIComponent(address),
          linkLabel: '네이버 지도에서 보기'
        });
      }

      /* 4. 가격 */
      var priced = [];
      for (var m = 0; m < menu.length && priced.length < 3; m++) {
        var mm = menu[m] || {};
        var nm = String(mm.name || '').trim();
        var pr = String(mm.price || '').trim();
        if (nm && pr && /[0-9]/.test(pr)) priced.push(nm + ' ' + pr);
      }
      if (priced.length) {
        out.push({
          q: '가격은 얼마인가요?',
          a: priced.join(' · ') + (menuNote ? '\n' + menuNote : '')
        });
      } else if (menuNote) {
        out.push({ q: '가격은 얼마인가요?', a: menuNote });
      }

      /* 5. 처음 와도 괜찮은지 — 다른 점(differentiator)이 있을 때만 */
      var diff = String(raw && raw.differentiator || '').trim();
      if (diff && out.length < 5) {
        out.push({ q: '처음 이용하는데 괜찮을까요?', a: diff });
      }
    } catch (e) {}
    return out.slice(0, 5);
  }

  function faqHtml(raw) {
    var items = buildFaq(raw);
    if (items.length < 2) return '';   /* 답할 게 하나뿐이면 섹션을 만들지 않습니다 */
    var h = '<section class="lp-sec lp-faq-sec"><p class="lp-kicker">FAQ</p>' +
      '<h2 class="lp-h2">자주 묻는 질문</h2><div class="lp-faq">';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var a = fxEsc(it.a);
      if (it.link) {
        a += '\n<a href="' + fxEsc(it.link) + '" target="_blank" rel="noopener">' +
          fxEsc(it.linkLabel || '자세히 보기') + ' →</a>';
      }
      h += '<details' + (i === 0 ? ' open' : '') + '><summary>' + fxEsc(it.q) + '</summary>' +
        '<p class="lp-faq__a">' + a + '</p></details>';
    }
    return h + '</div></section>';
  }

  function fxInject(html, raw, opts) {
    try {
      opts = opts || {};
      if (opts.mini) return html;
      if (html.indexOf('lp-faq-sec') >= 0) return html;
      var block = faqHtml(raw);
      if (!block) return html;
      var at = html.indexOf('<section class="lp-close');
      if (at > 0) html = html.slice(0, at) + block + html.slice(at);
      else {
        var ft = html.indexOf('<footer class="lp-foot');
        if (ft > 0) html = html.slice(0, ft) + block + html.slice(ft);
        else html += block;
      }
    } catch (e) {}
    return html;
  }


  /* ══════════════════════════════════════════════════════════════
     VER 15 · 예상 금액 계산기
     ─ 메뉴에 숫자 가격이 2개 이상 있으면, 손님이 고르는 대로 합계를 보여 줍니다.
     ─ 가격이 "문의"뿐인 업종에는 나오지 않습니다.
     ══════════════════════════════════════════════════════════════ */

  var CALC_CSS = [
    '.lp-calc{margin-top:20px;border:1px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden}',
    '.lp-calc__head{padding:15px 17px 13px;border-bottom:1px solid var(--line)}',
    '.lp-calc__head b{display:block;font-size:14.5px;font-weight:800;letter-spacing:-.02em}',
    '.lp-calc__head span{display:block;margin-top:3px;font-size:12.5px;color:var(--muted);line-height:1.6}',
    '.lp-calc__list{padding:6px 17px}',
    '.lp-calc__row{display:grid;grid-template-columns:18px 1fr auto;gap:11px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line);cursor:pointer}',
    '.lp-calc__row:last-child{border-bottom:0}',
    '.lp-calc__row input{appearance:none;-webkit-appearance:none;width:18px;height:18px;margin:0;border:1.6px solid var(--line);border-radius:5px;background:#fff;cursor:pointer;position:relative;flex:0 0 auto}',
    '.lp-calc__row input:checked{background:var(--accent);border-color:var(--accent)}',
    '.lp-calc__row input:checked::after{content:"";position:absolute;left:5px;top:1.5px;width:5px;height:9px;border-right:2px solid var(--accent-ink);border-bottom:2px solid var(--accent-ink);transform:rotate(42deg)}',
    '.lp-calc__n{font-size:14.5px;font-weight:650;letter-spacing:-.01em;line-height:1.45}',
    '.lp-calc__p{font-size:14px;font-weight:700;color:var(--muted);white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.lp-calc__row:has(input:checked) .lp-calc__p{color:var(--accent)}',
    '.lp-calc__sum{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:15px 17px;border-top:1px solid var(--line);background:var(--soft)}',
    '.lp-calc__sum span{font-size:13px;color:var(--muted);font-weight:650}',
    '.lp-calc__sum b{font-size:21px;font-weight:850;letter-spacing:-.035em;font-variant-numeric:tabular-nums}',
    '.lp-calc__note{padding:0 17px 14px;font-size:12px;line-height:1.6;color:var(--muted)}',
    '.lp-calc__note:empty{display:none}',
    '.lp-calc__empty{padding:0 17px 15px;font-size:13px;color:var(--muted)}',
    '@media (max-width:520px){.lp-calc__head,.lp-calc__list{padding-left:15px;padding-right:15px}.lp-calc__sum{padding:14px 15px}.lp-calc__sum b{font-size:19px}}'
  ].join('');

  /* "280,000원" "280000" "28만원" "1,250만원" → 숫자(원) */
  function parseWon(txt) {
    var s = String(txt || '').replace(/\s/g, '');
    if (!s) return 0;
    var man = s.match(/^([0-9][0-9,]*(\.[0-9]+)?)만원?$/);
    if (man) return Math.round(parseFloat(man[1].replace(/,/g, '')) * 10000);
    var won = s.match(/^([0-9][0-9,]*)(원|원~|~|부터)?$/);
    if (won) return parseInt(won[1].replace(/,/g, ''), 10) || 0;
    var num = s.match(/([0-9][0-9,]*)/);
    if (num && /원|만/.test(s)) {
      var v = parseInt(num[1].replace(/,/g, ''), 10) || 0;
      if (/만/.test(s)) v = v * 10000;
      return v;
    }
    return 0;
  }

  function calcItems(raw) {
    var out = [];
    var menu = (raw && raw.menu) || [];
    for (var i = 0; i < menu.length; i++) {
      var m = menu[i] || {};
      var name = String(m.name || '').trim();
      var price = String(m.price || '').trim();
      var v = parseWon(price);
      if (!name || !v) continue;
      /* '~' 나 '부터' 가 붙은 건 시작가라 합계에 넣기 애매합니다. 넣되 표시만 합니다. */
      out.push({ name: name, price: price, v: v, open: /[~부터]/.test(price) });
    }
    return out;
  }

  function won(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }

  /* 계산기 스크립트를 페이지 안에 직접 심습니다.
     스튜디오 미리보기(iframe srcdoc)와 lp.html 상세 페이지에서는
     바깥 문서에 붙인 리스너가 닿지 않기 때문입니다. */
  var CALC_JS = '<script>(function(){' +
    'if(window.__lpCalc){return}window.__lpCalc=1;' +
    'function won(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,",")+"\uC6D0"}' +
    'document.addEventListener("change",function(e){' +
      'var t=e.target;' +
      'if(!t||!t.matches||!t.matches(".lp-calc input[type=checkbox]")){return}' +
      'var box=t.closest(".lp-calc");if(!box){return}' +
      'var bs=box.querySelectorAll("input[type=checkbox]"),sum=0,open=0,any=0,i;' +
      'for(i=0;i<bs.length;i++){if(!bs[i].checked){continue}any++;' +
        'sum+=parseInt(bs[i].getAttribute("data-won"),10)||0;' +
        'if(bs[i].getAttribute("data-open")==="1"){open++}}' +
      'var te=box.querySelector("[data-lp-total]");' +
      'if(te){te.textContent=any?((open?"\uC57D ":"")+won(sum)+(open?"\uBD80\uD130":"")):"0\uC6D0"}' +
      'var ne=box.querySelector("[data-lp-calcnote]");' +
      'if(ne){ne.textContent=any?"\uC2E4\uC81C \uAE08\uC561\uC740 \uC0C1\uB2F4\uC5D0\uC11C \uD655\uC815\uB429\uB2C8\uB2E4. \uC704 \uAE08\uC561\uC740 \uACE0\uB974\uC2E0 \uD56D\uBAA9\uC758 \uD45C\uC2DC \uAC00\uACA9 \uD569\uACC4\uC608\uC694.":""}' +
    '},false);' +
  '})();<\/script>';

  function calcHtml(raw) {
    var items = calcItems(raw);
    if (items.length < 2) return '';
    var id = 'lpc' + Math.random().toString(36).slice(2, 8);
    var h = '<section class="lp-sec lp-calc-sec"><p class="lp-kicker">ESTIMATE</p>' +
      '<h2 class="lp-h2">예상 금액 계산</h2>' +
      '<div class="lp-calc" data-lp-calc="1"><div class="lp-calc__head">' +
      '<b>받고 싶은 항목을 골라 보세요</b>' +
      '<span>고르신 항목의 합계를 바로 보여 드립니다.</span></div>' +
      '<div class="lp-calc__list">';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      h += '<label class="lp-calc__row"><input type="checkbox" data-won="' + it.v + '" data-open="' + (it.open ? '1' : '0') + '" />' +
        '<span class="lp-calc__n">' + fxEsc(it.name) + '</span>' +
        '<span class="lp-calc__p">' + fxEsc(it.price) + '</span></label>';
    }
    h += '</div><div class="lp-calc__sum"><span>합계</span><b data-lp-total>0원</b></div>' +
      '<p class="lp-calc__note" data-lp-calcnote></p></div></section>' + CALC_JS;
    return h;
  }

  /* 계산기 동작 — 페이지 안에서 한 번만 붙입니다. */
  function bootCalc() {
    try {
      if (!document || !document.body) return;
      if (window.__lpCalcBound) return;
      window.__lpCalcBound = 1;
      document.addEventListener('change', function (ev) {
        var t = ev.target;
        if (!t || !t.matches || !t.matches('.lp-calc input[type=checkbox]')) return;
        var box = t.closest('.lp-calc');
        if (!box) return;
        var sum = 0, openOnly = 0, any = 0;
        var boxes = box.querySelectorAll('input[type=checkbox]');
        for (var i = 0; i < boxes.length; i++) {
          if (!boxes[i].checked) continue;
          any++;
          var v = parseInt(boxes[i].getAttribute('data-won'), 10) || 0;
          if (boxes[i].getAttribute('data-open') === '1') { openOnly++; }
          sum += v;
        }
        var totalEl = box.querySelector('[data-lp-total]');
        var noteEl = box.querySelector('[data-lp-calcnote]');
        if (totalEl) totalEl.textContent = any ? (openOnly ? '약 ' : '') + won(sum) + (openOnly ? '부터' : '') : '0원';
        if (noteEl) noteEl.textContent = any
          ? '실제 금액은 상담에서 확정됩니다. 위 금액은 고르신 항목의 표시 가격 합계예요.'
          : '';
      }, false);
    } catch (e) {}
  }

  function calcInject(html, raw, opts) {
    try {
      opts = opts || {};
      if (opts.mini) return html;
      if (html.indexOf('lp-calc-sec') >= 0) return html;
      var block = calcHtml(raw);
      if (!block) return html;
      /* FAQ 바로 앞에 둡니다. FAQ 가 없으면 마무리 섹션 앞에. */
      var at = html.indexOf('<section class="lp-sec lp-faq-sec"');
      if (at < 0) at = html.indexOf('<section class="lp-close');
      if (at > 0) html = html.slice(0, at) + block + html.slice(at);
      else {
        var ft = html.indexOf('<footer class="lp-foot');
        if (ft > 0) html = html.slice(0, ft) + block + html.slice(ft);
        else html += block;
      }
    } catch (e) {}
    return html;
  }

  function patchFx(R) {
    if (!R || typeof R.docHtml !== 'function') return false;
    if (R.__fxV15) return true;
    R.__fxV15 = 1;

    var baseDoc = R.docHtml;
    R.docHtml = function (raw, opts) {
      var html = baseDoc.apply(R, arguments);
      html = fxInject(html, raw, opts);
      html = calcInject(html, raw, opts);
      try {
        if (html.indexOf('.lp-faq{margin-top') < 0 && html.indexOf('lp-faq-sec') > 0) {
          html = html.replace('</style>', FX_CSS + '</style>');
        }
        if (html.indexOf('.lp-calc{margin-top') < 0 && html.indexOf('lp-calc-sec') > 0) {
          html = html.replace('</style>', CALC_CSS + '</style>');
        }
      } catch (e) {}
      return html;
    };

    if (typeof R.bodyHtml === 'function') {
      var baseBody = R.bodyHtml;
      R.bodyHtml = function (raw, opts) {
        var html = baseBody.apply(R, arguments);
        html = fxInject(html, raw, opts);
        html = calcInject(html, raw, opts);
        try {
          var need = '';
          if (html.indexOf('lp-faq-sec') > 0 && html.indexOf('.lp-faq{margin-top') < 0) need += FX_CSS;
          if (html.indexOf('lp-calc-sec') > 0 && html.indexOf('.lp-calc{margin-top') < 0) need += CALC_CSS;
          if (need) html = '<style>' + need + '</style>' + html;
        } catch (e) {}
        return html;
      };
    }
    return true;
  }

  /* landing-samples.js 는 landing-render.js 보다 먼저 실행됩니다.
     렌더러가 준비되는 순간(또는 잠시 뒤)에 붙입니다. */
  if (!patchGallery(window.LPRender)) {
    try {
      var _gd = Object.getOwnPropertyDescriptor(window, 'LPRender');
      var _prevSet = _gd && _gd.set;
      var _cur = window.LPRender;
      Object.defineProperty(window, 'LPRender', {
        configurable: true, enumerable: true,
        get: function () { return _cur; },
        set: function (v) {
          if (_prevSet) { try { _prevSet.call(window, v); } catch (e) {} }
          _cur = v;
          try { patchGallery(v); } catch (e) {}
        }
      });
    } catch (e) {
      var _gn = 0;
      var _gi = setInterval(function () {
        if (patchGallery(window.LPRender) || ++_gn > 900) clearInterval(_gi);
      }, 16);
    }
  }



  /* ── 4. 시안 카드의 업종·특징 줄에 포인트 색 ──────────────────
     카드마다 "분류 · 톤 · 업종" 세 조각이 한 줄로 나옵니다.
     분류는 업종별 색 배지, 톤은 보라, 업종은 그 배지 색으로 칠합니다.
     주의: 분류 이름 자체에 가운뎃점이 들어갑니다(일상·체험형).
     그래서 ' · ' (앞뒤 공백 있는 점)로만 나눕니다. */
  var CAT_COLOR = {
    '신뢰·상담형': '#3B5BDB',
    '프리미엄 의료형': '#0E8C82',
    '전후·사례형': '#B4661B',
    '사례·증거형': '#6D4BC7',
    '다이닝·외식형': '#A8522B',
    '뷰티·웰니스형': '#BE3F76',
    '일상·체험형': '#2F7D4F'
  };

  var META_CSS = [
    '.sflp-sample__meta .lp-cat__tag{display:inline-block;padding:2px 9px;border-radius:999px;font-size:10.8px;font-weight:800;letter-spacing:-.01em;color:#fff;background:var(--catc,#6C5CE7)}',
    '.sflp-sample__meta .lp-meta-tone{color:#6C5CE7;font-weight:700}',
    '.sflp-sample__meta .lp-meta-ind{color:var(--catc,#6C5CE7);font-weight:700;opacity:.92}',
    '.sflp-sample__meta .lp-meta-dot{color:#C9C3D8;margin:0 5px}',
    '.detail__sub .lp-cat__tag{display:inline-block;padding:2px 9px;border-radius:999px;font-size:10.8px;font-weight:800;color:#fff;background:var(--catc,#6C5CE7)}',
    '.detail__sub .lp-meta-tone{color:#6C5CE7;font-weight:700}',
    '.detail__sub .lp-meta-ind{color:var(--catc,#6C5CE7);font-weight:700}'
  ].join('');

  /* 필터 목록에 '다이닝·외식형'을 넣습니다 (없을 때만).
     렌더러가 늦게 준비되므로 준비된 뒤에 넣습니다. */
  function addDiningCat() {
    try {
      var cats = window.LPRender && window.LPRender.LP_CATS;
      if (!cats || !cats.length) return false;
      for (var i = 0; i < cats.length; i++) if (cats[i].k === 'dining') return true;
      var at = -1;
      for (var j = 0; j < cats.length; j++) if (cats[j].k === 'life') { at = j; break; }
      var item = { k: 'dining', label: '다이닝·외식형', note: '레스토랑·다이닝·바' };
      if (at < 0) cats.push(item); else cats.splice(at, 0, item);
      return true;
    } catch (e) { return false; }
  }

  function escMeta(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function paintCardMeta(el) {
    if (el.getAttribute('data-gxmeta') === '1') return;
    var b = el.querySelector('.lp-cat__tag');
    if (!b) return;
    var cat = b.textContent.trim();
    if (!cat) return;
    var clone = el.cloneNode(true);
    var cb = clone.querySelector('.lp-cat__tag');
    if (cb) cb.parentNode.removeChild(cb);
    var rest = clone.textContent.split(/\s+·\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var c = CAT_COLOR[cat] || '#6C5CE7';
    var h = '<b class="lp-cat__tag">' + escMeta(cat) + '</b>';
    if (rest[0]) h += '<span class="lp-meta-dot">·</span><span class="lp-meta-tone">' + escMeta(rest[0]) + '</span>';
    if (rest[1]) h += '<span class="lp-meta-dot">·</span><span class="lp-meta-ind">' + escMeta(rest[1]) + '</span>';
    el.innerHTML = h;
    el.style.setProperty('--catc', c);
    el.setAttribute('data-gxmeta', '1');
  }

  /* 상세 머리줄: [예시 시안][분류][톤][업종][저장되지 않음] 다섯 조각 */
  function paintDetailMeta(el) {
    if (el.getAttribute('data-gxmeta') === '1') return;
    var spans = el.querySelectorAll('span');
    if (spans.length < 4) return;
    var catEl = null, i;
    for (i = 0; i < spans.length; i++) {
      if (CAT_COLOR[spans[i].textContent.trim()]) { catEl = spans[i]; break; }
    }
    if (!catEl) return;
    var idx = Array.prototype.indexOf.call(spans, catEl);
    var c = CAT_COLOR[catEl.textContent.trim()];
    catEl.className = 'lp-cat__tag';
    if (spans[idx + 1]) spans[idx + 1].className = 'lp-meta-tone';
    if (spans[idx + 2]) spans[idx + 2].className = 'lp-meta-ind';
    el.style.setProperty('--catc', c);
    el.setAttribute('data-gxmeta', '1');
  }

  function paintAllMeta() {
    try {
      var cards = document.querySelectorAll('.sflp-sample__meta');
      for (var i = 0; i < cards.length; i++) { try { paintCardMeta(cards[i]); } catch (e) {} }
      var dets = document.querySelectorAll('.detail__sub');
      for (var j = 0; j < dets.length; j++) { try { paintDetailMeta(dets[j]); } catch (e) {} }
    } catch (e) {}
  }

  function bootMeta() {
    try {
      if (!document.head) return;
      if (!document.querySelector('style[data-gxgx]')) {
        var sg = document.createElement('style');
        sg.setAttribute('data-gxgx', '1');
        sg.textContent = GX_CSS;
        document.head.appendChild(sg);
      }
      if (!document.querySelector('style[data-lpfx]')) {
        var sf = document.createElement('style');
        sf.setAttribute('data-lpfx', '1');
        sf.textContent = FX_CSS + CALC_CSS;
        document.head.appendChild(sf);
      }
      if (!document.querySelector('style[data-gxmeta]')) {
        var st = document.createElement('style');
        st.setAttribute('data-gxmeta', '1');
        st.textContent = META_CSS;
        document.head.appendChild(st);
      }
      addDiningCat();
      bootCalc();
      paintAllMeta();
      if (window.MutationObserver && document.body && !window.__gxMetaMo) {
        window.__gxMetaMo = new MutationObserver(function () { paintAllMeta(); });
        window.__gxMetaMo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (e) {}
  }

  if (typeof document !== 'undefined') {
    bootMeta();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootMeta);
    }
    var _mt = 0;
    var _mi = setInterval(function () {
      bootMeta();
      if (++_mt > 40) clearInterval(_mi);
    }, 250);
  }

})();
/* ════════════════════════════════════════════════════════════════
   숏폼레시피 랜딩페이지 패치 · VER 16
   ─ ① 「나머지는 알아서」 — 선택 질문을 자동으로 건너뜁니다
   ─ ② 옵션형 견적 계산기 — 업종에 맞는 고르는 묶음(원룸/투룸/30평 등)
   ─ ③ 견적 문의 폼 — 날짜·규모를 골라 문자·카톡으로 바로 보내기

   붙이는 곳: js/landing-samples.js 맨 끝 (마지막 줄 다음)
   되돌리기: 이 블록을 통째로 지우면 됩니다. 다른 파일은 안 건드립니다.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var VER = 16;
  if ((window.__lpxVer || 0) >= VER) return;
  window.__lpxVer = VER;

  var R = window.LPRender;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function S(v) { return v == null ? '' : String(v); }
  /* "750만원" → 7500000, "15만원" → 150000, "280,000원" → 280000 */
  function num(v) {
    var s = String(v == null ? '' : v).replace(/\s/g, '');
    if (!s) return 0;
    var man = s.match(/^([0-9][0-9,]*(\.[0-9]+)?)만\s*원?$/);
    if (man) return Math.round(parseFloat(man[1].replace(/,/g, '')) * 10000);
    var only = s.match(/^([0-9][0-9,]*)\s*원?$/);
    if (only) return parseInt(only[1].replace(/,/g, ''), 10) || 0;
    var any = s.match(/([0-9][0-9,]*)/);
    if (!any) return 0;
    var n = parseInt(any[1].replace(/,/g, ''), 10) || 0;
    return /만/.test(s) ? n * 10000 : n;
  }
  function won(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }

  /* ── 업종별 기본 옵션 묶음 ──────────────────────────────────────
     가게 성격에 맞는 묶음을 미리 깔아 둡니다. 위저드에서 고칠 수 있어요. */
  var PRESET_GROUPS = {
    '인테리어·시공': [
      { title: '집 규모', note: '실측 후 정확한 금액을 안내합니다', items: [{ n: '원룸·10평 이하', p: '350만원' }, { n: '20평대', p: '750만원' }, { n: '30평대', p: '1,150만원' }, { n: '40평 이상', p: '상담' }] },
      { title: '공사 범위', multi: true, items: [{ n: '도배·장판', p: '120만원' }, { n: '주방 교체', p: '280만원' }, { n: '욕실 교체', p: '240만원' }, { n: '수납장 제작', p: '60만원' }] }
    ],
    '청소·이사·생활': [
      { title: '집 규모', items: [{ n: '원룸', p: '15만원' }, { n: '투룸', p: '25만원' }, { n: '30평대', p: '40만원' }] },
      { title: '이사 종류', items: [{ n: '일반 이사', p: '0원' }, { n: '반포장 이사', p: '10만원' }, { n: '포장 이사', p: '20만원' }] }
    ],
    '자동차·정비': [
      { title: '차종', items: [{ n: '경차·소형', p: '8만원' }, { n: '중형', p: '11만원' }, { n: '대형·SUV', p: '14만원' }] },
      { title: '작업 항목', multi: true, items: [{ n: '엔진오일', p: '6만원' }, { n: '타이어 4본', p: '28만원' }, { n: '브레이크 패드', p: '12만원' }, { n: '휠얼라인먼트', p: '4만원' }] }
    ],
    '뷰티·네일': [
      { title: '시술 종류', items: [{ n: '젤 네일', p: '4만원' }, { n: '패디큐어', p: '3만5천원' }, { n: '속눈썹', p: '5만원' }] },
      { title: '추가 옵션', multi: true, items: [{ n: '연장', p: '1만원' }, { n: '아트 2개', p: '6천원' }, { n: '케어', p: '5천원' }] }
    ],
    '식당·카페': [
      { title: '인원', items: [{ n: '2명', p: '0원' }, { n: '4명', p: '0원' }, { n: '단체 8명 이상', p: '상담' }] },
      { title: '추가 메뉴', multi: true, items: [{ n: '음료', p: '3,000원' }, { n: '디저트', p: '5,000원' }, { n: '케이크', p: '25,000원' }] }
    ],
    '교육·클래스': [
      { title: '수강 기간', items: [{ n: '1회 체험', p: '3만원' }, { n: '4주', p: '12만원' }, { n: '8주', p: '22만원' }] },
      { title: '준비물', multi: true, items: [{ n: '재료비', p: '2만원' }, { n: '교재', p: '1만5천원' }] }
    ]
  };
  var FALLBACK_GROUPS = [
    { title: '기본 옵션', items: [{ n: '기본', p: '0원' }] },
    { title: '추가 옵션', multi: true, items: [{ n: '옵션 1', p: '0원' }, { n: '옵션 2', p: '0원' }] }
  ];

  function groupsFor(cat) {
    return PRESET_GROUPS[cat] || FALLBACK_GROUPS;
  }

  /* ── 옵션 묶음 → 계산기 마크업 ─────────────────────────────── */
  var EST_CSS = [
    '.lp-est{margin-top:20px;border:1px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden}',
    '.lp-est__head{padding:15px 17px 13px;border-bottom:1px solid var(--line)}',
    '.lp-est__head b{display:block;font-size:14.5px;font-weight:800;letter-spacing:-.02em}',
    '.lp-est__head span{display:block;margin-top:3px;font-size:12.5px;color:var(--muted);line-height:1.6}',
    '.lp-est__grp{padding:13px 17px 4px;border-top:1px solid var(--line)}',
    '.lp-est__grp:first-of-type{border-top:0}',
    '.lp-est__gt{font-size:12.5px;font-weight:800;color:var(--accent);letter-spacing:.02em;margin-bottom:2px}',
    '.lp-est__gn{font-size:11.5px;color:var(--muted);margin-bottom:7px}',
    '.lp-est__row{display:grid;grid-template-columns:18px 1fr auto;gap:11px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line);cursor:pointer}',
    '.lp-est__row:last-child{border-bottom:0}',
    '.lp-est__row input{appearance:none;-webkit-appearance:none;width:18px;height:18px;margin:0;border:1.6px solid var(--line);border-radius:5px;background:#fff;cursor:pointer;position:relative;flex:0 0 auto}',
    '.lp-est__row input:checked{background:var(--accent);border-color:var(--accent)}',
    '.lp-est__row input:checked::after{content:"";position:absolute;left:5px;top:1.5px;width:5px;height:9px;border-right:2px solid var(--accent-ink);border-bottom:2px solid var(--accent-ink);transform:rotate(42deg)}',
    '.lp-est__n{font-size:14.5px;font-weight:650;letter-spacing:-.01em;line-height:1.45}',
    '.lp-est__p{font-size:14px;font-weight:700;color:var(--muted);white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.lp-est__row:has(input:checked) .lp-est__p{color:var(--accent)}',
    '.lp-est__sum{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:15px 17px;border-top:1px solid var(--line);background:var(--soft)}',
    '.lp-est__sum span{font-size:13px;color:var(--muted);font-weight:650}',
    '.lp-est__sum b{font-size:21px;font-weight:850;letter-spacing:-.035em;font-variant-numeric:tabular-nums}',
    '.lp-est__note{padding:0 17px 14px;font-size:12px;line-height:1.6;color:var(--muted)}',
    '.lp-est__note:empty{display:none}',
    '.lp-ask{margin-top:16px;border:1px solid var(--line);border-radius:16px;background:var(--soft);padding:16px 17px}',
    '.lp-ask__t{font-size:14.5px;font-weight:800;letter-spacing:-.02em}',
    '.lp-ask__d{font-size:12.5px;color:var(--muted);margin-top:3px;line-height:1.6}',
    '.lp-ask__row{display:grid;gap:8px;margin-top:12px}',
    '.lp-ask__lab{font-size:11.5px;font-weight:800;color:var(--muted);letter-spacing:.04em}',
    '.lp-ask input,.lp-ask select{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-size:14px;font-family:inherit}',
    '.lp-ask__btn{display:flex;gap:8px;margin-top:12px}',
    '.lp-ask__btn a{flex:1;text-align:center;padding:12px 10px;border-radius:10px;font-size:13.5px;font-weight:800;text-decoration:none;background:var(--accent);color:var(--accent-ink)}',
    '.lp-ask__btn a.ghost{background:transparent;border:1px solid var(--line);color:var(--ink)}',
    '@media (max-width:520px){.lp-est__head,.lp-est__grp,.lp-est__sum,.lp-est__note,.lp-ask{padding-left:15px;padding-right:15px}.lp-est__sum b{font-size:19px}}'
  ].join('');

  var EST_JS = '<script>(function(){' +
    'if(window.__lpEst){return}window.__lpEst=1;' +
    'function won(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,",")+"\\uC6D0"}' +
    'function recalc(box,changed){' +
      'var sum=0,open=0,any=0;' +
      'var grps=box.querySelectorAll("[data-est-grp]");' +
      'var chGrp=null;' +
      'if(changed&&changed.closest){chGrp=changed.closest("[data-est-grp]")}' +
      'for(var g=0;g<grps.length;g++){' +
        'var multi=grps[g].getAttribute("data-multi")==="1";' +
        'var bs=grps[g].querySelectorAll("input[type=checkbox]");' +
        'if(!multi&&changed&&changed.checked&&chGrp===grps[g]){' +
          'for(var j=0;j<bs.length;j++){if(bs[j]!==changed){bs[j].checked=false}}' +
        '}' +
        'var first=true;' +
        'for(var i=0;i<bs.length;i++){' +
          'if(!bs[i].checked){continue}' +
          'if(!multi&&!first){bs[i].checked=false;continue}' +
          'first=false;any++;' +
          'sum+=parseInt(bs[i].getAttribute("data-won"),10)||0;' +
          'if(bs[i].getAttribute("data-open")==="1"){open++}' +
        '}' +
      '}' +
      'var te=box.querySelector("[data-est-total]");' +
      'if(te){te.textContent=any?((open?"\\uC57D ":"")+won(sum)+(open?"\\uBD80\\uD130":"")):"0\\uC6D0"}' +
      'var ne=box.querySelector("[data-est-note]");' +
      'if(ne){ne.textContent=any?"\\uC2E4\\uC81C \\uAE08\\uC561\\uC740 \\uC0C1\\uB2F4\\uC5D0\\uC11C \\uD655\\uC815\\uB429\\uB2C8\\uB2E4. \\uC704 \\uAE08\\uC561\\uC740 \\uACE0\\uB974\\uC2E0 \\uD56D\\uBAA9\\uC758 \\uD45C\\uC2DC \\uAC00\\uACA9 \\uD569\\uACC4\\uC608\\uC694.":""}' +
      'var out=box.querySelector("[data-est-pick]");' +
      'if(out){var picked=[];var cbs=box.querySelectorAll("input[type=checkbox]:checked");for(var k=0;k<cbs.length;k++){picked.push(cbs[k].getAttribute("data-nm"))}out.value=picked.join(", ")}' +
    '}' +
    'document.addEventListener("change",function(e){' +
      'var t=e.target;' +
      'if(!t||!t.matches||!t.matches(".lp-est input[type=checkbox]")){return}' +
      'var box=t.closest(".lp-est");if(!box){return}' +
      'recalc(box,t);' +
      'var q=document.querySelector("[data-ask-pick]");' +
      'if(q){var cbs=box.querySelectorAll("input[type=checkbox]:checked");var picked=[];for(var k=0;k<cbs.length;k++){picked.push(cbs[k].getAttribute("data-nm"))}q.value=picked.join(", ")}' +
    '},false);' +
  '})();<\/script>';

  function estimateHtml(raw) {
    var page = raw || {};
    var groups = page.estimate_groups;
    if (!Array.isArray(groups) || !groups.length) return '';
    var any = false;
    for (var g0 = 0; g0 < groups.length; g0++) {
      if (groups[g0] && Array.isArray(groups[g0].items) && groups[g0].items.length) { any = true; break; }
    }
    if (!any) return '';

    var h = '<section class="lp-sec lp-est-sec"><p class="lp-kicker">ESTIMATE</p>' +
      '<h2 class="lp-h2">' + esc(page.estimate_title || '예상 금액 계산') + '</h2>' +
      '<div class="lp-est"><div class="lp-est__head">' +
      '<b>' + esc(page.estimate_lead || '원하시는 조건을 골라 보세요') + '</b>' +
      '<span>고르신 항목의 표시 금액을 바로 더해 드립니다.</span></div>';

    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g] || {};
      var items = Array.isArray(grp.items) ? grp.items : [];
      if (!items.length) continue;
      h += '<div class="lp-est__grp" data-est-grp="' + g + '" data-multi="' + (grp.multi ? '1' : '0') + '">' +
        '<div class="lp-est__gt">' + esc(grp.title || ('옵션 ' + (g + 1))) + '</div>' +
        (grp.note ? '<div class="lp-est__gn">' + esc(grp.note) + '</div>' : '');
      for (var i = 0; i < items.length; i++) {
        var it = items[i] || {};
        var pv = num(it.p);
        var isOpen = /상담|문의|별도/.test(S(it.p));
        h += '<label class="lp-est__row"><input type="checkbox" data-won="' + pv + '" data-open="' + (isOpen ? '1' : '0') +
          '" data-nm="' + esc(S(it.n)) + '" />' +
          '<span class="lp-est__n">' + esc(S(it.n)) + '</span>' +
          '<span class="lp-est__p">' + esc(S(it.p) || '문의') + '</span></label>';
      }
      h += '</div>';
    }

    h += '<div class="lp-est__sum"><span>합계</span><b data-est-total>0원</b></div>' +
      '<p class="lp-est__note" data-est-note></p></div>';

    /* ── ③ 견적 문의 폼 ─────────────────────────────────────── */
    var cta = page.cta || {};
    var contact = page.contact || {};
    var tel = S(contact.phone).replace(/[^0-9+]/g, '');
    var kakao = S(cta.href);
    var isKakao = /kakao|pf\.kakao/.test(kakao);

    h += '<div class="lp-ask"><div class="lp-ask__t">' + esc(page.ask_title || '견적 문의하기') + '</div>' +
      '<div class="lp-ask__d">' + esc(page.ask_lead || '날짜와 규모를 적어 보내 주시면 맞춰서 안내드립니다.') + '</div>' +
      '<div class="lp-ask__row">' +
      '<div><div class="lp-ask__lab">희망 날짜</div><input type="date" data-ask-date /></div>' +
      '<div><div class="lp-ask__lab">고른 항목</div><input type="text" data-ask-pick placeholder="위에서 골라 주세요" readonly /></div>' +
      '<div><div class="lp-ask__lab">연락처</div><input type="tel" data-ask-tel placeholder="010-0000-0000" /></div>' +
      '</div><div class="lp-ask__btn">' +
      (tel ? '<a class="ghost" data-ask-sms href="sms:' + esc(tel) + '">문자로 보내기</a>' : '') +
      (isKakao ? '<a data-ask-kakao href="' + esc(kakao) + '" target="_blank" rel="noopener">카톡으로 문의</a>' : '') +
      (!tel && !isKakao ? '<a data-ask-copy href="#">문의 내용 복사</a>' : '') +
      '</div></div>';

    h += '<script>(function(){' +
      'function q(s){return document.querySelector(s)}' +
      'function won(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,",")+"\\uC6D0"}' +
      'function body(){' +
        'var d=q("[data-ask-date]"),p=q("[data-ask-pick]"),t=q("[data-ask-tel]");' +
        'var box=q(".lp-est");var tot=box?box.querySelector("[data-est-total]"):null;' +
        'var lines=["\\uACAC\\uC801 \\uBB38\\uC758\\uC785\\uB2C8\\uB2E4."];' +
        'if(d&&d.value)lines.push("\\uD76C\\uB9DD \\uB0A0\\uC9DC: "+d.value);' +
        'if(p&&p.value)lines.push("\\uACE0\\uB978 \\uD56D\\uBAA9: "+p.value);' +
        'if(tot&&tot.textContent&&tot.textContent!=="0\\uC6D0")lines.push("\\uD45C\\uC2DC \\uD569\\uACC4: "+tot.textContent);' +
        'if(t&&t.value)lines.push("\\uC5F0\\uB77D\\uCC98: "+t.value);' +
        'return lines.join("\\n")' +
      '}' +
      'document.addEventListener("click",function(e){' +
        'var a=e.target.closest("[data-ask-sms]");' +
        'if(a){var d=q("[data-ask-date]"),p=q("[data-ask-pick]"),t=q("[data-ask-tel]");' +
          'var sep=/iphone|ipad|ipod/i.test(navigator.userAgent)?"&":"?";' +
          'a.href="sms:"+a.getAttribute("href").slice(4)+sep+"body="+encodeURIComponent(body());return}' +
        'var c=e.target.closest("[data-ask-copy]");' +
        'if(c){e.preventDefault();var ta=document.createElement("textarea");ta.value=body();ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(err){}document.body.removeChild(ta);' +
          'c.textContent="\\uBCF5\\uC0AC\\uD588\\uC5B4\\uC694";setTimeout(function(){c.textContent="\\uBB38\\uC758 \\uB0B4\\uC6A9 \\uBCF5\\uC0AC"},1800)}' +
      '},false);' +
    '})();<\/script>';

    h += EST_JS;
    return h;
  }

  function inject(html, raw, opts) {
    try {
      opts = opts || {};
      if (opts.mini) return html;
      if (!html || html.indexOf('lp-est-sec') >= 0) return html;
      var block = estimateHtml(raw);
      if (!block) return html;
      var at = html.indexOf('<section class="lp-sec lp-faq-sec"');
      if (at < 0) at = html.indexOf('<section class="lp-close');
      if (at > 0) html = html.slice(0, at) + block + html.slice(at);
      else {
        var ft = html.indexOf('<footer class="lp-foot');
        if (ft > 0) html = html.slice(0, ft) + block + html.slice(ft);
        else html += block;
      }
      if (html.indexOf('.lp-est{margin-top') < 0) {
        if (html.indexOf('</style>') > 0) html = html.replace('</style>', EST_CSS + '</style>');
        else html = '<style>' + EST_CSS + '</style>' + html;
      }
    } catch (e) {}
    return html;
  }

  function patchRenderer() {
    var RR = window.LPRender;
    if (!RR || RR.__estV16) return false;
    RR.__estV16 = 1;

    if (typeof RR.docHtml === 'function') {
      var b1 = RR.docHtml;
      RR.docHtml = function (raw, opts) { return inject(b1.apply(RR, arguments), raw, opts); };
    }
    if (typeof RR.bodyHtml === 'function') {
      var b2 = RR.bodyHtml;
      RR.bodyHtml = function (raw, opts) { return inject(b2.apply(RR, arguments), raw, opts); };
    }
    /* 위저드에서 넣은 옵션 묶음을 page_data 에 실어 보냅니다. */
    if (typeof RR.pageDataFromBrief === 'function') {
      var b3 = RR.pageDataFromBrief;
      RR.pageDataFromBrief = function (brief) {
        var page = b3.apply(RR, arguments);
        try {
          var g = window.__lpEstGroups;
          if (page && Array.isArray(g) && g.length) page.estimate_groups = g;
        } catch (e) {}
        return page;
      };
    }
    return true;
  }

  /* ── ① 「나머지는 알아서」 + 옵션 묶음 편집기 ───────────────── */
  function wizardPatch() {
    var main = document.getElementById('main');
    if (!main) return;
    /* 업종을 바꾸면 그 업종의 기본 묶음으로 다시 깔아 줍니다. */
    if (window.__lpxCat && window.__lpxCat !== window.__lpxCatDrawn) {
      window.__lpxCatDrawn = window.__lpxCat;
      window.__lpEstGroups = groupsFor(window.__lpxCat);
      var old = main.querySelector('[data-lpx="est"]');
      if (old) old.remove();
    }
    if (main.querySelector('[data-lpx="auto"]')) { syncEditor(main); return; }

    var foot = main.querySelector('.wizard__foot');
    if (!foot) return;
    if (!foot.querySelector('[data-lpx="auto"]')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skip';
      btn.setAttribute('data-lpx', 'auto');
      btn.textContent = '나머지는 알아서';
      btn.style.fontWeight = '800';
      btn.addEventListener('click', autoRun);
      foot.insertBefore(btn, foot.querySelector('.spacer'));
    }
    syncEditor(main);
  }

  function stepNo(main) {
    var c = main.querySelector('.wizard__counter');
    var m = c ? S(c.textContent).match(/질문\s*(\d+)/) : null;
    return m ? parseInt(m[1], 10) : -1;
  }

  function autoRun() {
    var main = document.getElementById('main');
    if (!main) return;
    var guard = 0;
    (function walk() {
      if (guard++ > 24) return;
      var m = document.getElementById('main');
      if (!m) return;
      var before = stepNo(m);
      var submit = m.querySelector('[data-lp="submit"]');
      if (submit) {
        toastLite('필수 항목(가게 이름·메뉴·버튼 링크)만 확인하고 아래 버튼을 눌러 주세요');
        return;
      }
      var skip = m.querySelector('[data-lp="w-skip"]');
      var next = m.querySelector('[data-lp="w-next"]');
      if (skip) { skip.click(); }
      else if (next) { next.click(); }
      setTimeout(function () {
        var m2 = document.getElementById('main');
        if (!m2) return;
        var err = m2.querySelector('#wiz-err.is-on');
        if (err) { toastLite(err.textContent); return; }
        if (stepNo(m2) === before) return;
        walk();
      }, 140);
    })();
  }

  function toastLite(msg) {
    try {
      if (window.StudioUI && StudioUI.toast) { StudioUI.toast(msg, { ms: 3600 }); return; }
    } catch (e) {}
    console.log('[lpx]', msg);
  }

  /* 업종은 위저드 상태 안에 있어서 화면에서만 읽으면 놓칩니다.
     업종 버튼을 누를 때 기억해 둡니다. */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-lp="cat"]') : null;
    if (t) window.__lpxCat = S(t.getAttribute('data-v')).trim();
  }, true);

  function currentCat(main) {
    if (window.__lpxCat) return window.__lpxCat;
    try {
      var on = main.querySelector('[data-lp="cat"].is-on');
      if (on) return S(on.getAttribute('data-v') || on.textContent).trim();
    } catch (e) {}
    return '';
  }

  function syncEditor(main) {
    var step = main.querySelector('[data-lp-menu-name="0"]');
    var panel = main.querySelector('[data-lpx="est"]');
    if (!step) { if (panel) panel.remove(); return; }
    if (panel) return;

    var body = step.closest('.sflp-menu-row');
    var host = (body && body.parentNode) || main.querySelector('.qcard__body');
    if (!host) return;

    var cat = currentCat(main);

    var groups = window.__lpEstGroups;
    if (!Array.isArray(groups) || !groups.length) {
      groups = groupsFor(cat);
      window.__lpEstGroups = groups;
    }

    var box = document.createElement('div');
    box.setAttribute('data-lpx', 'est');
    box.style.cssText = 'margin-top:16px;border:1px solid #E4E1EF;border-radius:14px;padding:13px 14px;background:#FBFAFE';
    box.innerHTML =
      '<div style="font-size:13px;font-weight:800;letter-spacing:-.01em">옵션 견적 묶음 <span style="font-weight:600;color:#6B6880">· 선택</span></div>' +
      '<div style="font-size:11.8px;color:#6B6880;line-height:1.6;margin-top:4px">손님이 골라서 합계를 볼 수 있는 묶음입니다. 한 줄에 <b>묶음이름 | 항목=금액, 항목=금액</b> 형식으로 적어 주세요. 금액에 「상담」이라고 쓰면 합계에서 빠집니다.</div>' +
      '<textarea data-lpx="est-text" style="width:100%;margin-top:9px;min-height:86px;padding:10px 11px;border:1px solid #E4E1EF;border-radius:10px;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;line-height:1.6;background:#fff"></textarea>' +
      '<div style="display:flex;gap:8px;margin-top:8px">' +
      '<button type="button" data-lpx="est-reset" style="flex:1;padding:9px;border:1px solid #E4E1EF;background:#fff;border-radius:9px;font-size:12.5px;font-weight:700;color:#6B6880">업종 기본값으로</button>' +
      '</div>';

    host.appendChild(box);

    var ta = box.querySelector('[data-lpx="est-text"]');
    ta.value = groupsToText(groups);
    ta.addEventListener('input', function () {
      window.__lpEstGroups = textToGroups(ta.value);
    });
    box.querySelector('[data-lpx="est-reset"]').addEventListener('click', function () {
      var g2 = groupsFor(currentCat(main));
      window.__lpEstGroups = g2;
      ta.value = groupsToText(g2);
    });
  }

  function groupsToText(groups) {
    return (groups || []).map(function (g) {
      return S(g.title) + ' | ' + (g.items || []).map(function (it) {
        return S(it.n) + '=' + S(it.p);
      }).join(', ');
    }).join('\n');
  }

  function textToGroups(txt) {
    var out = [];
    S(txt).split('\n').forEach(function (line) {
      line = line.trim();
      if (!line) return;
      var parts = line.split('|');
      if (parts.length < 2) return;
      var title = parts[0].trim();
      var rest = parts.slice(1).join('|');
      var items = rest.split(',').map(function (piece) {
        var kv = piece.split('=');
        var n = (kv[0] || '').trim();
        var p = (kv[1] || '').trim();
        if (!n) return null;
        return { n: n, p: p };
      }).filter(Boolean);
      if (!title || !items.length) return;
      out.push({ title: title, items: items });
    });
    return out;
  }

  /* ── 렌더러·위저드 감시 ───────────────────────────────────── */
  function boot() {
    patchRenderer();
    wizardPatch();
    try {
      var obs = new MutationObserver(function () {
        patchRenderer();
        try { wizardPatch(); } catch (e) {}
      });
      var main = document.getElementById('main');
      if (main) obs.observe(main, { childList: true, subtree: true });
      else document.addEventListener('DOMContentLoaded', function () {
        var m = document.getElementById('main');
        if (m) obs.observe(m, { childList: true, subtree: true });
      });
    } catch (e) {}
  }

  /* landing-samples.js 는 landing-render.js 보다 먼저 실행됩니다.
     렌더러가 준비되는 순간에 붙입니다. */
  if (!patchRenderer()) {
    try {
      var d = Object.getOwnPropertyDescriptor(window, 'LPRender');
      var prevSet = d && d.set;
      var cur = window.LPRender;
      Object.defineProperty(window, 'LPRender', {
        configurable: true, enumerable: true,
        get: function () { return cur; },
        set: function (v) {
          if (prevSet) { try { prevSet.call(window, v); } catch (e) {} }
          cur = v;
          try { patchRenderer(); } catch (e) {}
        }
      });
    } catch (e) {
      var n = 0;
      var iv = setInterval(function () {
        if (patchRenderer() || ++n > 900) clearInterval(iv);
      }, 16);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* ══════════════════════════════════════════════════════════════
   VER 20 · 시안 18종 에디토리얼 보강 (2026-12-04)
   ─ 새 랜딩 구조(약속·옵션·일정표·FAQ·가격 주석·2단 쇼케이스)에 맞춰
     시안마다 그 업종의 말투로 내용을 채웁니다.
   ─ 기존 page 의 값은 그대로 두고, 비어 있는 항목만 덧붙입니다.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VER = 20;
  if ((window.__lpxEnrich || 0) >= VER) return;
  window.__lpxEnrich = VER;
  var S = window.LP_SAMPLES;
  if (!S) return;

  var EX = {

    atelier: {
      promise: { line: '주문 전에 제작 기간을 먼저 말씀드립니다', note: '평균 3주. 원목 종류에 따라 달라지면 시작 전에 정확한 날짜를 알려 드려요.' },
      price_note: '표시 금액은 기본 사이즈 기준입니다. 실측 후 확정해서 다시 안내드립니다.',
      timeline_title: '주문하고 받기까지',
      timeline: [
        { d: '1일', t: '상담 · 원목 선택', d2: '쓰실 공간 사진과 치수를 보내 주세요.' },
        { d: '3일', t: '도면 · 견적', d2: '치수와 마감을 정해 견적을 드립니다.' },
        { d: '3주', t: '제작', d2: '만드는 과정을 사진으로 보내 드려요.' },
        { d: '+2일', t: '배송 · 설치', d2: '가구에 맞춰 조정하고 놓을 자리까지 잡아 드립니다.' }
      ],
      faq: [
        { q: '제작 기간은 얼마나 걸리나요?', a: '평균 3주입니다. 원목 종류와 사이즈에 따라 일주일 정도 더 걸릴 수 있고, 주문 전에 정확한 날짜를 먼저 말씀드립니다.' },
        { q: '원목이 갈라지면 어떻게 하나요?', a: '평생 무상으로 고쳐 드립니다. 사진을 보내 주시면 상태를 보고 방문 일정을 잡아요.' },
        { q: '사이즈를 바꿀 수 있나요?', a: '가능합니다. 실측 후 견적이 조금 달라질 수 있어 상담 때 함께 정합니다.' }
      ],
      menu: [
        { meta: '오크 · 월넛 · 3주 제작', desc: '소파 옆에 두기 좋은 크기로 만듭니다. 상판 두께와 다리 높이는 앉으실 때 손이 닿는 위치를 기준으로 맞춰요.', list: ['원목 종류 선택 (오크·월넛)', '상판 30mm · 모서리 라운딩', '배송·설치 포함'] },
        { meta: '2주 제작 · 등받이 각도 조정', desc: '식탁 의자로도, 책상 의자로도 씁니다. 앉아 보시고 등받이 각도를 정하면 그대로 만들어 드려요.', list: ['등받이 각도 조정', '천연 오일 마감', '짝수 주문 시 견적 조정'] },
        { meta: '실측 후 견적 · 4주', desc: '벽면 치수를 재고 문이 열리는 방향까지 확인한 뒤 만듭니다.', list: ['벽면 실측', '수납 칸 구성 상담'] }
      ]
    },

    noir: {
      promise: { line: '하루 열두 석만 받습니다', note: '예약 없이 오시면 자리가 없을 수 있어요. 계절이 바뀌면 코스도 통째로 바뀝니다.' },
      price_note: '1인 기준입니다. 와인 페어링과 부가세는 별도로 계산됩니다.',
      timeline_title: '예약하고 오시는 날',
      timeline: [
        { d: '예약 시', t: '알레르기 확인', d2: '드시지 못하는 재료를 미리 알려 주세요.' },
        { d: '당일', t: '코스 시작', d2: '한 접시씩 설명과 함께 나옵니다.' },
        { d: '마지막', t: '디저트 · 차', d2: '식사 뒤 대화할 자리를 남겨 둡니다.' }
      ],
      faq: [
        { q: '예약은 언제까지 해야 하나요?', a: '사흘 전까지 받습니다. 당일 예약은 자리가 남아 있으면 카톡으로 안내드려요.' },
        { q: '못 먹는 재료가 있으면요?', a: '예약할 때 알려 주시면 코스를 조정합니다. 그날 준비에 따라 두 가지까지 바꿀 수 있어요.' },
        { q: '주차는 되나요?', a: '건물 뒤편에 세 대까지 가능합니다. 예약 때 차량 대수를 알려 주세요.' }
      ],
      menu: [
        { meta: '6코스 · 2시간', desc: '제철 재료로만 짭니다. 재료가 바뀌면 코스도 함께 바뀌어요.', list: ['계절 재료 6접시', '알레르기 코스 조정', '페어링 선택 가능'] },
        { meta: '4코스 · 주중 한정', desc: '점심에 맞춰 가볍게 짠 코스입니다. 저녁 코스보다 두 접시 적어요.', list: ['주중 12:00 – 14:00', '2인부터 예약'] },
        { meta: '4잔 · 코스에 맞춰', desc: '소믈리에가 코스 순서에 맞춰 고릅니다. 술을 못 드시면 논알콜로 바꿔 드려요.', list: ['논알콜 페어링 가능'] }
      ]
    },

    sage: {
      promise: { line: '한 클래스에 여덟 명까지만', note: '선생님이 한 분씩 자세를 봐 드릴 수 있는 인원입니다. 매트와 소도구는 준비되어 있어요.' },
      price_note: '수업은 한 달 단위로 결제합니다. 중간에 쉬어야 하면 남은 횟수는 다음 달로 넘겨 드려요.',
      timeline_title: '처음 오시는 날',
      timeline: [
        { d: '10분 전', t: '도착 · 상담', d2: '몸이 불편한 곳을 먼저 말씀해 주세요.' },
        { d: '60분', t: '수업', d2: '호흡부터 천천히, 무리하지 않는 선에서 진행합니다.' },
        { d: '수업 후', t: '자세 메모', d2: '오늘 본 자세와 집에서 해 볼 동작을 알려 드려요.' }
      ],
      faq: [
        { q: '운동을 처음 하는데 괜찮을까요?', a: '괜찮습니다. 첫 수업은 호흡과 기본 자세부터 하고, 몸 상태를 본 뒤에 동작을 늘려요.' },
        { q: '준비물이 있나요?', a: '없습니다. 매트와 소도구는 모두 준비되어 있어 편한 옷만 입고 오시면 됩니다.' },
        { q: '몇 번 다녀야 느나요?', a: '보통 한 달에 두세 번은 가셔야 몸이 기억합니다. 급하게 늘리기보다 꾸준히 오시는 걸 권해요.' }
      ],
      menu: [
        { meta: '한 달 · 8회 · 60분', desc: '주 2회, 같은 시간에 오시는 수업입니다. 인원이 정해져 있어 자리가 유지돼요.', list: ['8명 정원', '매트·소도구 무료', '월 단위 결제'] },
        { meta: '1:1 · 60분 · 10회', desc: '몸 상태에 맞춰 순서를 짭니다. 재활이 필요한 분께 권해요.', list: ['시간 예약제', '자세 사진 기록'] }
      ]
    },

    pilates: {
      promise: { line: '한 타임 네 명, 끝까지 봅니다', note: '동작을 세는 수업이 아니라 몸을 보는 수업입니다. 한 명씩 순서대로 자세를 잡아 드려요.' },
      price_note: '체험 수업은 한 번만 받을 수 있습니다. 첫 달은 기초 동작부터 시작합니다.',
      timeline_title: '등록하면 이렇게 진행돼요',
      timeline: [
        { d: '1일', t: '체험 수업', d2: '몸 상태를 보고 어떤 수업이 맞는지 정합니다.' },
        { d: '1주', t: '기초 동작', d2: '호흡과 골반 위치부터 익힙니다.' },
        { d: '1개월', t: '개인 순서 정리', d2: '뻐근한 곳에 맞춰 동작 순서를 바꿔 드려요.' }
      ],
      faq: [
        { q: '허리가 안 좋은데 할 수 있나요?', a: '오히려 그런 분이 많습니다. 체험 수업 때 불편한 곳을 말씀해 주시면 그 자리에 맞춰 동작을 바꿔 드려요.' },
        { q: '주차할 곳이 있나요?', a: '건물 뒤에 두 대까지 됩니다. 수업 시간이 겹치면 미리 말씀해 주세요.' },
        { q: '수업을 못 가면 어떻게 되나요?', a: '수업 하루 전까지 알려 주시면 한 달 안에 다른 시간으로 옮겨 드립니다.' }
      ],
      menu: [
        { meta: '50분 · 처음 오시는 분', desc: '몸 상태를 먼저 보고, 지금 맞는 동작부터 시작합니다. 운동화는 필요 없어요.', list: ['1:4 소수정예', '자세 사진 확인', '첫 달 기초부터'] },
        { meta: '한 달 · 8회 · 50분', desc: '같은 요일, 같은 시간에 오시는 수업입니다. 한 타임 네 명까지만 받아요.', list: ['주 2회 고정', '결석 시 보강 1회'] },
        { meta: '60분 · 재활·교정', desc: '수술 뒤 재활이나 오래된 통증이 있는 분께 권합니다. 순서를 따로 짭니다.', list: ['1:1 진행', '병원 소견 있으면 함께 봅니다'] }
      ]
    },

    nail: {
      promise: { line: '한 번에 한 분만 받습니다', note: '예약 시간을 넉넉히 잡아 두고, 다른 손님을 기다리게 하지 않습니다.' },
      price_note: '리무빙과 케어가 포함된 금액입니다. 디자인을 더하시면 상담 때 금액을 알려 드려요.',
      timeline_title: '예약하고 오시면',
      timeline: [
        { d: '도착', t: '손 상태 확인', d2: '얇아진 곳, 상처가 있는 곳을 먼저 봅니다.' },
        { d: '20분', t: '디자인 상담', d2: '사진을 보여 주시면 손 모양에 맞춰 다시 잡아 드려요.' },
        { d: '60–90분', t: '시술', d2: '파일링부터 마감까지 한 번에 끝냅니다.' }
      ],
      faq: [
        { q: '손톱이 얇아도 할 수 있나요?', a: '가능합니다. 그런 분은 연장을 줄이고 케어를 먼저 합니다. 상담 때 손톱 상태를 보고 정해요.' },
        { q: '예약 없이 가도 되나요?', a: '어려워요. 한 분씩만 받아서 예약이 없으면 자리가 비어 있어도 시작하지 않습니다.' },
        { q: '얼마나 가나요?', a: '보통 3–4주 갑니다. 손을 많이 쓰시면 2주 반쯤에 리무빙을 권해 드려요.' }
      ],
      menu: [
        { meta: '리무빙 포함 · 60분', desc: '손톱 색을 해치지 않는 시럽으로 두세 번 올립니다. 다음 달까지 버티는 걸 기준으로 해요.', list: ['얇아지지 않는 파일링', '디자인 상담 20분'] },
        { meta: '디자인 +10,000원', desc: '끝을 살짝 밝게 두는 방식으로, 자라도 경계가 덜 보입니다.', list: ['프렌치·그라데이션', '3주 뒤 리터치 가능'] },
        { meta: '손상된 손톱 · 75분', desc: '젤을 오래 하신 분께 권합니다. 얇아진 곳을 채우고 색을 올려요.', list: ['큐티클 케어 포함', '영양제 도포'] }
      ]
    },

    laundry: {
      promise: { line: '맡기고 이틀, 문 앞에서 돌려드립니다', note: '울산 전지역 픽업·배송. 오늘 18시 전에 신청하면 모레 아침에 받으실 수 있어요.' },
      price_note: '픽업·배송비는 포함된 금액입니다. 암막 커튼처럼 무거운 소재는 별도로 안내드려요.',
      options_title: '얼마나 자주 맡기실지',
      options_note: '한 번만 맡기셔도 되고, 정기로 돌리면 픽업 날짜를 정해 두고 자동으로 오갑니다.',
      options: [
        { name: '한 번', desc: '필요할 때만', price: '12,000원부터', list: [{ t: '픽업·배송 포함' }, { t: '2일 안에 반환' }, { t: '얼룩 사전 확인' }, { t: '정기 할인', on: false }] },
        { name: '정기 4주', desc: '이불·수건처럼 자주 쓰는 것', price: '월 38,000원', pick: true, list: [{ t: '주 1회 픽업' }, { t: '2일 안에 반환' }, { t: '얼룩 사전 확인' }, { t: '10% 할인' }] },
        { name: '정기 8주', desc: '혼자 사시는 분', price: '월 24,000원', list: [{ t: '2주 1회 픽업' }, { t: '3일 안에 반환' }, { t: '얼룩 사전 확인' }, { t: '5% 할인' }] }
      ],
      timeline_title: '맡기고 받기까지',
      timeline: [
        { d: '1일 차', t: '문 앞 픽업', d2: '오늘 18시 전에 신청하면 다음 날 아침에 가져갑니다.' },
        { d: '1–2일 차', t: '세탁 · 건조', d2: '얼룩은 부위별로 먼저 처리하고 소재에 맞는 온도로만 세탁합니다.' },
        { d: '2일 차', t: '문 앞 배송', d2: '받으실 시간을 문자로 먼저 알려 드려요.' }
      ],
      faq: [
        { q: '얼룩이 안 지워지면요?', a: '시작 전에 사진으로 먼저 알려 드립니다. 지워지지 않는 얼룩은 비용을 받지 않습니다.' },
        { q: '오리털 이불도 되나요?', a: '됩니다. 오리털은 전용 세제와 낮은 온도로 따로 돌리고, 완전히 건조한 뒤에 보내 드려요.' },
        { q: '당일도 가능한가요?', a: '오전 10시 전에 신청하시면 늦은 저녁에 받으실 수 있어요. 급하시면 전화로 먼저 확인해 주세요.' }
      ],
      menu: [
        { meta: '퀸 1채 · 픽업·배송 포함', desc: '10년 쓴 이불도 돌려 보면 새 이불 같았다는 말을 듣습니다. 소재를 먼저 확인하고 맞는 온도로만 세탁해요.', list: ['오리털·양모 전용 세제', '완전 건조 후 포장'] },
        { meta: '1켤레 · 3켤레 이상 8,000원', desc: '신발 안쪽까지 세척하고, 끈은 빼서 따로 빨아 다시 묶어 드립니다.', list: ['안창 분리 세척', '끈 세탁·재조립'] },
        { meta: '1장 · 암막 별도', desc: '커튼은 걸었을 때 주름이 살아 있게 다림질해서 보내 드립니다.', list: ['주름 유지 다림질', '고리 재장착'] }
      ]
    },

    frame09: {
      promise: { line: '얼굴은 그대로, 빛과 톤만 정리합니다', note: '보정은 3–8컷. 원본도 함께 드리니 고르시면 됩니다.' },
      price_note: '촬영비에 보정 컷수가 포함되어 있습니다. 추가 보정은 컷당 15,000원입니다.',
      timeline_title: '촬영 당일',
      timeline: [
        { d: '도착', t: '의상 · 헤어 정리', d2: '거울 앞에서 15분 정도 정리합니다.' },
        { d: '30–60분', t: '촬영', d2: '웃는 얼굴보다 편한 얼굴이 나오게 중간에 쉬어 가며 찍어요.' },
        { d: '3일 뒤', t: '셀렉 · 보정', d2: '원본에서 고르시면 보정해서 보내 드립니다.' }
      ],
      faq: [
        { q: '보정을 많이 하나요?', a: '얼굴은 손대지 않고 빛과 톤, 배경만 정리합니다. 원하시면 잡티 정도만 지워 드려요.' },
        { q: '원본도 받을 수 있나요?', a: '네, 촬영 원본 전체를 드립니다. 고르신 컷은 보정본으로 따로 보내 드려요.' },
        { q: '반려동물과 함께 찍을 수 있나요?', a: '가능합니다. 스튜디오가 넓어서 아이가 돌아다녀도 배경이 나옵니다.' }
      ],
      menu: [
        { meta: '30분 · 보정 3컷', desc: '프로필 사진은 어깨선과 표정이 다 나옵니다. 배경은 무채색으로 정리해 어디에 올려도 튀지 않게 해요.', list: ['헤어·의상 정리 15분', '보정 3컷 · 원본 전체', '배경 2종'] },
        { meta: '60분 · 보정 8컷', desc: '웃는 얼굴, 무표정, 두 사람이 마주 보는 컷까지 여러 각도로 남깁니다.', list: ['의상 2벌', '보정 8컷', '사진 크기 별도 안내'] },
        { meta: '3시간 · 컷수 협의', desc: '제품 사진은 배경과 조명을 매번 새로 잡습니다. 납품 규격을 미리 알려 주세요.', list: ['조명 세팅 포함', '규격 맞춤 납품'] }
      ]
    },

    cafe: {
      promise: { line: '로스팅 날짜를 적어 드립니다', note: '원두는 로스팅한 날부터 2주 안에 드시는 게 가장 좋습니다.' },
      price_note: '원두 가격은 200g 기준입니다. 1kg은 15% 할인됩니다.',
      timeline_title: '원두가 오기까지',
      timeline: [
        { d: '화 · 금', t: '로스팅', d2: '그날 필요한 양만 소량으로 볶습니다.' },
        { d: '다음 날', t: '포장', d2: '가스를 빼고 포장해 로스팅 날짜를 적습니다.' },
        { d: '2–3일', t: '배송', d2: '받으신 뒤 3–5일부터 맛이 가장 좋습니다.' }
      ],
      faq: [
        { q: '원두를 고르기 어려운데요.', a: '드시는 방식(핸드드립·에스프레소)과 좋아하는 맛을 말씀해 주시면 두세 가지로 좁혀 드려요.' },
        { q: '분쇄해서 보내 주시나요?', a: '가능합니다. 쓰시는 기구를 알려 주세요. 가능하면 원두로 받아 바로 갈아 드시는 걸 권해요.' },
        { q: '자리는 예약해야 하나요?', a: '평일은 예약 없이 오셔도 됩니다. 주말 오후와 단체는 미리 알려 주세요.' }
      ],
      menu: [
        { meta: '오늘의 싱글 오리진', desc: '그날 볶은 원두로 내립니다. 산미가 도는 날과 묵직한 날이 번갈아 나와요.', list: ['매일 원두 교체', '드립 방식 선택'] },
        { meta: '우유 160ml', desc: '에스프레소 두 샷에 우유를 살짝 데워 올립니다. 카푸치노보다 부드러워요.', list: ['오트 우유로 변경 가능'] },
        { meta: '200g · 로스팅 날짜 기재', desc: '집에서 드실 원두입니다. 마음에 드는 맛을 말씀해 주시면 다음 로스팅에 맞춰 드려요.', list: ['분쇄 선택 가능', '1kg 15% 할인'] }
      ]
    },

    interior: {
      promise: { line: '견적에서 금액이 바뀌지 않습니다', note: '자재 값이 오르거나 추가 공사가 필요하면 시작 전에 말씀드리고 동의를 받습니다.' },
      price_note: '24평 기준 금액입니다. 평수와 자재 등급에 따라 달라지며, 실측 후 확정 견적을 드립니다.',
      options_title: '어디까지 하실지',
      options_note: '한 번에 다 하지 않아도 됩니다. 지금 필요한 것만 먼저 하시고 나중에 이어서 하셔도 견적은 그대로예요.',
      options: [
        { name: '기본', desc: '도배 · 장판', price: '210만원부터', list: [{ t: '실크·합지 선택' }, { t: '2.0T 장판' }, { t: '걸레받이 포함' }, { t: '강마루', on: false }, { t: '주방 교체', on: false }] },
        { name: '표준', desc: '기본 + 강마루', price: '390만원부터', pick: true, list: [{ t: '실크·합지 선택' }, { t: '강마루 시공' }, { t: '걸레받이 포함' }, { t: '문턱·몰딩 정리' }, { t: '주방 교체', on: false }] },
        { name: '전체', desc: '기본 + 강마루 + 주방', price: '680만원부터', list: [{ t: '실크·합지 선택' }, { t: '강마루 시공' }, { t: '주방 상하부 교체' }, { t: '수전·후드 교체' }, { t: '폐기물 처리' }] }
      ],
      timeline_title: '시공 일정',
      timeline: [
        { d: '1일 차', t: '실측 · 견적', d2: '짐을 빼실 날짜까지 함께 정합니다.' },
        { d: '2일 차', t: '철거 · 바탕 정리', d2: '벽지가 들뜬 곳은 먼저 보수합니다.' },
        { d: '3–4일 차', t: '도배 · 장판 · 강마루', d2: '마감 순서를 지켜 하루에 몰아 하지 않습니다.' },
        { d: '5일 차', t: '마감 점검', d2: '몰딩과 문턱을 정리하고 사진으로 보고합니다.' }
      ],
      faq: [
        { q: '짐이 있는 상태로도 되나요?', a: '가능합니다. 큰 가구만 한쪽으로 모아 주시면 나머지는 저희가 덮개를 씌워 작업합니다.' },
        { q: '견적이 도중에 오르지 않나요?', a: '오르지 않습니다. 자재 값이 바뀌거나 추가 공사가 필요하면 시작 전에 먼저 말씀드리고 동의를 받아요.' },
        { q: 'A/S는 어떻게 되나요?', a: '도배·장판은 1년, 강마루는 2년까지 들뜸·벌어짐을 무상으로 다시 잡아 드립니다.' }
      ],
      menu: [
        { meta: '24평 기준 · 실크·합지', desc: '벽지 종류를 고르실 때 채광을 먼저 봅니다. 해가 잘 드는 집은 조금 어두운 톤이, 반대인 집은 밝은 톤이 낫습니다.', list: ['실크·합지 선택', '걸레받이 포함', '바탕 보수 별도 안내'] },
        { meta: '24평 기준 · 2.0T', desc: '장판은 두께보다 바탕이 중요합니다. 바탕이 고르지 않으면 먼저 평탄 작업을 합니다.', list: ['2.0T 기준', '평탄 작업 포함', '문턱 낮춤 협의'] },
        { meta: '24평 기준 · 걸레받이 포함', desc: '강마루는 하루에 다 깔지 않습니다. 붙일 곳과 띄울 곳을 나눠 시공해야 나중에 벌어지지 않아요.', list: ['원목·강마루 선택', '2년 A/S', '몰딩 마감 포함'] }
      ]
    },

    clinic: {
      promise: { line: '진찰과 설명에 시간을 씁니다', note: '한 사람당 20분 이상. 무엇이 왜 불편한지 이해하신 뒤에 치료를 시작합니다.' },
      price_note: '비급여 항목은 치료 전에 금액을 먼저 안내합니다. 급여 항목은 본인부담금이 다를 수 있어요.',
      timeline_title: '진료 흐름',
      timeline: [
        { d: '접수', t: '문진표 작성', d2: '불편한 곳과 언제부터였는지 적어 주세요.' },
        { d: '20분', t: '진찰 · 설명', d2: '치료 계획과 예상 기간을 함께 정합니다.' },
        { d: '치료', t: '침 · 추나', d2: '그날 상태에 맞춰 강도를 조절합니다.' }
      ],
      faq: [
        { q: '보험 적용이 되나요?', a: '침과 한약은 대부분 적용됩니다. 추나는 진찰 후 적용 여부를 알려 드려요.' },
        { q: '몇 번 다녀야 하나요?', a: '증상에 따라 다릅니다. 첫 진찰 때 예상 횟수를 말씀드리고, 좋아지는 속도를 보며 줄여 갑니다.' },
        { q: '예약 없이 가도 되나요?', a: '가능하지만 대기 시간이 길 수 있습니다. 전화로 먼저 확인하시면 기다리지 않아요.' }
      ],
      menu: [
        { meta: '약 20분 · 측정 포함', desc: '증상만 듣고 바로 치료하지 않습니다. 움직임을 직접 확인하고 어디서 시작됐는지 찾아요.', list: ['문진 · 움직임 확인', '치료 계획 설명'] },
        { meta: '부위·개수에 따라', desc: '침은 개수보다 위치가 중요합니다. 그날 상태에 맞춰 자리를 잡습니다.', list: ['전침 가능', '보험 적용'] },
        { meta: '보험 적용 여부 확인', desc: '추나는 손으로 직접 교정합니다. 처음에는 강하게 하지 않습니다.', list: ['진찰 후 적용 판단', '치료 후 자세 안내'] }
      ]
    },

    lawyer: {
      promise: { line: '첫 상담은 60분을 비워 둡니다', note: '사건을 정리하는 데 필요한 시간입니다. 상담 뒤 수임하지 않으셔도 비용은 같습니다.' },
      price_note: '상담료는 60분 기준입니다. 사건 수임은 규모에 따라 별도로 정하고, 서면으로 먼저 안내합니다.',
      timeline_title: '상담부터 진행까지',
      timeline: [
        { d: '1일', t: '상담 예약', d2: '사건 종류와 급한 정도를 먼저 알려 주세요.' },
        { d: '상담일', t: '60분 상담', d2: '자료를 함께 보고 가능한 방향을 정리합니다.' },
        { d: '1주', t: '수임 · 착수', d2: '진행 순서와 예상 기간을 서면으로 드립니다.' }
      ],
      faq: [
        { q: '상담만 받아도 되나요?', a: '됩니다. 상담 뒤 다른 곳을 알아보셔도 괜찮습니다. 상담 내용은 정리해서 한 장으로 드려요.' },
        { q: '비용은 어떻게 정해지나요?', a: '사건 종류와 규모로 정합니다. 시작 전에 서면으로 금액과 포함 범위를 먼저 안내하고, 중간에 바꾸지 않습니다.' },
        { q: '진행 상황을 알 수 있나요?', a: '기일이 잡히거나 서류가 나오면 바로 연락드립니다. 길게 기다리시는 일이 없도록 일주일에 한 번은 상태를 알려 드려요.' }
      ],
      menu: [
        { meta: '60분 · 자료 지참', desc: '계약서·문자·통장 내역을 가져오시면 그 자리에서 쟁점을 정리합니다. 상담 뒤 정리 노트를 드려요.', list: ['쟁점 정리 노트 제공', '상담 뒤 수임 선택'] },
        { meta: '사건 규모에 따라', desc: '수임료는 사건 단계별로 나눕니다. 착수금과 성공보수 구성을 서면으로 먼저 알려 드려요.', list: ['단계별 비용 안내', '진행 상황 주 1회 공유'] },
        { meta: '계약서 · 내용증명', desc: '보내기 전에 문장 하나하나를 봅니다. 상대가 어떻게 읽을지까지 확인해서 고쳐 드려요.', list: ['문장 단위 검토', '발송 대행 가능'] }
      ]
    },

    exportcar: {
      promise: { line: '말소부터 선적까지 한 창구에서', note: '서류 진행 상황을 단계마다 사진과 함께 보내 드립니다.' },
      price_note: '대행 수수료입니다. 관세·운송비는 항구와 차종에 따라 달라져 견적서에 따로 적어 드립니다.',
      options_title: '어디까지 맡기실지',
      options_note: '서류만 맡기셔도 되고, 선적까지 한 번에 맡기셔도 됩니다.',
      options: [
        { name: '서류만', desc: '말소 · 수출신고', price: '180,000원', list: [{ t: '말소 등록' }, { t: '수출신고' }, { t: '서류 사본 전달' }, { t: '선적', on: false }, { t: '통관', on: false }] },
        { name: '서류 + 선적', desc: '컨테이너 · RORO', price: '견적', pick: true, list: [{ t: '말소 등록' }, { t: '수출신고' }, { t: '선적 예약' }, { t: 'B/L 전달' }, { t: '통관', on: false }] },
        { name: '전체 대행', desc: '통관까지', price: '견적', list: [{ t: '말소 등록' }, { t: '수출신고' }, { t: '선적 예약' }, { t: '수입국 통관' }, { t: '현지 인도 확인' }] }
      ],
      timeline_title: '수출 진행 순서',
      timeline: [
        { d: '1일', t: '차량 확인 · 견적', d2: '연식·주행거리·항구를 알려 주시면 금액을 계산합니다.' },
        { d: '2–3일', t: '말소 · 수출신고', d2: '서류를 한 창구에서 처리하고 사본을 보내 드려요.' },
        { d: '1주', t: '선적 예약', d2: '항구와 선사 일정을 비교해 가장 빠른 날로 잡습니다.' },
        { d: '선적 후', t: 'B/L · 통관', d2: '선적 서류를 보내고 도착 전까지 연락드립니다.' }
      ],
      faq: [
        { q: '서류를 직접 준비해야 하나요?', a: '아닙니다. 차량 등록증과 신분증 사본만 주시면 나머지는 저희가 처리합니다.' },
        { q: '얼마나 걸리나요?', a: '서류만 하면 3일, 선적까지 하면 항구 일정에 따라 1–2주 걸립니다. 선사 사정으로 밀리면 바로 알려 드려요.' },
        { q: '비용은 언제 내나요?', a: '착수할 때 절반, 선적 서류가 나올 때 나머지를 받습니다. 견적서에 항목별로 적어 드립니다.' }
      ],
      menu: [
        { meta: '경차·소형 · 항구에 따라', desc: '차종과 도착 항구에 따라 운송 방식이 달라집니다. 컨테이너와 RORO 중 빠른 쪽으로 잡아 드려요.', list: ['말소·수출신고 포함', '선적 예약', 'B/L 발급'] },
        { meta: '서류 포함', desc: '말소는 차량을 넘기기 전에 해야 합니다. 서류가 나오면 사본을 바로 보내 드려요.', list: ['당일 접수 가능', '사본 카톡 전송'] },
        { meta: '컨테이너 · RORO', desc: '선적은 항구 일정에 맞춰야 합니다. 늦어지면 다른 선사로 바꿔 잡습니다.', list: ['선사 일정 비교', '선적 사진 전송'] }
      ]
    },

    flower: {
      promise: { line: '보내기 전에 사진으로 먼저 보여 드립니다', note: '꽃 상태가 마음에 안 드시면 그 자리에서 다시 짭니다.' },
      price_note: '계절 꽃 기준 금액입니다. 수입 꽃이나 특정 색만 쓰면 금액이 달라져 미리 안내드려요.',
      timeline_title: '주문하고 받기까지',
      timeline: [
        { d: '오전', t: '주문 · 상담', d2: '누구에게 보내는지 알려 주시면 톤을 맞춥니다.' },
        { d: '오후', t: '제작 · 사진 확인', d2: '완성 사진을 먼저 보내 드리고 확인받습니다.' },
        { d: '당일', t: '배송', d2: '받는 분께 도착 시간을 문자로 알려 드려요.' }
      ],
      faq: [
        { q: '당일 배송이 되나요?', a: '오전 11시 전에 주문하시면 당일 배송됩니다. 늦은 시간은 전화로 먼저 확인해 주세요.' },
        { q: '꽃이 마음에 안 들면요?', a: '보내기 전에 사진으로 확인받습니다. 그 자리에서 다시 짜 드리고, 배송 뒤에도 상태를 확인해 드려요.' },
        { q: '예산을 정해도 되나요?', a: '됩니다. 금액을 말씀해 주시면 그 안에서 제일 나은 조합으로 짭니다.' }
      ],
      menu: [
        { meta: '계절 꽃 기준 · 배송비 별도', desc: '받는 분의 취향을 몰라도 괜찮습니다. 어디에 두실지, 무슨 날인지 알려 주시면 그에 맞춰 짜요.', list: ['계절 꽃 5–7송이', '리본 문구 무료', '완성 사진 확인'] },
        { meta: '배송 포함 · 55,000원부터', desc: '개업이나 감사 인사에 씁니다. 오래 보시도록 물올림이 좋은 꽃으로 짭니다.', list: ['배송 포함', '카드 문구 작성'] },
        { meta: '당일 배달 · 80,000원부터', desc: '매장 앞에 세워 두는 화환입니다. 보내는 분 이름을 크게 넣어 드려요.', list: ['3시간 내 배달', '회수 여부 선택'] }
      ]
    },

    stay: {
      promise: { line: '한 팀만 머무는 독채입니다', note: '다른 손님과 마주치지 않습니다. 청소와 정리는 주인이 직접 합니다.' },
      price_note: '2인 기준 금액입니다. 1인당 20,000원이 추가되며, 최대 4인까지 머무실 수 있어요.',
      timeline_title: '머무시는 동안',
      timeline: [
        { d: '입실 전', t: '안내 문자', d2: '찾아오는 길과 도어락 번호를 보내 드립니다.' },
        { d: '15:00', t: '입실', d2: '청소를 마치고 사진으로 확인한 뒤 열어 드려요.' },
        { d: '11:00', t: '퇴실', d2: '그릇만 개수대로 두시면 됩니다.' }
      ],
      faq: [
        { q: '바비큐가 되나요?', a: '됩니다. 그릴과 숯은 준비되어 있고, 사용 후 정리만 해 주시면 됩니다.' },
        { q: '반려동물과 갈 수 있나요?', a: '소형견만 가능합니다. 미리 말씀해 주시면 침구를 따로 준비해 둘게요.' },
        { q: '늦게 도착해도 되나요?', a: '됩니다. 도착 시간을 알려 주시면 불을 켜 두고 안내 문자를 보내 드려요.' }
      ],
      menu: [
        { meta: '2인 · 바비큐 그릴 포함', desc: '창을 열면 마당이 바로 이어집니다. 밤에는 조명을 낮게 두어 별이 보여요.', list: ['독채 · 최대 4인', '바비큐 그릴 · 숯 제공', '주차 2대'] },
        { meta: '2인 · 금–일', desc: '주말은 예약이 먼저 차는 편입니다. 한 달 전에 문의 주시면 원하는 날을 잡기 쉬워요.', list: ['조식 재료 제공', '체크인 15시'] },
        { meta: '1인당 · 최대 2인 추가', desc: '이불과 수건은 인원에 맞춰 준비합니다. 아이가 있으면 미리 알려 주세요.', list: ['침구 추가', '아기 욕조 요청 가능'] }
      ]
    },

    academy: {
      promise: { line: '한 명씩 손 봐 드리는 인원만 받습니다', note: '여섯 명 정원. 설명보다 직접 찍어 보는 시간을 더 잡습니다.' },
      price_note: '재료비와 촬영 장비 대여가 포함된 금액입니다. 노트북은 가져오셔야 합니다.',
      options_title: '어떤 과정이 맞을까요',
      options_note: '처음이면 기초반, 이미 찍고 계시면 코칭이 빠릅니다.',
      options: [
        { name: '3주 기초반', desc: '기획 · 촬영 · 편집', price: '390,000원', pick: true, list: [{ t: '6회 · 주 2회' }, { t: '6명 정원' }, { t: '과제 피드백' }, { t: '1:1 코칭', on: false }] },
        { name: '1:1 코칭', desc: '내 계정만 봅니다', price: '120,000원', list: [{ t: '90분' }, { t: '계정 진단' }, { t: '대본 3편 첨삭' }, { t: '3주 기초반', on: false }] },
        { name: '기업 출강', desc: '팀 교육', price: '별도 협의', list: [{ t: '인원 · 시간 협의' }, { t: '현장 촬영 실습' }, { t: '결과물 정리' }, { t: '과제 피드백', on: false }] }
      ],
      timeline_title: '3주 기초반은 이렇게',
      timeline: [
        { d: '1주', t: '무엇을 말할지', d2: '한 편에 한 메시지만 남기는 연습을 합니다.' },
        { d: '2주', t: '찍고 고치기', d2: '직접 찍어 오시면 그 자리에서 다시 찍어 봅니다.' },
        { d: '3주', t: '올리고 반응 보기', d2: '올린 뒤 숫자를 어떻게 읽는지 같이 봅니다.' }
      ],
      faq: [
        { q: '편집을 몰라도 되나요?', a: '됩니다. 컷 편집과 자막만 배워도 한 편은 충분히 나옵니다. 필요한 앱은 첫 시간에 설치합니다.' },
        { q: '장비가 없는데요?', a: '휴대폰이면 됩니다. 조명과 마이크는 수업 때 쓰고, 집에서 찍을 방법도 알려 드려요.' },
        { q: '수업을 못 가면요?', a: '다음 기수 같은 회차로 옮겨 드립니다. 미리 알려 주시면 자리를 잡아 둬요.' }
      ],
      menu: [
        { meta: '6회 · 주 2회 · 6명 정원', desc: '한 편을 끝까지 만드는 과정입니다. 기획부터 편집, 올린 뒤 숫자 읽기까지 3주에 걸쳐 합니다.', list: ['6명 정원', '과제 피드백', '재료비 포함'] },
        { meta: '90분 · 계정 진단', desc: '이미 올리고 계신 분께 권합니다. 지금 계정에서 무엇을 바꾸면 되는지 한 장으로 정리해 드려요.', list: ['계정 진단', '대본 3편 첨삭'] }
      ]
    },

    tax: {
      promise: { line: '신고 달이 아니어도 전화할 수 있습니다', note: '매달 장부를 한 번 열어 보고, 빠진 증빙과 줄일 수 있는 세금을 먼저 알려 드립니다.' },
      price_note: '매출 1억 이하 개인사업자 기준입니다. 거래처가 많거나 직원이 있으면 금액이 달라져 미리 안내드려요.',
      options_title: '어디까지 맡기실지',
      options_note: '기장만 맡기실 수도 있고, 신고와 노무까지 한 창구에서 할 수도 있습니다.',
      options: [
        { name: '기장만', desc: '장부 정리', price: '110,000원/월', list: [{ t: '매달 장부 점검' }, { t: '증빙 확인' }, { t: '신고 대행', on: false }, { t: '노무 상담', on: false }] },
        { name: '기장 + 신고', desc: '개인사업자', price: '160,000원/월', pick: true, list: [{ t: '매달 장부 점검' }, { t: '증빙 확인' }, { t: '종합소득세 신고' }, { t: '노무 상담', on: false }] },
        { name: '기장 + 신고 + 노무', desc: '직원 있는 가게', price: '220,000원/월', list: [{ t: '매달 장부 점검' }, { t: '증빙 확인' }, { t: '종합소득세 신고' }, { t: '급여 · 계약 상담' }] }
      ],
      timeline_title: '매달 이렇게 진행돼요',
      timeline: [
        { d: '5일', t: '자료 요청', d2: '매출과 카드 내역을 카톡으로 보내 주세요.' },
        { d: '10일', t: '장부 점검', d2: '빠진 증빙과 경비 처리할 항목을 표시해 드립니다.' },
        { d: '25일', t: '납부 안내', d2: '다음 달에 낼 세금을 미리 알려 드려요.' }
      ],
      faq: [
        { q: '장부를 한 번도 안 했는데요.', a: '괜찮습니다. 홈택스에서 자료를 받아 처음부터 정리합니다. 3년까지 거슬러 경정청구가 가능한 경우도 있어요.' },
        { q: '직원을 새로 뽑으면요?', a: '계약서와 4대보험 신고를 같이 봅니다. 채용 전에 말씀해 주시면 서면을 먼저 검토해 드려요.' },
        { q: '세금이 줄어드는 게 있나요?', a: '놓친 경비를 찾는 게 먼저입니다. 그다음 감면 항목을 확인해요. 근거 없는 절세는 권하지 않습니다.' }
      ],
      menu: [
        { meta: '매출 1억 이하 기준', desc: '매달 한 번 장부를 열어 보고, 빠진 증빙을 먼저 알려 드립니다. 신고 때 몰아서 정리하지 않아요.', list: ['매달 장부 점검', '증빙 확인', '카톡으로 자료 전송'] },
        { meta: '장부 유무에 따라', desc: '5월 종합소득세는 미리 계산해서 알려 드립니다. 얼마를 내게 되는지 미리 아셔야 계획이 서요.', list: ['사전 세액 안내', '경정청구 검토'] },
        { meta: '계약서 검토 포함', desc: '직원 계약과 급여, 퇴직금 질문을 같은 창구에서 받습니다.', list: ['근로계약서 검토', '4대보험 신고'] }
      ]
    },

    derma: {
      promise: { line: '상담에 30분을 씁니다', note: '같은 고민도 피부 상태에 따라 순서가 다릅니다. 지금 해도 되는 시술과 나중에 하는 게 나은 시술을 나눠서 알려 드려요.' },
      price_note: '비급여 항목은 시술 전에 금액을 안내합니다. 횟수와 부위에 따라 달라질 수 있어요.',
      timeline_title: '상담부터 경과 확인까지',
      timeline: [
        { d: '상담 30분', t: '피부 측정', d2: '사진과 수치로 지금 상태를 확인합니다.' },
        { d: '같은 날', t: '시술 계획', d2: '순서와 간격, 비용을 한 장으로 정리해 드려요.' },
        { d: '다음 날', t: '경과 확인', d2: '상태를 문자로 확인하고 관리 방법을 알려 드립니다.' },
        { d: '1주 뒤', t: '재진', d2: '반응을 보고 다음 간격을 정합니다.' }
      ],
      faq: [
        { q: '다운타임이 얼마나 되나요?', a: '토닝은 당일 세안과 화장이 가능하고, 재생 관리는 하루 이틀 붉은기가 남을 수 있습니다. 시술 전에 서면으로 안내해 드려요.' },
        { q: '한 번에 좋아지나요?', a: '한 번으로 끝나는 시술은 드뭅니다. 보통 3–4주 간격으로 3–5회를 권하고, 그 뒤 유지 관리를 정해요.' },
        { q: '상담만 받아도 되나요?', a: '됩니다. 상담 뒤 결정하셔도 되고, 상담료는 시술을 받으시면 빼 드립니다.' }
      ],
      menu: [
        { meta: '30분 · 측정 포함', desc: '무엇을 먼저 해야 하는지 정하는 자리입니다. 지금 피부에 필요한 것과 급하지 않은 것을 나눠서 설명해 드려요.', list: ['피부 측정', '시술 순서 정리', '상담료 시술 시 차감'] },
        { meta: '부위 · 횟수에 따라', desc: '잡티와 붉은기를 고르게 다듬습니다. 다음 날 바로 세안하셔도 됩니다.', list: ['당일 화장 가능', '3–4주 간격'] },
        { meta: '시술 후 관리', desc: '시술 뒤 붉은기를 가라앉히는 관리입니다. 집에서 쓰실 제품도 함께 알려 드려요.', list: ['진정 관리', '홈케어 안내'] }
      ]
    },

    usedcar: {
      promise: { line: '사진 네 장을 먼저 보내 드립니다', note: '전면·측면·계기판·엔진룸을 같은 날 찍은 그대로. 손상 부위도 표시해서 보내요.' },
      price_note: '표시 금액은 말소·이전 비용을 뺀 차량 가격입니다. 수출은 관세·운송비가 따로 붙습니다.',
      timeline_title: '보고 사기까지',
      timeline: [
        { d: '1일', t: '4컷 · 영상 전송', d2: '카톡으로 실물 사진과 시동 영상을 보내 드립니다.' },
        { d: '2일', t: '실물 확인', d2: '보시고 싶은 곳을 직접 확인하실 수 있어요.' },
        { d: '3일', t: '서류 · 말소', d2: '이전 또는 말소를 한 창구에서 처리합니다.' },
        { d: '4일', t: '인도', d2: '남은 서류와 열쇠를 정리해 드립니다.' }
      ],
      faq: [
        { q: '사고 차인지 어떻게 알 수 있나요?', a: '보험 이력과 정비 이력을 함께 보내 드립니다. 사진에 없는 손상이 있으면 돌려드립니다.' },
        { q: '시승이 가능한가요?', a: '가능합니다. 다만 보험 처리를 위해 미리 시간을 정해 주세요.' },
        { q: '수출도 되나요?', a: '됩니다. 말소·수출신고·선적까지 한 창구에서 처리하고, 단계마다 사진으로 알려 드려요.' }
      ],
      menu: [
        { meta: '8.2만km · 무사고', desc: '정비 이력 12건을 그대로 보여 드립니다. 타이어는 네 짝 모두 교체 후 5,000km 달렸어요.', list: ['정비 이력 12건 공개', '타이어 4짝 교체', '말소·이전 대행'] },
        { meta: '11.4만km · 정비 이력 12건', desc: '주행거리가 길지만 엔진오일은 5,000km마다 갈았습니다. 하부 녹은 없습니다.', list: ['엔진오일 5,000km 주기', '하부 사진 제공'] },
        { meta: '차종 · 항구에 따라', desc: '수출 문의는 도착 항구를 알려 주시면 운송 방식과 비용을 계산해 드려요.', list: ['말소·수출신고', '선적 예약'] }
      ]
    }
  };

  function merge(dst, src) {
    if (!src) return dst;
    Object.keys(src).forEach(function (k) {
      var v = src[k];
      if (v == null) return;
      if (k === 'menu' && Array.isArray(v)) {
        if (!Array.isArray(dst.menu)) dst.menu = [];
        v.forEach(function (patch, i) {
          if (!dst.menu[i]) { dst.menu[i] = patch; return; }
          if (typeof patch !== 'object') return;
          Object.keys(patch).forEach(function (f) { dst.menu[i][f] = patch[f]; });
        });
        return;
      }
      dst[k] = v;
    });
    return dst;
  }

  Object.keys(EX).forEach(function (k) {
    var s = S[k];
    if (!s || !s.page) return;
    merge(s.page, EX[k]);
  });
})();

/* ══════════════════════════════════════════════════════════════
   VER 21 · 탭 선택 카드 + 일정 담당 (2026-12-04)
   ─ 반듯 이사 톤: 탭을 누르면 사진·조건표가 바뀌는 선택 카드
   ─ 일정표에 담당(누가 하는지)과 사진을 붙입니다.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VER = 21;
  if ((window.__lpxTabs || 0) >= VER) return;
  window.__lpxTabs = VER;
  var S = window.LP_SAMPLES;
  if (!S) return;

  function set(k, obj) {
    var s = S[k];
    if (!s || !s.page) return;
    Object.keys(obj).forEach(function (f) { s.page[f] = obj[f]; });
  }

  /* ── 인테리어: 평형 탭 ───────────────────────────────── */
  set('interior', {
    tabs_title: '우리 집은 어느 쪽인가요',
    tabs_note: '평수와 짐의 양에 따라 걸리는 날이 다릅니다. 같은 평수라도 골조 방식에 따라 하루쯤 더 걸릴 수 있어요.',
    tabs_cta: '이 조건으로 견적 문의',
    tabs: [
      {
        name: '원룸 · 10평 이하',
        sub: '1일 · 기본 시공',
        image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rows: [
          { k: '대상', v: '원룸 · 오피스텔' },
          { k: '소요', v: '1일 (도배+장판)' },
          { k: '인원', v: '2명' },
          { k: '추가 비용', v: '바탕 보수 시 별도' },
          { k: '가격', v: '350만원부터' }
        ]
      },
      {
        name: '20–24평',
        sub: '2–3일 · 가장 많이 하는', 
        image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rows: [
          { k: '대상', v: '아파트 20–24평' },
          { k: '소요', v: '2–3일' },
          { k: '인원', v: '3명 · 직영팀' },
          { k: '추가 비용', v: '몰딩·문턱 정리 포함' },
          { k: '가격', v: '750만원부터' }
        ],
        note: '짐을 다 빼지 않아도 됩니다. 큰 가구만 한쪽으로 모아 두시면 덮개를 씌워 작업합니다.'
      },
      {
        name: '30평대',
        sub: '3–4일 · 강마루 포함',
        image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rows: [
          { k: '대상', v: '아파트 30–34평' },
          { k: '소요', v: '3–4일' },
          { k: '인원', v: '4명 · 직영팀' },
          { k: '추가 비용', v: '주방 교체 별도 견적' },
          { k: '가격', v: '1,150만원부터' }
        ]
      },
      {
        name: '40평 이상',
        sub: '4일 이상 · 상담',
        image: 'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rows: [
          { k: '대상', v: '40평 이상 · 복층' },
          { k: '소요', v: '4일 이상' },
          { k: '인원', v: '팀 구성 협의' },
          { k: '추가 비용', v: '엘리베이터 사용 협의' },
          { k: '가격', v: '상담 후 안내' }
        ]
      }
    ]
  });

  /* ── 세탁: 탭 ─────────────────────────────────────────── */
  set('laundry', {
    tabs_title: '무엇을 맡기실 건가요',
    tabs_note: '품목에 따라 걸리는 날과 방식이 다릅니다. 같은 날 픽업이라도 처리 시간은 따로예요.',
    tabs_cta: '이 품목으로 픽업 신청',
    tabs: [
      {
        name: '이불 · 침구',
        sub: '2일 · 픽업 포함',
        image: 'assets/lp/laundry.jpg',
        rows: [
          { k: '대상', v: '퀸·킹 이불, 패드' },
          { k: '소요', v: '2일' },
          { k: '방식', v: '드라이 · 완전 건조' },
          { k: '추가 비용', v: '얼룩 제거 별도 상담' },
          { k: '가격', v: '12,000원부터' }
        ],
        note: '오리털은 전용 세제로 따로 돌리고, 완전히 건조한 뒤에 보내 드립니다.'
      },
      {
        name: '운동화 · 신발',
        sub: '3일 · 1켤레 9,000원',
        image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rows: [
          { k: '대상', v: '운동화 · 스니커즈' },
          { k: '소요', v: '3일' },
          { k: '방식', v: '안창 분리 세척' },
          { k: '추가 비용', v: '3켤레 이상 8,000원' },
          { k: '가격', v: '9,000원' }
        ]
      },
      {
        name: '커튼 · 러그',
        sub: '2일 · 다림질 포함',
        image: 'https://images.pexels.com/photos/4915532/pexels-photo-4915532.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rows: [
          { k: '대상', v: '커튼 · 러그' },
          { k: '소요', v: '2일' },
          { k: '방식', v: '주름 유지 다림질' },
          { k: '추가 비용', v: '암막 커튼 별도' },
          { k: '가격', v: '15,000원부터' }
        ]
      }
    ]
  });

  /* ── 일정표 담당·사진 ─────────────────────────────────── */
  var own = {
    interior: [['1일 차', '실장'], ['2일 차', '철거팀'], ['3–4일 차', '시공팀'], ['5일 차', '실장']],
    laundry: [['1일 차', '배송팀'], ['1–2일 차', '세탁팀'], ['2일 차', '배송팀']],
    exportcar: [['1일', '상담팀'], ['2–3일', '서류팀'], ['1주', '선적팀'], ['선적 후', '서류팀']],
    pilates: [['1일', '원장'], ['1주', '원장'], ['1개월', '원장']]
  };
  Object.keys(own).forEach(function (k) {
    var s = S[k];
    if (!s || !s.page || !Array.isArray(s.page.timeline)) return;
    var map = {};
    own[k].forEach(function (r) { map[r[0]] = r[1]; });
    s.page.timeline.forEach(function (t) { if (!t.w && map[t.d]) t.w = map[t.d]; });
  });

  if (S.interior && S.interior.page) {
    S.interior.page.timeline_caption = '실제 시공 현장';
    S.interior.page.timeline_image = 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=1200';
  }
  if (S.laundry && S.laundry.page) {
    S.laundry.page.timeline_caption = '실제 픽업 현장';
  }
})();

/* ══════════════════════════════════════════════════════════════
   VER 22 · 업종별 이모티콘 포인트 (2026-12-04)
   ─ 헤드라인은 건드리지 않고, 눈썹문구 · 강점 칩 · 일정표 · FAQ · 약속
     문장에만 그 업종에 맞는 이모지를 1~2개씩 포인트로 넣습니다.
   ─ 고급·장인 톤(인테리어·법률·세무·스튜디오·아뜰리에·누아르·꽃집·숙소)은
     눈썹문구와 강점 칩에만 절제해서 넣습니다.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VER = 22;
  if ((window.__lpxEmoji || 0) >= VER) return;
  window.__lpxEmoji = VER;
  var S = window.LP_SAMPLES;
  if (!S) return;

  var EMOJI = {
    /* 친근·생활 밀착형 — 눈썹·강점·일정·FAQ·약속에 고루 */
    laundry: {
      eyebrow: '🧺', features: ['🧺', '🫧', '🔍'],
      timeline: ['🚚', '🫧', '🚚'], faq: ['🧐', '🛏️', '⏰'], promise: '🚚'
    },
    nail: {
      eyebrow: '💅', features: ['💅', '✨', '🎨'],
      timeline: ['🪞', '🎨', '✨'], faq: ['💭', '📅', '⏳'], promise: '✨'
    },
    pilates: {
      eyebrow: '🧘‍♀️', features: ['🧘‍♀️', '🏡', '🌱'],
      timeline: ['🤸', '🌬️', '📋'], faq: ['🦴', '🅿️', '📅'], promise: '🧘‍♀️'
    },
    cafe: {
      eyebrow: '☕', features: ['📅', '🔥', '🏠'],
      timeline: ['🔥', '📦', '🚚'], faq: ['🤔', '⚙️', '🪑'], promise: '☕'
    },
    academy: {
      eyebrow: '🎬', features: ['📅', '✏️', '📱'],
      timeline: ['✏️', '🎬', '📈'], faq: ['🎬', '📷', '📅'], promise: '✏️'
    },
    derma: {
      eyebrow: '🫧', features: ['🕒', '✅', '🌿'],
      timeline: ['🔎', '📝', '🌤️', '📅'], faq: ['⏳', '1️⃣', '💬'], promise: '🫧'
    },
    usedcar: {
      eyebrow: '🚗', features: ['📸', '💰', '📄'],
      timeline: ['📸', '🔍', '📄', '🔑'], faq: ['🔍', '🚙', '🚢'], promise: '📸'
    },
    exportcar: {
      eyebrow: '🚢', features: ['📄', '🔔', '⚓'],
      timeline: ['🚗', '📄', '🚢', '📦'], faq: ['📄', '⏳', '💳'], promise: '🚢'
    },
    sage: {
      eyebrow: '🌿', features: ['🧘', '🪷', '🧺'],
      timeline: ['🕊️', '🧘', '📝'], promise: '🌿'
    },

    /* 고급·장인 에디토리얼 톤 — 눈썹과 강점 칩에만 절제해서 */
    interior: { eyebrow: '🏠', features: ['🧾', '👷', '📷'] },
    lawyer:   { eyebrow: '⚖️', features: ['🕐', '📝', '📣'] },
    tax:      { eyebrow: '🧾', features: ['📚', '📅', '👥'] },
    frame09:  { eyebrow: '📷', features: ['🌤️', '🎞️', '🖼️'] },
    clinic:   { eyebrow: '🩺', features: ['🕐', '📋', '🔄'] },
    atelier:  { eyebrow: '🪵', features: ['📐', '📷', '🛠️'] },
    noir:     { eyebrow: '🍷', features: ['🕯️', '🌾', '🥜'] },
    flower:   { eyebrow: '🌸', features: ['💰', '⏱️', '📷'], timeline: ['🌷', '📷', '🚚'] },
    stay:     { eyebrow: '🌾', features: ['🏡', '🗝️', '🌲'] }
  };

  function put(text, emo) {
    var t = String(text == null ? '' : text);
    if (!emo || !t) return t;
    return emo + ' ' + t;
  }
  function each(list, marks, key, field) {
    if (!Array.isArray(list) || !Array.isArray(marks)) return;
    list.forEach(function (item, i) {
      if (!item || !marks[i] || typeof item !== 'object') return;
      item[key] = put(item[key], marks[i]);
    });
  }

  Object.keys(EMOJI).forEach(function (k) {
    var s = S[k];
    if (!s || !s.page) return;
    var cfg = EMOJI[k];
    var p = s.page;
    p.eyebrow = put(p.eyebrow, cfg.eyebrow);
    each(p.features, cfg.features, 't');
    each(p.timeline, cfg.timeline, 't');
    each(p.faq, cfg.faq, 'q');
    if (cfg.promise && p.promise && p.promise.line) p.promise.line = put(p.promise.line, cfg.promise);
  });
})();

/* ══════════════════════════════════════════════════════════════
   VER 23 · 제작·대행형 시안 '아크 스튜디오' (2026-12-06)
   ─ 큰틀기획 구조를 제작대행 업종으로 번안:
     걱정 3가지 → 해법(탭) · 요청 → 반영 전/후 · 3단 옵션 · 일정표 · FAQ
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VER = 23;
  if ((window.__lpxAgency || 0) >= VER) return;
  window.__lpxAgency = VER;
  var S = window.LP_SAMPLES;
  if (!S || S.agency) return;

  S.agency = {
    key: 'agency',
    lpCat: 'agency',
    label: '아크 스튜디오',
    toneLabel: '아이보리 브론즈',
    industry: '영상·웹 제작대행',
    page: {
      version: 1,
      name: '아크 스튜디오',
      eyebrow: '서울 성수 · 영상·숏폼 제작 대행',
      tagline: '잘 만드는 것부터,\n제대로 넘겨드리는 것까지',
      theme: 'atelier',
      gallery: false,
      menu_title: '작업 범위',
      hero_image: '',
      example_photo: 'frame09',
      story: {
        title: '끝나고 나서가\n더 중요합니다',
        body: '영상 한 편이 잘 나오는 것과, 그 영상이 계속 일하는 것은 다른 문제입니다.\n\n아크는 납품할 때 기획안·대본·촬영표·편집 원본·랜딩 소스를 함께 넘깁니다. 업로드 계정도 처음부터 대표님 명의로 엽니다. 다음에 다른 사람에게 맡기더라도, 처음부터 다시 시작하지 않아도 되게요.'
      },
      features: [
        { t: '기획·제작·인계 한 팀', d: '기획자와 편집자가 같은 문서로 움직입니다. 중간에 말이 바뀌지 않아요.' },
        { t: '납품 뒤 3개월 보정', d: '첫 달 반응을 보고 첫 3초와 자막을 한 번 더 다듬습니다.' },
        { t: '대표님 명의 계정', d: '업로드 계정과 원본은 처음부터 대표님 소유로 엽니다.' }
      ],
      promise: {
        line: '납품 뒤 3개월, 컷·자막 보정 2회까지',
        note: '첫 달 반응을 보고 첫 3초와 자막만 다시 다듬습니다. 새로 찍지 않아도 되는 범위에서요.'
      },

      problems_title: '제작을 맡기기 전,\n대표님이 먼저 걱정하는 세 가지',
      problems_note: '상담에서 가장 자주 나오는 세 가지입니다. 탭을 눌러 아크가 어떻게 답하는지 보세요.',
      problems: [
        {
          tab: '문의가 안 온다면',
          q: '영상은 잘 나왔는데,\n문의가 안 온다면.',
          body: '조회수는 올라가는데 상담으로 이어지지 않습니다. 어디를 고쳐야 하는지도 모르겠습니다.',
          fix: '아크는 조회수가 아니라\n문의로 끝냅니다.',
          steps: [
            { t: '릴스 → 랜딩 한 흐름', d: '영상 마지막 3초에 랜딩을 걸고, 첫 화면에서 바로 문의를 받습니다.' },
            { t: '같은 말로 잇기', d: '영상 첫 문장과 랜딩 첫 문장을 같은 말로 맞춰, 넘어와도 말이 끊기지 않게 합니다.' }
          ],
          note: '조회수는 퍼포먼스, 문의는 설계입니다. 영상과 페이지를 한 팀이 만들면 중간에서 말이 새지 않습니다.',
          ask: '영상만 만들면 안 되나요?',
          answer: '됩니다. 다만 영상이 데려온 손님이 머물 페이지가 없으면 문의는 댓글에서 끝납니다. 랜딩은 선택이 아니라 영상의 마지막 장면입니다.'
        },
        {
          tab: '남는 게 없다면',
          q: '대행사가 끝나면,\n남는 게 없다면.',
          body: '계약이 끝나면 계정도 원본도 없어서, 다음에는 처음부터 다시 시작해야 합니다.',
          fix: '아크는 기획안·대본·소스를\n그대로 넘깁니다.',
          steps: [
            { t: '원본·계정은 대표님 명의', d: '업로드 계정과 편집 원본을 처음부터 대표님 이름으로 엽니다.' },
            { t: '기획안 인계', d: '후킹·구성·촬영표를 문서로 남겨, 다른 사람이 이어도 그대로 굴러가게 합니다.' }
          ],
          note: '납품 목록은 계약서에 먼저 적습니다. 끝나고 나서 “그건 원래 안 드리는 건데요”가 나오지 않게요.',
          ask: '다른 업체에 이어서 맡겨도 되나요?',
          answer: '됩니다. 계정과 소스가 대표님 명의라서, 이어 맡기는 데 필요한 자료가 이미 손에 있습니다.'
        },
        {
          tab: '뻔한 영상이라면',
          q: '우리 업종을 몰라서,\n뻔한 영상만 나온다면.',
          body: '우리 가게만의 이야기는 있는데, 어디서 꺼내야 할지 모릅니다.',
          fix: '아크는 11개 업종 330선에서\n우리 업종의 말투를 먼저 찾습니다.',
          steps: [
            { t: '업종 핀셋', d: '후킹 330선 중 우리 업종에서 먹힌 구조만 추립니다.' },
            { t: '현장 언어', d: '사장님이 손님에게 쓰는 말을 그대로 살립니다. 광고 문구로 바꾸지 않습니다.' }
          ],
          note: '330선은 업종별·상황별로 나눠 둔 구조 모음입니다. 그대로 베끼지 않고, 우리 업종에 맞게 다시 씁니다.',
          ask: '우리 업종 사례가 없으면요?',
          answer: '비슷한 구조를 찾아 바꿔 씁니다. 예를 들어 예약형 업종과 상담형 업종은 첫 3초에서 던지는 질문이 다릅니다.'
        }
      ],

      compare: {
        title: '요청 하나로,\n첫 3초가 달라집니다',
        note: '대표님이 “밋밋하다”고 한 자리만 바꾼 예시입니다. 영상과 랜딩의 첫 문장을 같은 말로 맞췄어요.',
        ask: '첫 3초가 너무 밋밋해요.\n스크롤을 멈출 만하게 바꿔 주세요.',
        reply: '첫 3초를 질문형 훅으로 바꾸고, 자막을 두 줄로 나눴습니다.\n랜딩 첫 문장도 같은 말로 맞췄어요. 반영 전후를 확인해 주세요.',
        before: {
          label: '반영 전',
          tag: '첫 3초 · 인사말',
          head: '안녕하세요,\n저희 가게입니다',
          sub: '자막 없음 · 인사말 12초',
          lines: [
            '첫 문장이 인사말이라 넘길 이유가 없습니다',
            '자막이 한 줄로 길게 붙어 있어 읽히지 않습니다',
            '랜딩 첫 화면은 “환영합니다”로 시작합니다'
          ]
        },
        after: {
          label: '반영 후',
          tag: '첫 3초 · 문제 제기',
          head: '이거,\n아직도 이렇게 하세요?',
          sub: '2줄 자막 · 3초 안에 끝남',
          lines: [
            '손님이 겪는 문제를 첫 문장에 올렸습니다',
            '자막을 두 줄로 끊어 3초 안에 읽힙니다',
            '랜딩도 “문의가 끊긴 이유는 마지막 3초”로 이어집니다'
          ]
        }
      },

      options_title: '어디까지 맡기실 건가요',
      options_note: '세 가지 중에서 고르시면 됩니다. 견적은 범위를 확인한 뒤 한 장으로 정리해 드려요.',
      options: [
        {
          name: '릴스만',
          desc: '영상이 필요한 달에만, 편수 단위로.',
          price: '상담 후 견적',
          list: [
            { t: '타겟 후킹 · 대본 · 촬영표', on: true },
            { t: '자막 · 컷 편집', on: true },
            { t: '원본 파일 전달', on: true },
            { t: '랜딩페이지 제작', on: false },
            { t: '채널 운영 대행', on: false }
          ]
        },
        {
          name: '릴스 + 랜딩',
          desc: '영상이 데려온 손님이 머물 페이지까지.',
          price: '상담 후 견적',
          pick: true,
          list: [
            { t: '릴스 패키지 전체 포함', on: true },
            { t: '랜딩 1장 (PC·모바일)', on: true },
            { t: '영상·랜딩 첫 문장 맞추기', on: true },
            { t: '문의 폼 · 채널 연결', on: true },
            { t: '첫 달 반응 보고 3초 보정 1회', on: true }
          ]
        },
        {
          name: '브랜드 상시 제작',
          desc: '여러 채널을 한 팀이 맡습니다.',
          price: '상담 후 견적',
          list: [
            { t: '월 단위 제작 · 운영', on: true },
            { t: '채널별 편집본 (릴스·쇼츠)', on: true },
            { t: '업종 330선 구조 적용', on: true },
            { t: '월 1회 성과 리포트', on: true },
            { t: '소스 · 계정 인계 문서', on: true }
          ]
        }
      ],

      timeline_title: '상담부터 인계까지',
      timeline_note: '첫 미팅에서 견적까지 보통 2주, 촬영 뒤 1주면 첫 편이 나옵니다.',
      timeline: [
        { d: '1일', t: '상담 · 방향', d2: '업종·목표·문의 경로를 듣고 예시를 함께 봅니다.', w: '기획' },
        { d: '3일', t: '기획안 · 견적', d2: '후킹·구성·촬영표와 범위별 견적을 한 장으로 정리합니다.', w: '기획' },
        { d: '1주', t: '촬영 · 편집', d2: '첫 3초 후보 세 개를 먼저 보여 드리고 하나를 고릅니다.', w: '제작' },
        { d: '2주', t: '인계', d2: '원본·계정·랜딩 소스와 사용법을 함께 넘깁니다.', w: '인계' }
      ],
      timeline_caption: '진행 예시',

      faq_title: '맡기기 전에 궁금한 것들',
      faq: [
        { q: '최소 계약 기간이 있나요?', a: '없습니다. 편수 단위로 시작하시고, 맞으면 월 단위로 늘리시면 됩니다.' },
        { q: '원본과 계정은 누구 것인가요?', a: '대표님 것입니다. 업로드 계정과 편집 원본을 처음부터 대표님 명의로 열고, 납품 목록에 적어 드립니다.' },
        { q: '편집만 맡길 수도 있나요?', a: '됩니다. 다만 첫 3초를 고치려면 촬영 전에 정하는 게 좋아서, 기획 상담은 짧게라도 같이 합니다.' },
        { q: '광고비도 포함인가요?', a: '아닙니다. 제작비와 광고 집행비는 따로입니다. 광고는 대표님 계정에서 직접 집행하시고, 저희는 소재만 만듭니다.' }
      ],

      menu: [
        { name: '브랜드 필름 1편', price: '400만원부터', meta: '기획·촬영·편집 · 30~60초',
          desc: '브랜드의 첫 장면을 만드는 영상입니다. 기획안과 촬영표를 먼저 확인하신 뒤 촬영에 들어갑니다.',
          list: ['기획안·촬영표 먼저', '촬영 1일', '보정 2회 포함'] },
        { name: '릴스 4편 (월)', price: '280만원부터', meta: '대본·촬영표·편집 · 원본 포함',
          desc: '매달 올리는 릴스 네 편. 첫 3초 후보를 세 개씩 먼저 보여 드리고, 고르신 걸로 편집합니다.',
          list: ['첫 3초 후보 3개', '자막·컷 편집', '원본 파일 전달'] },
        { name: '랜딩페이지 1장', price: '180만원부터', meta: '반응형 · 문의 연결 · 소스 인계',
          desc: '영상과 같은 말로 잇는 페이지입니다. 문의 폼과 채널을 연결하고 소스까지 넘깁니다.',
          list: ['PC·모바일 반응형', '문의 폼·채널 연결', '소스·계정 인계'] }
      ],
      price_note: '표시 금액은 시작가입니다. 촬영 일수·출연·로케이션에 따라 달라지며, 최종 견적은 상담 뒤 한 장으로 정리해 드립니다. 광고비·외부 서비스 비용은 별도입니다.',

      cta: { label: '제작 상담하기', href: '', kind: 'talk' },
      place: {
        address: '서울 성동구 성수이로 000, 3층 (성수동)',
        hours: '평일 10:00 – 19:00 · 주말 예약 상담',
        note: '방문 상담은 예약제로 운영합니다.'
      },
      contact: { phone: '', detail: '카카오톡 채널 @아크스튜디오 · hello@arc-studio.example' }
    }
  };
})();

/* ══════════════════════════════════════════════════════════════
   VER 23 · 고관여 3종 영업형(sales) 적용 (2026-12-06)
   ─ 인테리어·법률·중고차 세 시안만 sales.html 톤(웜 아이보리 명조 +
     딥 블랙 납품·보증 카드 + 걱정 3가지 탭 + 전후 비교)으로 바꿉니다.
   ─ 나머지 시안은 건드리지 않습니다. page_data 의 sales:true 플래그가
     있을 때만 렌더러가 톤과 구성을 바꿉니다.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VER = 23;
  if ((window.__lpxSales || 0) >= VER) return;
  window.__lpxSales = VER;
  var S = window.LP_SAMPLES;
  if (!S) return;

  function mark(key, tone) {
    if (!S[key] || !S[key].page) return null;
    S[key].page.sales = true;
    S[key].toneLabel = tone;
    return S[key].page;
  }

  /* ── 1. 선과 면 인테리어 · 시공 ─────────────────────────── */
  var interior = mark('interior', '웜 아이보리 · 영업형');
  if (interior) {
    interior.deliver = {
      kicker: 'Contract',
      badge: '보증 범위',
      title: '견적서에 적은 것,\n마지막 날에도 그대로.',
      items: [
        { b: '추가금', d: '실측 뒤 항목별로 적고, 확인 없이는 손대지 않습니다' },
        { b: '자재', d: '브랜드·등급을 자재표에 적고, 반입 사진을 보냅니다' },
        { b: '시공 팀', d: '중간에 다른 업체로 넘기지 않는 직영 팀입니다' },
        { b: '하자 보증', d: '시공 하자에 한해 1년, 범위는 계약서에 적습니다' }
      ]
    };

    interior.problems_title = '공사를 맡기기 전,\n집주인이 먼저 걱정하는 세 가지';
    interior.problems_note = '상담 자리에서 가장 자주 나오는 이야기입니다.\n탭을 눌러 선과 면이 어떻게 답하는지 보세요.';
    interior.problems = [
      {
        tab: '공사 중 추가금',
        q: '견적은 이랬는데,\n공사 중에 금액이 오른다면.',
        body: '철거하고 나서 “이건 원래 견적에 없던 거예요”가 나옵니다.\n그때는 이미 손댈 수 없는 자리입니다.',
        fix: '선과 면은 실측 뒤\n한 장에 먼저 다 적습니다.',
        steps: [
          { t: '실측 후 항목별 견적', d: '자재·인건비·철거비·폐기물까지 같은 장에 적어 드립니다.' },
          { t: '추가 전 사진·금액 확인', d: '공사 중 추가가 생기면 사진과 금액을 먼저 보내고, 확인 없이는 손대지 않습니다.' }
        ],
        note: '견적서와 청구서 금액이 같은 게 기본이라고 생각합니다.',
        ask: '철거비는 따로 내나요?',
        answer: '견적서에 항목으로 들어갑니다.\n폐기물 처리까지 같은 줄에 적어 드려요.'
      },
      {
        tab: '하자 A/S 연락',
        q: '시공이 끝나고 나서,\n연락이 안 된다면.',
        body: '도배가 들뜨거나 장판이 붙어 올라와도,\n전화를 받지 않으면 방법이 없습니다.',
        fix: '끝난 뒤에도\n같은 번호로 받습니다.',
        steps: [
          { t: '직영 시공 팀', d: '중간에 다른 업체로 넘기지 않습니다.' },
          { t: '하자 보증 1년', d: '시공 하자에 한해 1년 안에 다시 봐 드립니다.' }
        ],
        note: '보증 기간과 범위는 계약서에 적어 드립니다.',
        ask: '보증 기간은 얼마인가요?',
        answer: '시공 하자에 한해 1년입니다.\n자재 자체 불량은 제조사 기준을 따르고, 그 기준도 견적서에 함께 적어요.'
      },
      {
        tab: '자재 바꿔치기',
        q: '같은 이름의 자재인데,\n다른 게 시공된다면.',
        body: '실크라고 했는데 얇은 합지가 오거나,\n같은 등급인데 다른 브랜드가 오는 일이 있습니다.',
        fix: '자재표와 실물을\n먼저 보여 드립니다.',
        steps: [
          { t: '자재표에 브랜드·등급', d: '견적서에 자재 이름과 등급을 적고, 반입할 때 실물을 보여 드립니다.' },
          { t: '반입 사진 공유', d: '자재가 들어오는 날 사진으로 남겨 보내 드립니다.' }
        ],
        note: '같은 등급 안에서 브랜드를 고르시면 금액 차이까지 함께 알려 드립니다.',
        ask: '자재는 제가 고를 수 있나요?',
        answer: '됩니다. 같은 등급 안에서 브랜드를 고르시면\n금액 차이까지 함께 알려 드려요.'
      }
    ];

    interior.compare = {
      title: '실측 한 번으로,\n청구서가 달라집니다',
      note: '상담에서 자주 나오는 요청 하나를 예로 정리했습니다.\n실제 금액은 집 상태와 자재에 따라 달라집니다.',
      ask_label: '집주인',
      reply_label: '선과 면 인테리어',
      ask: '견적서에 없던 금액은\n마지막 날에도 안 붙었으면 좋겠어요.',
      reply: '실측 뒤 자재·인건비·철거비를 한 장에 적어 보냈습니다.\n공사 중 추가가 생기면 사진과 금액을 먼저 확인받겠습니다.',
      before: {
        label: '일반 견적',
        tag: '항목 몇 개 · 총액만',
        head: '도배 · 장판\n합계 213만원',
        sub: '철거비 · 폐기물 처리 별도',
        lines: [
          '철거비와 폐기물 처리가 빠져 있습니다',
          '자재 이름과 등급이 적혀 있지 않습니다',
          '추가금 기준이 구두로만 있습니다'
        ]
      },
      after: {
        label: '선과 면 견적',
        tag: '항목별 · 자재표 포함',
        head: '도배 · 장판 · 철거\n합계 236만원',
        sub: '철거 · 폐기물 · 자재표 포함',
        lines: [
          '철거와 폐기물까지 같은 장에 적었습니다',
          '자재 브랜드와 등급을 적었습니다',
          '추가금은 사진·금액 확인 뒤에만 생깁니다'
        ]
      }
    };
  }

  /* ── 2. 윤슬 법률사무소 · 전문직 ────────────────────────── */
  var lawyer = mark('lawyer', '웜 아이보리 · 영업형');
  if (lawyer) {
    lawyer.deliver = {
      kicker: 'Engagement',
      badge: '수임 안내',
      title: '상담에서 정한 것,\n수임 뒤에도 그대로.',
      items: [
        { b: '담당 변호사', d: '상담한 변호사가 수임 뒤에도 그대로 맡습니다' },
        { b: '정리 노트', d: '사건을 시간 순서로 한 장에 정리해 드립니다' },
        { b: '주간 리포트', d: '한 일과 할 일을 주 1회 한 줄로 보냅니다' },
        { b: '비용', d: '수임료와 착수금을 수임 전에 서면으로 고지합니다' }
      ]
    };

    lawyer.problems_title = '상담을 받기 전,\n의뢰인이 먼저 걱정하는 세 가지';
    lawyer.problems_note = '상담 자리에서 가장 자주 나오는 이야기입니다.\n탭을 눌러 윤슬이 어떻게 답하는지 보세요.';
    lawyer.problems = [
      {
        tab: '수임 후 연락 두절',
        q: '수임하고 나면,\n연락이 안 된다면.',
        body: '선임계를 쓰고 나서 사건이 어디까지 갔는지 모른 채\n시간이 지나는 경우가 있습니다.',
        fix: '윤슬은 다음 기일을\n먼저 알려 드립니다.',
        steps: [
          { t: '담당 변호사 고정', d: '상담한 변호사가 수임 뒤에도 그대로 맡습니다.' },
          { t: '다음 기일·준비물 안내', d: '기일이 잡히면 날짜와 준비물을 먼저 알려 드립니다.' }
        ],
        note: '부득이하게 담당이 바뀌면 이유와 인수인계 내용을 서면으로 먼저 알려 드립니다.',
        ask: '수임하면 누가 맡나요?',
        answer: '상담한 변호사가 그대로 맡습니다.\n사무소 전체가 사건 기록을 같이 보관해요.'
      },
      {
        tab: '무리한 소송 권유',
        q: '될 것 같지 않은데,\n소송부터 하자고 한다면.',
        body: '이기는 것보다 빨리 끝내는 게 나은 사건도 있습니다.\n그런데 상담에서 그 말을 듣기 어렵습니다.',
        fix: '윤슬은 소송 말고\n다른 길을 먼저 봅니다.',
        steps: [
          { t: '세 가지 선택지 비교', d: '협의·조정·소송을 비용과 기간으로 나눠 적어 드립니다.' },
          { t: '안 하는 게 나은 경우도', d: '어렵다고 판단되면 그 이유와 대안을 먼저 말씀드립니다.' }
        ],
        note: '상담 뒤에 결정하셔도 됩니다. 정리 노트만 가져가셔도 괜찮습니다.',
        ask: '상담만 받고 끝내도 되나요?',
        answer: '됩니다. 상담 비용은 정해져 있고,\n수임 여부는 그 뒤에 정하시면 됩니다.'
      },
      {
        tab: '진행 상황 미공유',
        q: '내 사건이 어디쯤인지,\n모르는 채로 지난다면.',
        body: '전화를 걸어야만 알 수 있고, 걸면 바쁘다고만 합니다.\n그러다 기일이 다가옵니다.',
        fix: '윤슬은 주 1회\n한 줄로 알려 드립니다.',
        steps: [
          { t: '주간 진행 리포트', d: '이번 주에 한 일과 다음 주에 할 일을 한 줄씩 적어 보냅니다.' },
          { t: '서면으로 남기기', d: '구두로만 말하지 않고 문자나 메일로 남깁니다.' }
        ],
        note: '급한 일은 전화로 바로 연락하고, 통화가 어려우면 문자로 남깁니다.',
        ask: '연락은 어떤 방식으로 오나요?',
        answer: '문자나 메일로 보내 드립니다.\n기일이 바뀌면 그날 안에 따로 연락드려요.'
      }
    ];

    lawyer.compare = {
      title: '상담 한 번으로,\n다음 절차가 보입니다',
      note: '첫 상담에서 사건을 정리한 예시입니다.\n실제 내용은 사건과 진행 상황에 따라 다릅니다.',
      ask_label: '의뢰인',
      reply_label: '윤슬 법률사무소',
      ask: '지금 어디서부터\n손대야 할지 모르겠어요.',
      reply: '사건을 시간 순서로 정리해 한 장으로 보냈습니다.\n다음 기일과 준비물도 함께 적었습니다.',
      before: {
        label: '막연한 상담',
        tag: '구두 설명 · 정리 없음',
        head: '“일단 서류를\n모아 오세요”',
        sub: '무엇을, 언제까지인지 없음',
        lines: [
          '어떤 서류인지 말로만 들었습니다',
          '다음 절차가 보이지 않습니다',
          '상담 내용이 남지 않습니다'
        ]
      },
      after: {
        label: '윤슬 상담',
        tag: '사건 정리 노트 · 단계별',
        head: '“1) 내용증명\n2) 조정 신청 3) 소송”',
        sub: '단계 · 기한 · 준비물 한 장',
        lines: [
          '단계마다 할 일과 기한이 적혀 있습니다',
          '필요한 서류 목록을 받았습니다',
          '다음 상담 전에 할 일이 보입니다'
        ]
      }
    };
  }

  /* ── 3. 든든 중고차 · 자동차 ────────────────────────────── */
  var usedcar = mark('usedcar', '웜 아이보리 · 영업형');
  if (usedcar) {
    usedcar.deliver = {
      kicker: 'Warranty',
      badge: '출고 뒤 보증',
      title: '계약 전에 확인한 것,\n출고 뒤에도 그대로.',
      items: [
        { b: '성능점검', d: '점검 기록부 사본을 계약 전에 드립니다' },
        { b: '하부 실사', d: '리프트에 올려 하부를 찍어 보내 드립니다' },
        { b: '이력 고지', d: '사고·침수 이력을 매물 설명에 그대로 적습니다' },
        { b: '보증서', d: '엔진·미션 3개월 / 5,000km, 범위를 적어 드립니다' }
      ]
    };

    usedcar.problems_title = '차를 보러 가기 전,\n사는 사람이 먼저 걱정하는 세 가지';
    usedcar.problems_note = '상담 자리에서 가장 자주 나오는 이야기입니다.\n탭을 눌러 든든이 어떻게 답하는지 보세요.';
    usedcar.problems = [
      {
        tab: '허위·미끼 매물',
        q: '광고에 있던 차가,\n가 보면 없다면.',
        body: '싼 차로 전화를 받고, 가 보면 “그 차는 나갔고\n이 차는 어떠냐”고 하는 경우가 있습니다.',
        fix: '든든은 있는 차만\n올립니다.',
        steps: [
          { t: '재고 = 게시 매물', d: '올린 매물이 나가면 그날 내립니다.' },
          { t: '방문 전 실물 영상', d: '카톡으로 그 차의 실물 영상을 먼저 보내 드립니다.' }
        ],
        note: '방문 전에 전화 한 번 주시면 그 차의 상태까지 확인해 드립니다.',
        ask: '보러 가면 차가 없을 수도 있나요?',
        answer: '올린 차는 있습니다.\n나간 차는 그날 내리니, 오시기 전에 한 번만 확인해 주세요.'
      },
      {
        tab: '침수·사고 은폐',
        q: '사고 난 차를\n무사고라고 한다면.',
        body: '성능점검 기록부를 안 보여 주거나,\n하부를 보여 주지 않는 경우가 있습니다.',
        fix: '든든은 기록과 하부를\n먼저 보여 드립니다.',
        steps: [
          { t: '성능점검 기록 공개', d: '점검 기록부 사본을 계약 전에 드립니다.' },
          { t: '하부 실사 사진', d: '리프트에 올려 하부를 찍어 보내 드립니다.' }
        ],
        note: '확인된 사고·침수 이력은 매물 설명에 그대로 적습니다.',
        ask: '침수 이력은 어떻게 확인하나요?',
        answer: '보험개발원 이력과 성능점검 기록을 함께 봅니다.\n확인된 이력은 숨기지 않고 설명에 적어요.'
      },
      {
        tab: '출고 후 보증 회피',
        q: '출고하고 나면,\n보증은 없다고 한다면.',
        body: '계약 전에 들었던 말이 출고 뒤에는 달라집니다.\n연락도 점점 어려워집니다.',
        fix: '든든은 보증서를\n계약서에 붙여 드립니다.',
        steps: [
          { t: '보증서 교부', d: '보증 기간과 범위를 적은 보증서를 계약할 때 드립니다.' },
          { t: '출고 후 점검 1회', d: '출고 2주 안에 무상 점검 한 번을 봐 드립니다.' }
        ],
        note: '소모품과 사고로 생긴 손상은 보증에서 빠지고, 그 기준도 보증서에 적어 드립니다.',
        ask: '보증 범위는 어디까지인가요?',
        answer: '엔진·미션 등 주요 구동계에 한해 3개월 / 5,000km입니다.\n기준은 보증서에 그대로 적어 드려요.'
      }
    ];

    usedcar.compare = {
      title: '계약 전에 본 사진이\n출고 뒤에도 그대로',
      note: '매물 소개에서 무엇을 먼저 보여 주는지 비교한 예시입니다.\n차량 상태는 매물마다 다릅니다.',
      ask_label: '구매자',
      reply_label: '든든 중고차',
      ask: '사진만 보고 가도\n될까요?',
      reply: '전면·측면·계기판·엔진룸과 하부 실사 사진을 보냈습니다.\n성능점검 기록부도 함께 확인하세요.',
      before: {
        label: '일반 매매',
        tag: '대표 사진 1~2장',
        head: '“깨끗한 차입니다”\n외관 사진 2장',
        sub: '계기판 · 하부 · 기록 없음',
        lines: [
          '계기판 주행거리를 볼 수 없습니다',
          '하부 상태를 확인할 수 없습니다',
          '성능점검 기록을 계약 전에 볼 수 없습니다'
        ]
      },
      after: {
        label: '든든 매물',
        tag: '실물 4컷 + 하부 실사',
        head: '전면 · 측면 · 계기판\n· 엔진룸 + 하부 6컷',
        sub: '8.2만km · 무사고 · 정비 12건',
        lines: [
          '계기판 사진으로 주행거리를 확인합니다',
          '하부 부식과 누유를 사진으로 봅니다',
          '성능점검 기록부를 계약 전에 받습니다'
        ]
      }
    };
  }
})();

/* ══════════════════════════════════════════════════════════════
   VER 24 · 업종별 사진 배치(레이아웃) 변형 연결 (2026-12-06)
   ─ 시안마다 테마(색·글꼴)는 그대로 두고, 사진을 놓는 방식만
     세 가지로 갈라 놓습니다. 겹쳐 정의된 시안도 있어서
     파일 맨 끝에서 한 번에 지정합니다(여기가 가장 마지막 판).
   ─ 영업형 3종(interior·lawyer·usedcar)과 아크 스튜디오(agency)는
     sales/기존 구성 그대로 둡니다 — 손대지 않습니다.
   ─ collage      : 레스토랑 누아 · 온기 로스터리 · 윤슬 스테이 · FRAME/09
     metrics_grid : 새하얀 세탁 · 바른결 한의원 · 온유 피부과 · 수출카 다이렉트
     zigzag       : 손끝 네일 · 숨 필라테스 · 아틀리에 블룸 · 아뜰리에 봄 ·
                    고요 요가 · 숏폼레시피 아카데미 · 한결 세무회계
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VER = 24;
  if ((window.__lpSamplesLayout || 0) >= VER) return;
  window.__lpSamplesLayout = VER;
  var S = window.LP_SAMPLES;
  if (!S) return;

  function page(k) { return (S[k] && S[k].page) ? S[k].page : null; }
  function set(k, layout, tone) {
    var p = page(k);
    if (!p) return null;
    p.layout = layout;
    if (tone && S[k]) S[k].toneLabel = tone;
    return p;
  }

  /* ── ① 비대칭 콜라주 — 다크 매거진 ─────────────────────── */
  var cafe = set('cafe', 'collage', '웜 에스프레소 · 콜라주');
  if (cafe) {
    cafe.photos = [
      'assets/lp/cafe-detail.jpg'
    ];
  }
  var noir = set('noir', 'collage', '누아르 샴페인 · 콜라주');
  if (noir) {
    noir.photos = [
      'https://images.pexels.com/photos/6154067/pexels-photo-6154067.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/35420084/pexels-photo-35420084.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ];
  }
  var stay = set('stay', 'collage', '내추럴 샌드 · 콜라주');
  if (stay) {
    stay.photos = [
      'assets/lp/interior.jpg',
      'assets/lp/stay.jpg'
    ];
  }
  var frame = set('frame09', 'collage', '매거진 블랙 · 콜라주');
  if (frame) {
    frame.photos = [
      'assets/lp/studio-detail.jpg',
      'assets/lp/frame09.jpg'
    ];
  }

  /* ── ② 큰 숫자 + 3열 그리드 — 신뢰·클린·의료·자동차 ────── */
  var laundry = set('laundry', 'metrics_grid', '클린 네이비 · 큰 숫자');
  if (laundry) {
    laundry.stats = [
      { v: '2일', k: '맡기고 받기까지' },
      { v: '0원', k: '픽업·배송비' },
      { v: '3가지', k: '품목별 세탁' }
    ];
  }
  var clinic = set('clinic', 'metrics_grid', '세이지 민트 · 큰 숫자');
  if (clinic) {
    clinic.stats = [
      { v: '20분', k: '첫 진료에 쓰는 시간' },
      { v: '1:1', k: '한 분씩 보는 진료' },
      { v: '8,000원~', k: '침 치료부터' }
    ];
  }
  var derma = set('derma', 'metrics_grid', '로지 뷰티 · 큰 숫자');
  if (derma) {
    derma.stats = [
      { v: '30분', k: '피부 상담 시간' },
      { v: '4단계', k: '상담 → 계획 → 시술 → 경과' },
      { v: '10,000원', k: '피부 상담부터' }
    ];
  }
  set('exportcar', 'metrics_grid', '테크 블루 · 큰 숫자');

  /* ── ③ 좌우 지그재그 스텝 — 뷰티·운동·공방·교육 ─────────── */
  set('nail', 'zigzag', '버건디 살롱 · 지그재그');
  set('pilates', 'zigzag', '크림 소나무 · 지그재그');
  set('flower', 'zigzag', '소프트 피치 · 지그재그');
  var atelier = set('atelier', 'zigzag', '아뜰리에 아이보리 · 지그재그');
  if (atelier) {
    /* 원목 공방 컷 3장 — 사진 배치 변형에서는 갤러리 패치가 빠지므로 여기서 넘깁니다. */
    atelier.photos = [
      'https://images.pexels.com/photos/12277128/pexels-photo-12277128.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/11011890/pexels-photo-11011890.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/29546532/pexels-photo-29546532.jpeg?auto=compress&cs=tinysrgb&w=1000'
    ];
  }
  var sage = set('sage', 'zigzag', '세이지 스파 · 지그재그');
  if (sage) {
    sage.photos = [
      'https://images.pexels.com/photos/38470685/pexels-photo-38470685.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/7011939/pexels-photo-7011939.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8437013/pexels-photo-8437013.jpeg?auto=compress&cs=tinysrgb&w=1000'
    ];
  }
  set('academy', 'zigzag', '바이올렛 에이전시 · 지그재그');
  set('tax', 'zigzag', '네이비 & 골드 · 지그재그');
})();

/* ─────────────────────────────────────────────────────────────
   스크롤텔링 2차 (2026-12-11) — 시안 page 에 업종 이름을 실어 둡니다
   ─────────────────────────────────────────────────────────────
   '고객 속마음' 밴드는 업종을 알아야 문장을 고릅니다.
   시안 카드에는 이미 industry 가 있는데 page 안에는 없어서,
   이름·소개줄만 보고 업종을 추정하다 엉뚱한 업종이 잡히곤 했습니다.
   여기서 한 번만 옮겨 두면 lp.html·스튜디오 미리보기·내려받은 HTML 이
   모두 같은 업종 카피를 씁니다. */
(function () {
  var S = window.LP_SAMPLES || {};
  Object.keys(S).forEach(function (k) {
    var s = S[k];
    if (s && s.page && s.industry && !s.page.industry) s.page.industry = s.industry;
  });
})();
