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
      tagline: '이불도 운동화도,\n문 앞에서 맡고 문 앞에서 받으세요',
      theme: 'clean',
      menu_title: '서비스 요금',
      hero_image: '',
      story: {
        title: '맡기고 싶은데 들고 나가기 번거로우셨죠',
        body: '이불 한 장 때문에 세탁소까지 갔다 오는 시간이 아까우셨을 거예요. 새하얀 세탁은 문 앞에서 맡고 문 앞에서 돌려드립니다.\n\n얼룩은 부위별로 먼저 처리하고, 소재에 맞는 온도로만 세탁합니다. 못 지우는 얼룩은 미리 말씀드리고 시작해요.'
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
    '.lp-calc{margin-top:20px;border:1px solid var(--line);border-radius:var(--radius);background:var(--card);overflow:hidden}',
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
    '.lp-est{margin-top:20px;border:1px solid var(--line);border-radius:var(--radius);background:var(--card);overflow:hidden}',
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
    '.lp-ask{margin-top:16px;border:1px solid var(--line);border-radius:var(--radius);background:var(--soft);padding:16px 17px}',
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
