(function () {
  var NAMES = ["일룡이", "이룡이", "삼룡이", "사룡이", "오룡이", "육룡이"], FIRST = ["삼룡이", "오룡이", "육룡이"], KEEP = ["오룡이", "육룡이"];
  var H = [35.7005, 139.69727], G = [35.70105, 139.70162], NRT = [35.7731, 140.3873], NIP = [35.728, 139.7708];
  var PL = {
    omo: ["오모이데요코초", "新宿西口 思い出横丁", [35.6931, 139.6996]], donki: ["돈키호테 가부키초점", "ドン・キホーテ 新宿歌舞伎町店", [35.6939, 139.7015]],
    tsu: ["쓰키지 장외시장", "築地場外市場", [35.6654, 139.7707]], sky1: ["시부야 스카이", "渋谷スクランブルスクエア", [35.6585, 139.7023]],
    ebi: ["에비스 요코초", "恵比寿横丁", [35.6478, 139.7118]], ueno: ["우에노 아메요코 시장", "アメ横商店街（上野）", [35.71, 139.7745]],
    tree: ["도쿄 스카이트리", "東京スカイツリー", [35.7101, 139.8107]], ginza: ["긴자", "銀座四丁目交差点", [35.6717, 139.7650]], aki: ["아키하바라", "秋葉原駅 電気街口", [35.6984, 139.7731]], alp: ["알펜 도쿄", "Alpen TOKYO 新宿本店（新宿3-23-7）", [35.6932, 139.7010]], kabu: ["신주쿠 가부키초", "新宿東宝ビル（歌舞伎町）", [35.6951, 139.7019]],
    gyoen: ["신주쿠 교엔", "新宿御苑 新宿門", [35.6886, 139.7079]], shin: ["신오쿠보역", "新大久保駅", [35.7013, 139.7001]], nrt: ["나리타공항", "成田空港", NRT], nip: ["닛포리역", "日暮里駅", NIP],
    h14: ["오쿠보 숙소", "", H], h13: ["13일 호텔", "", G]
  };
  /* 이동 m: [수단, 출발, 도착, 거리, 분, 요금 글, 합계 엔, 지도 방식] */
  var DAYS = [
    { d: 13, w: "수", t: "선발대 먼저 출발", l: [
      { i: "a1", w: "a", k: "fly", h: "15:50", t: "청주공항 출발", s: "에어로케이 RF324. 13시 50분까지 공항에 오세요." },
      { i: "a2", w: "a", k: "stop", h: "18:00", t: "나리타 도착, 입국 심사", s: "Visit Japan Web QR을 미리 켜 두세요. 공항에서 스카이라이너 표를 받고, 갤럭시는 교통카드도 삽니다.", at: "nrt" },
      { i: "a3", w: "a", k: "move", h: "19:23", m: ["스카이라이너와 야마노테선", "nrt", "shin", "", 75, "세 명 8,370엔", 8370, "r"], s: "공항 제2빌딩역에서 타고 닛포리역에서 야마노테선(신주쿠 방면)으로 갈아탑니다. 열차는 20분마다 있어 놓쳐도 됩니다. 캐리어가 버거우면 닛포리에서 호텔까지 택시로 30분, 약 5,000엔입니다." },
      { i: "a4", w: "a", k: "rest", h: "20:45", t: "호텔 체크인", s: "신오쿠보역에서 걸어서 2~3분입니다. 저녁 8~9시 도착으로 승인받았습니다. 여권과 예약에 쓴 카드를 보여 줍니다.", at: "h13" },
      { i: "a5", w: "a", k: "meal", h: "21:00", t: "저녁", meal: "d13", n: 3, s: "따뜻한 한 끼부터 먹습니다. 늦은 시간이라 마지막 주문 시각을 미리 확인하고 예약해 두세요." },
      { i: "a6", w: "a", k: "meal", h: "22:15", t: "2차로 오뎅과 맥주", meal: "n13", n: 3, s: "피곤하면 건너뛰어도 됩니다." }] },
    { d: 14, w: "목", t: "신주쿠 골목의 저녁", l: [
      { i: "b1", w: "a", k: "rest", h: "10:00", t: "체크아웃, 짐은 프런트에", s: "호텔이 저녁 8시까지 캐리어를 맡아 주기로 했습니다.", at: "h13" },
      { i: "b2", w: "a", k: "move", h: "10:15", m: ["택시 1대", "h13", "gyoen", "2.4km", 9, "약 1,300엔", 1300, "d"], s: "신주쿠 문 앞에서 내립니다." },
      { i: "b3", w: "a", k: "stop", h: "10:30", t: "신주쿠 교엔", s: "넓은 정원을 가볍게 걷는 공원입니다. 추우면 온실에서 쉽니다. 입장료는 한 명 500엔입니다.", y: "약 1시간 10분", at: "gyoen" },
      { i: "b4", w: "a", k: "move", h: "11:45", m: ["택시 1대", "gyoen", "shin", "2.1km", 9, "약 1,300엔", 1300, "d"], s: "점심 먹을 식당 근처로 돌아옵니다." },
      { i: "b5", w: "a", k: "meal", h: "12:00", t: "점심", meal: "l14", n: 3, s: "호텔 근처에서 먹습니다. 짐을 맡겨 두어 서두르지 않아도 됩니다." },
      { i: "b7", w: "a", k: "stop", h: "13:30", t: "자유 시간", s: "신오쿠보 거리를 구경하거나 카페에서 쉽니다. 후발대는 15시 50분쯤 숙소에 옵니다.", y: "약 2시간", at: "shin" },
      { i: "b8", w: "a", k: "move", h: "15:45", m: ["걷기", "h13", "h14", "600m", 8, "무료", 0, "w"], s: "호텔 프런트에서 짐을 찾아 평지로 걸어갑니다. 무거우면 택시로 5분입니다." },
      { i: "c1", w: "b", k: "fly", h: "09:45", t: "청주공항 출발", s: "에어로케이 RF322, 11:55 나리타 도착. 공항에는 두 시간 전까지 오세요." },
      { i: "c2", w: "b", k: "stop", h: "11:55", t: "나리타 도착, 입국하고 점심", s: "Visit Japan Web QR을 미리 켜 두세요. 점심은 공항에서 가볍게 먹고 스카이라이너 표를 받습니다.", at: "nrt" },
      { i: "c3", w: "b", k: "move", h: "14:42", m: ["스카이라이너", "nrt", "nip", "", 36, "세 명 7,740엔", 7740, "r"], s: "공항 제2빌딩역에서 닛포리역까지 앉아서 갑니다. 20분마다 있습니다. 제3터미널에서 역까지는 무료 버스나 걸어서 15분을 잡으세요." },
      { i: "c4", w: "b", k: "move", h: "15:25", m: ["택시 1대", "nip", "h14", "10.3km", 31, "약 5,200엔", 5200, "d"], s: "역 앞 택시 승강장에서 탑니다. 야마노테선으로 신오쿠보역까지 가면 싸지만 짐을 들고 6분쯤 걷습니다." },
      { i: "e1", k: "rest", h: "16:00", t: "숙소에서 모두 만나 휴식", s: "직원이 없는 숙소라 비밀번호로 문을 엽니다. 번호는 13일에 부킹닷컴 메시지로 오룡이에게 옵니다.", at: "h14" },
      { i: "e2", k: "move", h: "17:45", m: ["걷기", "h14", "omo", "900m", 13, "무료", 0, "w"], s: "추우면 택시를 탑니다. 11분, 한 대 약 1,100엔입니다." },
      { i: "e3", k: "meal", h: "18:00", t: "오모이데요코초에서 저녁", meal: "d14", n: 6, s: "신주쿠역 옆 옛 골목입니다. 골목 안 가게는 좁아 여섯 명이 한자리에 앉기 어려우니, 구경하고 근처 가게에서 먹는 편이 편합니다.", y: "약 2시간", at: "omo", p: "s16" },
      { i: "e4", k: "move", h: "20:00", m: ["걷기", "omo", "donki", "350m", 5, "무료", 0, "w"], s: "" },
      { i: "e5", k: "stop", h: "20:05", t: "돈키호테", s: "과자, 약, 기념품을 삽니다. 피곤하면 먼저 들어가도 됩니다.", y: "약 1시간", at: "donki", p: "p2" },
      { i: "e6", k: "move", h: "21:00", m: ["택시 2대", "donki", "h14", "1.7km", 12, "한 대 약 1,100엔, 두 대 2,200엔", 2200, "d"], s: "걸으면 15분입니다. 22시부터는 요금이 20% 오릅니다." }] },
    { d: 15, w: "금", t: "쓰키지 시장과 시부야 노을", l: [
      { i: "f1", k: "move", h: "09:25", m: ["택시 2대", "h14", "tsu", "9.7km", 35, "한 대 약 4,800엔, 두 대 9,600엔", 9600, "d"], s: "" },
      { i: "f2", k: "stop", h: "10:00", t: "쓰키지 장외시장", s: "계란말이와 해산물 꼬치를 맛보며 걷습니다.", y: "약 1시간 30분", at: "tsu", p: "f2" },
      { i: "f3", k: "meal", h: "12:00", t: "점심은 스시", meal: "l15", n: 6, s: "여섯 명이라 미리 예약해야 합니다.", y: "약 1시간 30분", at: "tsu", p: "f1" },
      { i: "f4", k: "move", h: "13:30", m: ["걷기", "tsu", "ginza", "750m", 11, "무료", 0, "w"], s: "추우면 택시로 5분쯤입니다." },
      { i: "f5", k: "stop", h: "13:45", t: "긴자 산책과 카페", s: "백화점과 큰 가게가 늘어선 거리입니다. 조금 걷다가 카페에 앉아 쉽니다. 숙소까지 돌아가지 않고 여기서 쉬어 갑니다.", y: "약 1시간 40분", at: "ginza" },
      { i: "f6", k: "move", h: "15:25", m: ["택시 2대", "ginza", "sky1", "6.3km", 23, "한 대 약 3,200엔, 두 대 6,400엔", 6400, "d"], s: "시부야 쪽은 길이 막힙니다. 늦지 않게 나섭니다." },
      { i: "f7", k: "stop", h: "16:00", t: "시부야 스카이", s: "옥상 전망대에서 노을과 야경을 봅니다. 해는 16시 50분쯤 집니다. 미리 산 표의 QR을 켜 두세요. 큰 가방과 셀카봉은 옥상에 못 들고 갑니다.", y: "약 1시간 30분", at: "sky1", p: "s1" },
      { i: "f8", k: "stop", h: "17:30", t: "스크램블 교차로", s: "전망대 바로 아래입니다. 건너 보고 사진을 찍습니다.", y: "약 30분", at: "sky1", p: "s2" },
      { i: "f9", k: "move", h: "18:00", m: ["택시 2대", "sky1", "ebi", "2.4km", 15, "한 대 약 1,400엔, 두 대 2,800엔", 2800, "d"], s: "" },
      { i: "f10", k: "meal", h: "18:30", t: "에비스에서 저녁", meal: "d15", n: 6, s: "에비스 요코초는 예약 없이 앉는 골목입니다. 금요일 저녁이라 여섯 자리가 없을 수 있으니 근처 가게를 하나 예약해 두세요.", y: "약 2시간", at: "ebi", p: "f12" },
      { i: "f11", k: "move", h: "20:30", m: ["택시 2대", "ebi", "h14", "7.1km", 28, "한 대 약 3,600엔, 두 대 7,200엔", 7200, "d"], s: "" }] },
    { d: 16, w: "토", t: "우에노 시장과 알펜 쇼핑", l: [
      { i: "g1", k: "move", h: "09:50", m: ["택시 2대", "h14", "ueno", "약 10km", 38, "한 대 약 5,000엔, 두 대 10,000엔", 10000, "d"], s: "" },
      { i: "g2", k: "stop", h: "10:30", t: "우에노 공원과 아메요코 시장", s: "공원을 잠깐 걷고 시장 골목을 구경합니다.", y: "약 2시간", at: "ueno", p: "s8" },
      { i: "g3", k: "meal", h: "12:30", t: "점심은 라멘", meal: "l16", n: 6, s: "라멘집은 자리가 좁아 나눠 앉을 수 있습니다.", y: "약 1시간", at: "ueno", p: "f6" },
      { i: "g4", k: "move", h: "13:35", m: ["택시 2대", "ueno", "aki", "1.8km", 10, "한 대 약 1,000엔, 두 대 2,000엔", 2000, "d"], s: "" },
      { i: "g5", k: "stop", h: "13:50", t: "아키하바라", s: "전자제품, 카메라, 게임, 피규어 가게가 모인 거리입니다. 대부분 실내라 춥지 않습니다.", y: "약 1시간 20분", at: "aki" },
      { i: "g6", k: "move", h: "15:15", m: ["택시 2대", "aki", "alp", "7.5km", 27, "한 대 약 3,800엔, 두 대 7,600엔", 7600, "d"], s: "" },
      { i: "g7", k: "stop", h: "15:45", t: "알펜 도쿄에서 캠핑, 골프 쇼핑", s: "3~5층이 캠핑과 등산, 6~7층이 골프입니다. 토요일은 밤 10시까지 엽니다. 면세를 받으려면 여권이 필요합니다. 먼저 고른 사람은 근처 카페에서 쉽니다.", y: "약 2시간 30분", at: "alp" },
      { i: "g8", k: "move", h: "18:20", m: ["걷기", "alp", "kabu", "220m", 3, "무료", 0, "w"], s: "길만 건너면 됩니다." },
      { i: "g9", k: "meal", h: "18:30", t: "저녁은 와규 야키니쿠", meal: "d16", n: 6, s: "토요일 저녁이라 예약이 꼭 필요합니다. 길에서 부르는 호객꾼은 따라가지 마세요.", y: "약 2시간", at: "kabu", p: "f3" },
      { i: "g10", k: "move", h: "20:30", m: ["걷기", "kabu", "h14", "900m", 12, "무료", 0, "w"], s: "도쿄타워 야경을 볼 사람은 여기서 바로 택시를 탑니다. 약 7.5km, 29분, 한 대 약 3,900엔입니다. 돌아올 때도 비슷합니다." }] },
    { d: 17, w: "일", t: "집으로", l: [
      { i: "h1", k: "rest", h: "07:30", t: "짐 싸서 나설 준비", s: "큰 짐은 전날 밤에 싸 두세요. 체크아웃은 10시까지이고 직원이 없으니 두고 가는 것이 없는지 함께 봅니다.", at: "h14" },
      { i: "h2", k: "move", h: "08:00", m: ["예약한 큰 차 1대", "h14", "nrt", "78km", 75, "여섯 명과 짐까지 24,000~31,000엔", 28000, "d"], s: "숙소 문 앞에서 공항까지 바로 갑니다. 눈으로 고속도로가 막히면 택시로 닛포리역까지 가서 스카이라이너를 탑니다." },
      { i: "h3", k: "stop", h: "09:30", t: "나리타공항, 탑승 수속과 아침", s: "면세로 산 물건이 있으면 환급 절차부터 하고, 아침을 먹습니다.", at: "nrt" },
      { i: "h4", k: "fly", h: "12:55", t: "나리타공항 출발", s: "에어로케이 RF321, 여섯 명이 함께 탑니다. 15:25 청주공항 도착." }] }
  ];
  /* 미리 할 일: id, 언제까지, 제목, 설명, 누가, [링크 이름, 주소] */
  var RES = [
    ["r1", "1월 2일", "후발대 항공권 3명", "일룡이, 이룡이, 사룡이 표입니다. 14일 09:45 청주 출발, 17일 12:55 나리타 출발입니다. 선발대 3명은 모두 샀습니다. 14~17일 숙소는 환불이 안 되니 가장 먼저 끝냅니다. 여권 영문 이름과 똑같이 넣으세요.", "후발대", ["에어로케이", "https://www.aerok.com/"]],
    ["r2", "1월 1일", "시부야 스카이 표 6장", "15일 16:00 입장으로 삽니다. 해는 16시 50분쯤 집니다. 표는 2주 전인 1월 1일 0시부터 팔고, 노을 시간이 가장 먼저 나갑니다. 한 명 약 3,400엔, 여섯 명 약 20,400엔입니다.", "오룡이", ["공식 표 사는 곳", "https://www.shibuya-scramble-square.com/sky/ticket/"]],
    ["r3", "1월 3일", "여섯 명 여권 사진 모으기", "14~17일 숙소가 여섯 명 모두의 여권 사진과 집 주소를 체크인 전에 받습니다. 이름이 있는 면이 잘리거나 번지지 않게 찍어 두세요. 단톡방 말고 오룡이에게 따로 보냅니다.", "모두가 오룡이에게", 0],
    ["r4", "1월 4일", "식당 투표", "식당 화면에서 마음에 드는 곳을 누릅니다. 여러 곳을 눌러도 됩니다.", "여섯 명", ["식당 고르기", "#food"]],
    ["r5", "1월 5일", "13일 호텔 결제 카드 확인", "1월 6일에 15,000엔이 자동 결제됩니다. 13일은 개인 비용이라 회비가 든 카드면 바꿉니다. 무료 취소는 1월 7일 밤 11시 59분까지입니다.", "오룡이", 0],
    ["r6", "1월 6일", "식당 예약", "꼭 필요한 곳은 15일 점심 스시, 15일 저녁 에비스, 16일 저녁 야키니쿠입니다. 여섯 자리라 늦으면 어렵습니다. 식당마다 예약 문장이 있습니다.", "오룡이", ["식당 보기", "#food"]],
    ["r7", "1월 8일", "17일 공항 가는 큰 차", "08:00 숙소 출발, 여섯 명, 큰 가방 여섯 개로 예약합니다. 하이에이스 급인지, 무료 취소가 언제까지인지 확인하세요.", "오룡이", 0],
    ["r8", "1월 10일", "숙소에 여권 정보 등록", "숙소가 보낸 등록 주소가 맞는지 부킹닷컴 채팅에서 답을 받은 뒤 여섯 명을 모두 등록합니다. 카드 번호를 묻는 화면이 나오면 멈추세요.", "오룡이", 0],
    ["r9", "1월 11일", "Visit Japan Web, 모두 했는지 확인", "각자 자기 휴대폰으로 등록합니다. 13일 출발팀은 13일 호텔 주소, 14일 출발팀은 14일 숙소 주소를 넣습니다. QR은 화면을 찍어 두세요.", "여섯 명", ["Visit Japan Web", "https://vjw.digital.go.jp/"]],
    ["r10", "1월 11일", "스카이라이너 표", "외국인용으로 미리 사면 한 명 약 2,310엔, 역에서 사면 2,580엔입니다. 13일 팀과 14일 팀이 따로 삽니다. 미리 못 사도 역에서 살 수 있습니다.", "팀마다 한 명", 0]
  ];
  /* 각자 할 일: id, 언제까지, 제목, 한 줄, 하는 방법, [링크 이름, 주소], 팀 */
  var VJW = '<p>일본 입국 심사와 세관 신고를 미리 해 두고 공항에서 QR만 보여 주는 무료 서비스입니다. 앱이 아니라 인터넷 사이트이고 15분쯤 걸립니다. 카드 번호를 묻는 곳은 가짜입니다.</p><p class="lab2">준비물</p><p>여권, 이메일, 아래 입력값</p>' +
    '<h3>1. 계정 만들기</h3><ol><li>공식 사이트를 열고 <b>새로운 계정 만들기</b>를 누릅니다.</li><li>이용약관과 개인정보 처리방침 두 곳에 체크하고 다음으로 갑니다.</li><li>이메일과 비밀번호를 넣습니다. 비밀번호는 10자 이상이고 영어 대문자, 소문자, 숫자, 기호가 모두 들어가야 합니다.</li><li>이메일로 온 6자리 확인 코드를 넣습니다. <b>코드 넣는 화면을 닫으면 처음부터 다시 해야 합니다.</b> 메일이 없으면 스팸함을 봅니다.</li><li>로그인합니다. 다중 인증을 쓰겠냐고 물으면 <b>아니요</b>를 눌러도 됩니다.</li></ol>' +
    '<h3>2. 본인 정보</h3><ol><li>첫 화면에서 <b>본인 정보</b>를 누릅니다.</li><li>일본 정부가 발행한 여권이 있는지, 재입국 허가를 받았는지 묻습니다. 한국 여권으로 관광 가는 사람은 둘 다 <b>없음</b>입니다.</li><li><b>카메라로 읽기</b>를 골라 여권 사진 면을 찍습니다. 맨 아래 영어와 숫자 두 줄까지 들어가야 합니다. 안 되면 직접 입력합니다.</li><li>영문 이름, 여권번호, 생년월일을 여권과 한 글자씩 맞춰 봅니다. 숫자 0과 알파벳 O를 조심합니다.</li><li>직업을 고르고 등록합니다. 면세 QR은 안 만들어도 됩니다.</li></ol>' +
    '<h3>3. 입국·귀국 예정</h3><ol><li>첫 화면에서 <b>입국·귀국 예정 신규 등록</b>을 누릅니다.</li><li>여행 이름은 도쿄 여행처럼 편하게 적습니다.</li><li>아래 입력값을 그대로 넣습니다. 항공사는 목록에서 RF로 시작하는 에어로케이를 고르고, 편명에는 숫자만 넣습니다. 목록에 없으면 ZZ(기타)를 고릅니다.</li><li>우편번호를 넣고 자동 입력을 누르면 도쿄도와 신주쿠구가 채워집니다. 나머지 주소와 숙소 이름은 영어로 넣습니다.</li></ol>__VALS__' +
    '<h3>4. 입국심사 및 세관신고</h3><ol><li>방금 만든 일정을 열고 <b>입국심사 및 세관신고</b>를 누릅니다.</li><li>방문 목적은 <b>관광</b>, 머무는 기간은 위의 날짜대로 넣습니다.</li><li>입국 거부, 강제 퇴거, 범죄 기록, 금지 물품, 면세 한도, 100만 엔 넘는 현금, 따로 부친 짐을 묻습니다. <b>자기 상황대로</b> 답합니다.</li><li>끝까지 확인하고 등록합니다.</li></ol>' +
    '<h3>5. QR 저장</h3><ol><li><b>QR코드 표시</b>를 누릅니다. 입국 심사와 세관이 QR 하나로 합쳐져 있습니다.</li><li>이름이 맞는지 보고 화면을 캡처합니다. 공항에서 인터넷이 안 될 때 씁니다.</li><li>나중에 내용을 고치면 QR을 다시 캡처합니다.</li></ol><p>공항에서는 여권과 QR을 함께 보여 줍니다. 끝내 안 되면 비행기나 공항에서 종이로 써도 되니 걱정하지 마세요.</p>' +
    '<p><a href="https://services.digital.go.jp/ko/visit-japan-web/" target="_blank" rel="noopener">공식 한국어 안내</a>, <a href="https://foruplan.com/japan/osaka/start/visit-japan-web-registration/" target="_blank" rel="noopener">화면 사진이 있는 블로그</a></p>';
  var TODO = [
    ["t2", "1월 2일", "내 항공권 확인하기", "14일 09:45 청주 출발, 17일 12:55 나리타 출발입니다.", "<ol><li>출발과 돌아오는 날짜, 시각을 봅니다.</li><li>영문 이름이 여권과 똑같은지 봅니다. 한 글자라도 다르면 바로 항공사에 연락합니다.</li><li>부치는 짐이 들어 있는 표인지, 몇 kg까지인지 봅니다.</li></ol>", ["에어로케이", "https://www.aerok.com/"], "b"],
    ["t1", "1월 3일", "여권 사진 보내기", "사진이 있는 면을 찍어 오룡이에게 보냅니다.", "<ol><li>여권 유효기간이 남아 있는지 봅니다.</li><li>사진이 있는 면을 펴서 밝은 곳에서 찍습니다. 네 귀퉁이와 맨 아래 영어 두 줄이 모두 보여야 합니다.</li><li><b>단톡방에 올리지 말고</b> 오룡이에게 따로 보냅니다.</li><li>집 주소도 함께 보냅니다.</li></ol><p>14~17일 숙소가 여섯 명 모두의 여권 사진과 집 주소를 체크인 전에 받습니다. 일본에서는 외국인 손님에게 꼭 받는 절차입니다.</p>", 0],
    ["t3", "1월 4일", "가고 싶은 식당 고르기", "여러 곳을 눌러도 됩니다. 많이 고른 곳으로 예약합니다.", "", ["식당 고르기", "#food"]],
    ["t4", "1월 8일", "휴대폰 앱 깔기", "구글 지도, 파파고, 택시 앱 GO, 우버입니다.", "<ol><li>구글 지도와 파파고를 깝니다. 파파고는 메뉴판을 찍어 번역할 때 씁니다.</li><li>택시 앱 GO를 깔고 신용카드를 등록합니다. 택시를 두 대로 나눠 타니 팀마다 적어도 한 명은 꼭 해 둡니다.</li><li>우버를 깔고 카드를 등록합니다. GO가 안 될 때 씁니다.</li></ol>", ["GO와 우버 등록 방법", "#app"]],
    ["t5", "1월 8일", "카드와 현금", "해외 결제가 되는 카드 두 장, 현금 1만 엔쯤입니다.", "<ol><li>카드사 앱에서 해외 결제가 막혀 있지 않은지 봅니다.</li><li>서로 다른 카드 두 장을 챙깁니다.</li><li>현금은 1만 엔쯤 바꿉니다. 라멘집, 시장, 작은 술집은 현금만 받는 곳이 있습니다.</li></ol>", 0],
    ["t6", "1월 10일", "여행자보험", "각자 가입합니다.", "<ol><li>보험사 앱이나 공항에서 가입할 수 있지만, 집에서 미리 하는 편이 쌉니다.</li><li>기간은 집에서 나서는 날부터 17일까지로 넣습니다.</li><li>다치거나 아플 때 병원비, 휴대폰 파손, 비행기 지연이 들어 있는지 봅니다.</li></ol>", 0],
    ["t7", "1월 10일", "로밍이나 eSIM", "일본에서 쓸 인터넷입니다.", "<ol><li>쉬운 쪽은 통신사 로밍입니다. 한국 번호로 전화와 문자를 그대로 받습니다.</li><li>eSIM은 더 싸지만 휴대폰이 지원해야 합니다.</li><li>유심을 갈아 끼우면 한국 번호로 오는 인증 문자를 못 받습니다. 앱 가입과 카드 등록은 그 전에 끝내세요.</li></ol>", 0],
    ["t8", "1월 11일", "비짓재팬웹(Visit Japan Web) 등록하기", "입국 심사와 세관 신고를 미리 합니다. 15분쯤 걸립니다.", VJW, ["공식 사이트 열기", "https://www.vjw.digital.go.jp/"]],
    ["t9", "1월 11일", "교통카드", "13일 밤 닛포리역에서 전철로 갈아탈 때 씁니다.", "<ol><li>아이폰은 Welcome Suica Mobile 앱을 깔고 1,000엔쯤 충전해 봅니다. 한국 카드는 충전이 거절될 때가 있어 미리 해 봅니다.</li><li>갤럭시는 이 앱을 못 씁니다. 나리타공항에서 실물 카드를 사거나 역 기계에서 표를 삽니다.</li></ol>", 0, "a"],
    ["t10", "1월 12일", "짐 싸기", "여권, 어댑터, 따뜻한 옷을 먼저 챙깁니다.", "<ol><li>여권, 카드 두 장, 현금, 휴대폰 충전기</li><li><b>110V 어댑터.</b> 일본은 콘센트 모양이 다릅니다.</li><li>보조배터리는 부치는 짐에 넣지 말고 들고 탑니다.</li><li>두꺼운 외투, 목도리, 장갑, 편한 운동화. 저녁에 걷는 시간이 있습니다.</li><li>먹는 약은 넉넉히, 처방전 사진도 찍어 둡니다.</li><li>잠옷과 세면도구. 14~17일 숙소는 수건을 한 번만 줍니다.</li></ol>", 0]
  ];
  var FOOD = __FOOD__;
  var MEAL = { d13: ["13일 저녁", 13, "21:00", 3], n13: ["13일 2차", 13, "22:15", 3], l14: ["14일 점심", 14, "12:00", 3], d14: ["14일 저녁", 14, "18:00", 6], l15: ["15일 점심", 15, "12:00", 6], d15: ["15일 저녁", 15, "18:30", 6], l16: ["16일 점심", 16, "12:30", 6], d16: ["16일 저녁", 16, "18:30", 6] };
  var WDAY = { 13: "水", 14: "木", 15: "金", 16: "土", 17: "日" };
  var WORD = { fly: "비행기", stop: "지금 여기", rest: "쉬는 시간", meal: "식사", move: "이동 중" };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function api(path, body) {
    return fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || "연결에 실패했습니다. 다시 눌러 주세요"); e.code = r.status; throw e; } return j; });
    });
  }
  var qs = new URLSearchParams(location.search), key = qs.get("k") || store("tl.k") || "", me = store("tl.me") || "", pos = null, watch = 0, tab = "today", pick = "", view = 0, live = { done: {}, picks: [], fix: {}, set: {} }, mock = {}, mapOf = "", busy = false, token = store("tl.tk") || "";
  function keeper(n) { return KEEP.indexOf(n) >= 0; }
  if (qs.get("k")) { store("tl.k", key); }

  function tokyo() { var p = {}; new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; }); return p; }
  function realDay() { var t = tokyo(); return t.year === 2027 && t.month === 1 && t.day >= 13 && t.day <= 17 ? t.day : 0; }
  function daysLeft() { var t = tokyo(), d = FIRST.indexOf(me) >= 0 ? 13 : 14; return Math.round((Date.UTC(2027, 0, d) - Date.UTC(t.year, t.month - 1, t.day)) / 864e5); }
  function practice() { return view && view !== realDay(); }
  function done() { return practice() ? mock : live.done; }
  function team() { return FIRST.indexOf(me) >= 0 ? "a" : "b"; }
  function list(d) { var o = DAYS.filter(function (x) { return x.d === d; })[0]; return o.l.filter(function (x) { return !x.w || x.w === team(); }); }
  function yen(n) { return n.toLocaleString("ko-KR") + "엔"; }
  function dist(a, b) { var r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r; return Math.sqrt(x * x + y * y) * 6371000; }
  function far(m) { return m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + "m" : (m / 1000).toFixed(1) + "km"; }
  function foodOf(m, id) { return (FOOD[m] || []).filter(function (f) { return f.i === id; })[0] || nearOf(id); }
  function mapPlace(f) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(f.j + " " + f.q); }
  function route(to, mode) { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(to) + "&travelmode=" + ({ d: "driving", w: "walking", r: "transit" }[mode] || "walking"); }
  function mealAfter(it) { var d = DAYS.filter(function (x) { return x.l.indexOf(it) >= 0; })[0], l = d.l.filter(function (x) { return !x.w || x.w === (it.w || team()); }), n = l[l.indexOf(it) + 1]; return n && n.k === "meal" ? n : null; }
  /* 이동 목적지: 다음이 식사이고 식당이 정해졌으면 그 식당으로 바뀝니다 */
  function target(it) {
    var id = it.k === "move" ? it.m[2] : it.at, p = PL[id], n = it.k === "move" ? mealAfter(it) : null, f = n && live.fix[n.meal] && foodOf(n.meal, live.fix[n.meal]);
    if (f) return { n: f.n, j: f.j, a: f.q, at: f.a };
    if (id === "h14" || id === "h13") { var ad = live.set[id] || ""; return { n: p[0], j: ad, a: "", at: p[2], home: true }; }
    return p ? { n: p[0], j: p[1], a: "", at: p[2] } : null;
  }

  function act(type, id, place) {
    if (busy) return; if ((type === "done" || type === "undo") && id.charAt(0) !== "r") { if (practice()) { if (type === "done") mock[id] = { by: me, at: "" }; else delete mock[id]; draw(); window.scrollTo(0, 0); return; } }
    busy = true; say("보내는 중입니다");
    api("/api/act", { k: key, name: me, type: type, id: id, place: place || "" }).then(function (j) { live = j; busy = false; say(""); draw(); if ((type === "done" || type === "undo") && id.charAt(0) !== "r") window.scrollTo(0, 0); }).catch(function (e) { busy = false; say(e.message, 1); });
  }
  function say(t, bad) { $("say").textContent = t; $("say").className = "say" + (bad ? " bad" : ""); $("say").hidden = !t; }
  function sync() { if (!key || !me || document.hidden || busy) return; api("/api/state", { k: key }).then(function (j) { if (busy) return; var a = JSON.stringify(j), b = JSON.stringify(live); live = j; if (a !== b && !(tab === "money" && form)) draw(); if (tab === "money" && !form) loadMoney(); }).catch(function (e) { if (e.code === 401) { key = ""; store("tl.k", null); draw(); } }); }

  function btn(cls, a, v, t, x) { return '<button type="button" class="' + cls + '" data-a="' + a + '" data-v="' + esc(v || "") + '"' + (x || "") + ">" + t + "</button>"; }
  function line(it, cls) {
    if (it.k === "move") { var t = target(it); return '<li class="leg ' + (cls || "") + '"><span class="t">' + it.h + "</span><div><b>" + esc(it.m[0]) + "</b>, " + esc(t.n) + "까지<br>" + [it.m[3], it.m[4] + "분쯤", it.m[5].replace(/^한 대 약 [\d,]+엔, 두 대 /, "두 대 약 ")].filter(Boolean).map(esc).join(" · ") + "</div></li>"; }
    var f = it.meal && live.fix[it.meal] && foodOf(it.meal, live.fix[it.meal]);
    return '<li class="stp ' + (cls || "") + '"><span class="t">' + it.h + "</span><div><b>" + esc(it.t) + "</b>" + (f ? "<br>정한 곳: " + esc(f.n) : it.y ? "<br>" + it.y : "") + "</div></li>";
  }
  var DISH = [[/라멘|쓰케멘/, "f6"], [/야키니쿠|곱창|와규/, "f3"], [/덮밥|해산물/, "f2"], [/스시|초밥/, "f1"], [/소바/, "f13"], [/장어/, "f9"], [/돈카츠/, "f4"], [/샤브|전골|나베/, "f7"], [/오뎅/, "f15"], [/꼬치/, "f11"], [/./, "f12"]];
  function dish(c) { return DISH.filter(function (d) { return d[0].test(c); })[0][1]; }
  function foodCard(m, f) {
    var who = live.picks.filter(function (p) { return p.meal === m && p.place === f.i; }).map(function (p) { return p.name; }), mine = who.indexOf(me) >= 0, fixed = live.fix[m] === f.i, d = dist(pos || base(m), f.a);
    return '<li class="food' + (fixed ? " fixed" : "") + '"><img class="dp" src="' + IMG + dish(f.c) + '" alt="" loading="lazy" width="300" height="225"><div class="fh"><h3>' + esc(f.n) + '</h3><span class="rate">평점 ' + f.r + "</span></div><p>" + esc(f.c) + ", " + (pos ? "내 위치" : baseName(m)) + "에서 " + far(d) + '</p><p class="memo">' + esc(f.m) + "</p>" +
      '<p class="who">' + (who.length ? who.length + "명이 골랐습니다: " + esc(who.join(", ")) : "아직 고른 사람이 없습니다") + "</p>" +
      '<div class="acts">' + btn("b" + (mine ? " on" : ""), "pick", m + ":" + f.i, mine ? "고름" : "여기 좋아요", ' aria-pressed="' + mine + '"') + btn("b" + (fixed ? " on" : ""), fixed ? "unfix" : "fix", m + ":" + f.i, fixed ? "정한 곳 취소" : "여기로 정하기") + "</div>" +
      '<div class="lk"><a href="' + route(f.j + " " + f.q, "walking") + '" target="_blank" rel="noopener">가는 길</a><a href="' + mapPlace(f) + '" target="_blank" rel="noopener">사진과 메뉴</a>' + (f.p ? '<a href="tel:' + f.p + '">전화</a>' : "") + (f.w ? '<a href="' + f.w + '" target="_blank" rel="noopener">온라인 예약</a>' : "") + btn("a", "say", m + ":" + f.i, "예약 문장") + "</div></li>";
  }
  function mealItem(m) { var r; DAYS.forEach(function (d) { d.l.forEach(function (x) { if (x.meal === m) r = x; }); }); return r; }
  function base(m) { var it = mealItem(m); return it.at ? PL[it.at][2] : G; }
  function baseName(m) { var it = mealItem(m); return it.at ? PL[it.at][0] : "13일 숙소"; }
  function foods(m) {
    var o = pos || base(m), L = FOOD[m].concat(live.fix[m] && !FOOD[m].some(function (f) { return f.i === live.fix[m]; }) && nearOf(live.fix[m]) ? [nearOf(live.fix[m])] : []).sort(function (a, b) { return (live.fix[m] === b.i) - (live.fix[m] === a.i) || dist(o, a.a) - dist(o, b.a); }), c = o.join(",");
    return '<div class="near">' + btn("b", "loc", "", pos ? "내 위치 쓰는 중" : "내 위치에서 가까운 순으로 보기") + '<a class="b" target="_blank" rel="noopener" href="https://www.google.com/maps/search/' + encodeURIComponent({ n13: "居酒屋 おでん", l15: "寿司", l16: "ラーメン", d16: "焼肉" }[m] || "居酒屋 レストラン") + "/@" + c + ',17z?hl=ko">근처 식당 더 찾기</a></div><ul class="foods">' + L.map(function (f) { return foodCard(m, f); }).join("") + "</ul>";
  }
  function mapBox(it) {
    var a = pos || PL[it.m[1]][2], t = target(it), id = it.i + (pos ? "p" : "") + t.n;
    return '<div class="mapbox" data-id="' + esc(id) + '"><iframe title="' + esc(t.n) + '까지 가는 길 지도" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?saddr=' + a.join(",") + "&daddr=" + t.at.join(",") + "&dirflg=" + it.m[7] + '&hl=ko&output=embed"></iframe></div>';
  }
  function sign(it, S) {
    var t = it.k === "move" || it.at ? target(it) : null, k = -1; S.forEach(function (s, i) { if (s.ids.indexOf(it.i) >= 0) k = i; });
    var a = S[k - 1], b = S[k + 1], jp = t && !t.home && it.k !== "fly" ? t.j : "";
    return '<p class="st"><b>' + (it.k === "move" ? "지금 이동 중" : it.k === "stop" ? "지금 여기" : WORD[it.k]) + "</b>예정 " + it.h + '</p><div class="sign"><h1>' + (it.k === "move" ? esc(t.n) + '<span class="sr">까지 갑니다</span>' : esc(it.t)) + "</h1>" + (jp ? '<p lang="ja">' + esc(jp) + "</p>" : "") + '<i class="arw"></i><div class="pn"><span>' + (a ? a.n : "") + "</span><span>" + (b ? b.n : "") + "</span></div></div>";
  }
  function nowCard(it, S) {
    var t = it.k === "move" || it.at ? target(it) : null, o = '<section class="now k-' + it.k + '">' + sign(it, S);
    if (it.k === "move") {
      var two = /두 대 ([\d,]+엔)/.exec(it.m[5]), fee = two ? two[1] : it.m[5].replace(/^(약|세 명|여섯 명과 짐까지) /, "");
      o += '<dl class="facts"><div><dt>' + esc(it.m[0]) + "</dt><dd>" + it.m[4] + "분쯤</dd></div>" + (it.m[3] ? "<div><dt>거리</dt><dd>" + it.m[3] + "</dd></div>" : "") + "<div><dt>" + (two ? "두 대 합계" : /세 명/.test(it.m[5]) ? "세 명 합계" : "요금") + "</dt><dd>" + fee + "</dd></div></dl>" + btn("go", "done", it.i, "도착했습니다");
      if (it.s) o += "<p>" + esc(it.s) + "</p>";
      if (pos && dist(pos, t.at) < 60000) o += '<p class="left">지금 위치에서 직선으로 ' + far(dist(pos, t.at)) + (dist(pos, t.at) < 250 ? ". 거의 다 왔습니다." : " 남았습니다.") + "</p>";
      o += mapBox(it) + '<div class="acts">' + (it.m[7] === "d" ? btn("b", "driver", it.i, "기사님께 보여 주기") : "") + '' + ext(dirTo(t, it.m[7]), "현재 위치에서 길 찾기", "b main") + '' + btn("b", "loc", "", pos ? "내 위치 쓰는 중" : "내 위치에서 다시 보기") + "</div>";
    } else {
      o += (it.p ? '<img src="https://kumgu-tokyo.pages.dev/img/' + it.p + '" alt="" width="500" height="280">' : "") + "<p>" + esc(it.s) + "</p>" + homeNote(it.at) + (it.y ? '<p class="big">머무는 시간 ' + it.y + "</p>" : "");
      var nr = it.at && !it.meal && it.k === "stop" && NEAR[nk(it.at)] ? '<div class="bt"><a class="b" href="#near-' + nk(it.at) + '">근처 식당 찾기</a></div>' : ""; o += nr;
      var oc = opts(it.i); if (oc.length) o += '<div class="oc"><b>시간이 남으면</b>' + oc.map(function (q) { return "<p><b>(" + q.n + ")</b> " + q.s + (q.to ? " " + ext(route(q.to, q.m), "길 찾기", "a") : "") + "</p>"; }).join("") + "</div>";
      if (it.meal && live.fix[it.meal]) o += mealBox(it);
      o += btn("go", "done", it.i, it.meal ? "다 먹었습니다" : it.k === "fly" ? "탔습니다" : it.k === "rest" ? "이제 출발합니다" : "다 봤습니다");
      if (it.meal && !live.fix[it.meal]) o += '<h2 class="sec">식당 고르기</h2><div class="bt"><a class="b main" href="#near-' + (it.at || "shin") + '">근처 식당에서 찾기</a></div>' + foods(it.meal);
    }
    return o + "</section>";
  }
  function nextRes() {
    var org = me === "오룡이", L = org ? RES.filter(function (x) { return !live.done[x[0]]; }) : mine().filter(function (x) { return didBy(x[0]).indexOf(me) < 0; });
    return L.length ? '<h2 class="sec">다음에 할 일</h2><ol class="res">' + L.slice(0, 3).map(org ? resItem : todoItem).join("") + '</ol><a class="b wide" href="#prep">' + (L.length > 3 ? "남은 일 " + L.length + "개 모두 보기" : "여행 전 준비 보기") + "</a>" : "";
  }
  function drawToday() {
    var rd = realDay(), d = view || rd, o = "";
    if (live.set.notice) o += '<p class="notice">' + esc(live.set.notice) + "</p>";
    if (!d) {
      var n = daysLeft();
      $("today").innerHTML = o + (n > 0 ? '<section class="cv mid"><img src="' + IMG + 's1" alt="" width="960" height="720"><div><h1>출발까지<br>' + n + '일</h1></div></section><section class="wait"><p>13일이 되면 이 화면에 그날 일정만 자동으로 나옵니다. 지금은 아래 일을 순서대로 해 주세요.</p><div class="acts"><a class="b" href="#prep">여행 전 준비</a><a class="b" href="#food">식당 고르기</a></div></section>' + nextRes() : '<section class="wait"><h1>여행이 끝났습니다</h1><p>수고하셨습니다.</p></section>') +
        '<section class="try"><h2>미리 눌러 보기</h2><p>당일 화면이 어떻게 움직이는지 연습할 수 있습니다. 연습 중에 누른 것은 다른 사람에게 보이지 않습니다.</p><div class="days">' + DAYS.filter(function (x) { return x.d > 13 || team() === "a"; }).map(function (x) { return btn("b", "view", x.d, x.d + "일"); }).join("") + "</div></section>"; return;
    }
    if (d === 13 && team() === "b") { $("today").innerHTML = o + '<section class="wait"><h1>오늘은 선발대가 떠나는 날입니다</h1><p>후발대는 내일 09:45 비행기입니다. 짐과 여권을 챙겨 주세요.</p></section>'; return; }
    var L = list(d), D = done(), cur = L.filter(function (x) { return !D[x.i]; })[0], past = L.filter(function (x) { return D[x.i]; }), rest = cur ? L.slice(L.indexOf(cur) + 1).filter(function (x) { return !D[x.i]; }) : [], day = DAYS.filter(function (x) { return x.d === d; })[0];
    if (practice()) o += '<p class="notice">연습 화면입니다. ' + btn("a", "view", "0", "연습 끝내기") + "</p>";
    var S = stops(L); o += '<div class="c' + d + '">' + band(day, "p") + strip(S, D, cur && cur.i);
    var keep = $("today").querySelector(".mapbox"), kid = keep && keep.getAttribute("data-id");
    o += cur ? nowCard(cur, S) : '<section class="wait"><h1>오늘 일정이 끝났습니다</h1><p>' + (d < 17 ? "푹 쉬고 내일 봅시다." : "수고하셨습니다.") + "</p></section>";
    if (rest.length) o += '<section class="rest"><h2 class="sec">다음 역</h2>' + road(rest) + "</section>";
    if (past.length) { var z = past[past.length - 1]; o += '<section class="past"><h2 class="sec">지나간 일정</h2><ol class="tl">' + past.map(function (x) { return line(x, "off"); }).join("") + "</ol>" + btn("b", "undo", z.i, "마지막 것 되돌리기") + "</section>"; }
    $("today").innerHTML = o + "</div>";
    var nb = $("today").querySelector(".mapbox"); if (keep && nb && nb.getAttribute("data-id") === kid) nb.replaceWith(keep);
    var st = $("today").querySelector(".sp"), sc = st && st.querySelector(".on"); if (sc) st.scrollLeft = sc.offsetLeft - 80;
  }
  function drawFood() {
    if (nearAt) { drawNear(); return; }
    if (!pick) { var d = realDay(); pick = Object.keys(MEAL).filter(function (m) { return (MEAL[m][3] === 6 || team() === "a") && (!d || MEAL[m][1] >= d); })[0] || "d16"; }
    var ms = Object.keys(MEAL).filter(function (m) { return MEAL[m][3] === 6 || team() === "a"; });
    $("food").innerHTML = swap(0) + '<section class="lead"><h1>식당 고르기</h1><p>마음에 드는 곳을 여러 개 눌러도 됩니다. 누가 골랐는지 서로 보입니다. 사진은 음식 종류를 알려 주는 예시입니다.</p></section><div class="meals" role="group" aria-label="끼니">' + ms.map(function (m) { return btn("b" + (m === pick ? " on" : ""), "meal", m, MEAL[m][0] + (live.fix[m] ? "<small>정함</small>" : ""), ' aria-pressed="' + (m === pick) + '"'); }).join("") + "</div><p>" + esc(mealItem(pick).s) + "</p>" + foods(pick) + '<p class="fine">평점은 2026년 12월 구글 지도 기준입니다. 쉬는 날과 영업시간은 가기 전에 사진과 메뉴 버튼으로 다시 확인해 주세요.</p>';
  }
  function resItem(x) {
    var d = live.done[x[0]], ok = key && me;
    return '<li class="' + (d ? "ok" : "") + '"><p class="by">' + x[1] + "까지, " + x[4] + "</p><b>" + x[2] + "</b><span>" + x[3] + "</span>" + '<div class="rl">' + (x[5] ? '<a href="' + x[5][1] + '"' + (x[5][1].charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + ">" + x[5][0] + "</a>" : "") + (ok ? btn("b" + (d ? " on" : ""), d ? "undo" : "done", x[0], d ? "끝냄" : "끝냈습니다", ' aria-pressed="' + !!d + '"') : "") + "</div></li>";
  }
  function mine() { return TODO.filter(function (x) { return !x[6] || !me || x[6] === team(); }); }
  function didBy(id) { return live.picks.filter(function (p) { return p.meal === "todo" && p.place === id; }).map(function (p) { return p.name; }); }
  function vals() {
    var t = live.set[team() === "a" ? "v13" : "v14"]; if (!key || !me || !t) return '<p class="hint">입력값은 단톡방 링크로 들어와 이름을 누르면 나옵니다.</p>';
    return '<p class="lab2">' + esc(me) + '의 입력값 (누르면 복사)</p><div class="vals">' + t.split("\n").filter(Boolean).map(function (l) { var i = l.indexOf(":"), v = l.slice(i + 1).trim(); return '<button type="button" data-a="cp" data-v="' + esc(v) + '"><span>' + esc(l.slice(0, i)) + "</span><b>" + esc(v) + "</b></button>"; }).join("") + "</div>";
  }
  function todoItem(x) {
    var d = didBy(x[0]).indexOf(me) >= 0, ok = key && me, l = x[5];
    return '<li class="' + (d && ok ? "ok" : "") + '"><p class="by">' + x[1] + "까지</p><b>" + x[2] + "</b><span>" + x[3] + "</span>" + (x[4] ? '<details class="how" data-t="' + x[0] + '"><summary>하는 방법</summary><div>' + x[4].replace("__VALS__", vals) + "</div></details>" : "") + '<div class="rl">' + (l ? '<a href="' + l[1] + '"' + (l[1].charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + ">" + l[0] + "</a>" : "") + (ok ? btn("b" + (d ? " on" : ""), "todo", x[0], d ? "끝냄" : "끝냈습니다", ' aria-pressed="' + d + '"') : "") + "</div></li>";
  }
  function drawTodo() {
    var open = Array.prototype.map.call(document.querySelectorAll("#todo details[open]"), function (d) { return d.getAttribute("data-t"); }), L = mine(), n = L.filter(function (x) { return didBy(x[0]).indexOf(me) < 0; }).length;
    $("todo").innerHTML = '<h2 class="sec">' + (me && key ? esc(me) + "가 할 일" : "각자 할 일") + "</h2><p>" + (me && key ? (n ? "위에서부터 차례대로 하면 됩니다. " + L.length + "개 가운데 " + n + "개 남았습니다." : "모두 끝냈습니다. 비행기만 타면 됩니다.") : "위에서부터 차례대로 하면 됩니다.") + '</p><ol class="res">' + L.map(todoItem).join("") + "</ol>";
    open.forEach(function (t) { var d = document.querySelector('#todo details[data-t="' + t + '"]'); if (d) d.open = true; });
  }
  function team6() {
    return '<h2 class="sec">팀원 준비 현황</h2><ul class="opt">' + TODO.map(function (x) { var all = NAMES.filter(function (n) { return !x[6] || (x[6] === "a") === (FIRST.indexOf(n) >= 0); }), did = didBy(x[0]), no = all.filter(function (n) { return did.indexOf(n) < 0; }); return "<li><b>" + x[2] + "</b><span>" + (no.length ? (all.length - no.length) + "명 끝냄, 남은 사람: " + no.join(", ") : "모두 끝냈습니다") + "</span></li>"; }).join("") + "</ul>";
  }
  function drawRes() {
    var n = RES.filter(function (x) { return !live.done[x[0]]; }).length, ok = key && me;
    if (!ok || me !== "오룡이") { $("res").innerHTML = ""; return; }
    $("res").innerHTML = '<h2 class="sec">준비 담당이 할 일 (오룡이에게만 보임)</h2><p>' + (n ? "급한 순서입니다. 남은 일은 " + n + "개입니다. " : "모두 끝냈습니다.") + '</p><ol class="res">' + RES.map(resItem).join("") + "</ol>" + team6();
  }
  /* 그림 일정: 항목 id를 [짧은 이름, 사진, 그림 기호]로 바꿔 한눈에 보는 길로 그립니다 */
  var IMG = "https://kumgu-tokyo.pages.dev/img/";
  var SH = {
    a1: ["청주 출발", 0, "fly"], a2: ["나리타 도착", 0, "land"], a4: ["호텔 체크인", 0, "bed"], a5: ["저녁", "f12"], a6: ["오뎅과 맥주", "f15"],
    b1: ["짐 맡기기", 0, "bag"], b3: ["신주쿠 교엔", "s15"], b5: ["점심", "f13"], b7: ["자유 시간", 0, "cup"],
    c1: ["청주 출발", 0, "fly"], c2: ["나리타 도착", 0, "land"], e1: ["모두 체크인", 0, "bed"], e3: ["오모이데요코초", "s16"], e5: ["돈키호테 쇼핑", "p2"],
    f2: ["쓰키지 시장", "f2"], f3: ["스시 점심", "f1"], f5: ["긴자와 카페", "s11"], f7: ["시부야 스카이", "s1"], f10: ["에비스 저녁", "f11"],
    g2: ["아메요코 시장", "s8"], g3: ["라멘 점심", "f6"], g5: ["아키하바라", "s17"], g7: ["알펜 쇼핑", 0, "tent"], g9: ["와규 야키니쿠", "f3"],
    h1: ["짐 싸기", 0, "bag"], h3: ["나리타공항", 0, "land"], h4: ["도쿄 출발", 0, "fly"]
  };
  var IC = {
    fly: '<path fill="currentColor" stroke="none" transform="rotate(45 12 12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>', land: '<path fill="currentColor" stroke="none" transform="translate(0 -2) rotate(125 12 12) scale(.92)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/><path d="M4 22h16"/>',
    tent: '<path d="M2.5 20L12 4l9.5 16z"/><path d="M12 20l-3.5-.01L12 13l3.5 7M12 4l1.5-2M12 4l-1.5-2"/>',
    bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.5" cy="11.5" r="1.5"/>', bag: '<rect x="6" y="8" width="12" height="12"/><path d="M9 8V4h6v4M10 12v4M14 12v4"/>', cup: '<path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3"/>',
    car: '<path d="M3 16v-4l3-5h12l3 5v4zM3 12h18"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>', walk: '<circle cx="13" cy="4" r="1.8"/><path d="M13 8l-3 5 3 3v5M10 13l-3 7M13 8l4 4M12 9L8 11"/>', rail: '<rect x="6" y="3" width="12" height="14"/><path d="M6 11h12M9 21l2-4M15 21l-2-4"/><path d="M9.5 14h.01M14.5 14h.01"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>"; }
  function legOf(m) { var k = /걷기/.test(m[0]) ? "walk" : /라이너|전철/.test(m[0]) ? "rail" : "car"; return { k: k, n: { walk: "걸어서", rail: "열차", car: "차" }[k], m: m[4] }; }
  function legs(a) { var l = a.map(function (x) { return legOf(x.m); }), m = l.reduce(function (s, x) { return s + x.m; }, 0); return { k: l[0].k, t: (l.length > 1 ? "열차와 택시" : l[0].k === "car" ? (/큰 차/.test(a[0].m[0]) ? "큰 차" : "택시") : l[0].n) + " " + (m < 100 ? m + "분" : (m / 60 | 0) + "시간 " + m % 60 + "분") }; }
  var FLY = { a1: "2시간 10분", c1: "2시간 10분", h4: "2시간 30분" };
  function stops(L) {
    var o = [], leg = [], ids = [];
    L.forEach(function (x) {
      ids.push(x.i);
      if (x.k === "move") { leg.push(x); return; }
      var s = SH[x.i]; if (!s) { if (o.length) o[o.length - 1].ids = o[o.length - 1].ids.concat(ids); ids = []; return; }
      if (leg.length && o.length) o[o.length - 1].leg = legs(leg);
      o.push({ h: x.h, n: s[0], p: s[1], c: s[2], ids: ids, leg: FLY[x.i] ? { k: "fly", t: FLY[x.i] } : 0 }); ids = []; leg = [];
    });
    var z = L[L.length - 1];
    if (z && z.k === "move" && o.length) { var t = z.h.split(":"), m = Math.ceil((+t[0] * 60 + +t[1] + z.m[4]) / 5) * 5; o[o.length - 1].leg = legs(leg); o.push({ h: (m / 60 | 0) + ":" + (m % 60 < 10 ? "0" : "") + m % 60, n: z.i === "b8" ? "숙소로 이동" : "숙소로", c: "bed", ids: [z.i] }); }
    if (z && z.i === "h4") o.push({ h: "15:25", n: "청주 도착", c: "land", ids: [] });
    return o;
  }
  function pic(s, lazy) { return '<span class="ph' + (s.p ? "" : " ico") + '">' + (s.p ? '<img src="' + IMG + s.p + '" alt=""' + (lazy ? ' loading="lazy"' : "") + ' width="300" height="225"' + (s.p === "s15" ? ' style="object-position:22% 50%"' : s.p === "s7" ? ' style="object-position:50% 20%"' : "") + ">" : ic(s.c)) + "</span>"; }
  function state(s, D, cur) { var on = cur && s.ids.indexOf(cur) >= 0; return on ? "on" : D && s.ids.length && s.ids.every(function (i) { return D[i]; }) ? "off" : ""; }
  /* 하루 노선: 역마다 시간, 이름, 사진. 사이에는 타는 것과 걸리는 시간 */
  function track(S, D, cur) {
    return '<ol class="ln">' + S.map(function (s) { var k = state(s, D, cur); return '<li class="' + k + '"' + (k === "on" ? ' aria-current="step"' : "") + '><time>' + s.h + '</time><i class="pt"></i><div><b class="nm">' + s.n + "</b>" + (s.leg ? '<span class="lg">' + ic(s.leg.k) + s.leg.t + "</span>" : "") + "</div>" + pic(s, 1) + "</li>"; }).join("") + "</ol>";
  }
  function strip(S, D, cur) { return '<ol class="sp">' + S.map(function (s) { var k = state(s, D, cur); return '<li class="' + k + '">' + pic(s) + '<i class="pt"></i><time>' + s.h + "</time><b>" + s.n + "</b></li>"; }).join("") + "</ol>"; }
  function band(d, tag) { return "<" + tag + ' class="bd"><span class="rg">' + d.d + "</span><span>" + esc(d.t) + "<small>" + d.w + "요일</small></span></" + tag + ">"; }
  /* mode: 큰 그림 "" / 당일 진행 중에는 옆으로 넘기는 줄 "strip" */
  function diagram(L, D, cur, mode) {
    var S = stops(L), two = S.length === 4 || S.length === 2;
    return '<ol class="dia' + (mode ? " " + mode : two ? " two" : "") + '">' + S.map(function (s) {
      var on = cur && s.ids.indexOf(cur) >= 0, off = D && !on && s.ids.length && s.ids.every(function (i) { return D[i]; });
      return '<li class="' + (on ? "on" : off ? "off" : "") + '"' + (on ? ' aria-current="step"' : "") + '><div class="ph' + (s.p ? "" : " ico") + '">' + (s.p ? '<img src="' + IMG + s.p + '" alt="" loading="lazy" width="240" height="240"' + (s.p === "s15" ? ' style="object-position:22% 50%"' : s.p === "s7" ? ' style="object-position:50% 20%"' : "") + ">" : ic(s.c)) + (s.leg ? '<span class="lg">' + ic(s.leg.k) + s.leg.t + "</span>" : "") + '</div><b class="tm">' + s.h + '</b><span class="nm">' + s.n + "</span></li>";
    }).join("") + "</ol>";
  }
  function ol(d) { var L = OPT.filter(function (o) { return o.d === d && (!o.w || o.w === team()); }).filter(function (o, i, a) { return a.every(function (q, j) { return j >= i || q.n.indexOf("알펜") < 0 || o.n.indexOf("알펜") < 0; }); }); return L.length && !(d === 13 && team() === "b") ? '<span class="op"><em>시간이 남으면</em> ' + L.map(function (o) { return "<i>(" + o.n.replace(" 먼저 보기", "") + ")</i>"; }).join(" ") + "</span>" : ""; }
  function wide() {
    var A = team() === "a", C = function (h, n, p, c) { return { h: h, n: n, p: p, c: c }; };
    var R = [[13, "수", A ? [0, C("15:50", "비행기", 0, "fly"), C("21:00", "호텔 근처 저녁", "f12")] : "선발대 3명만 먼저 갑니다"],
      [14, "목", [A ? C("10:30", "신주쿠 교엔", "s15") : C("09:45", "비행기", 0, "fly"), C("16:00", "숙소에서 만남", 0, "bed"), C("18:00", "오모이데요코초", "s16")]],
      [15, "금", [C("10:00", "쓰키지 시장", "f2"), C("16:00", "시부야 스카이", "s1"), C("18:30", "에비스 저녁", "f11")]],
      [16, "토", [C("10:30", "아메요코 시장", "s8"), C("15:45", "알펜 쇼핑", 0, "tent"), C("18:30", "와규 야키니쿠", "f3")]],
      [17, "일", [C("08:00", "큰 차로 공항", 0, "car"), C("12:55", "비행기", 0, "fly"), 0]]];
    return '<div class="wk" role="table" aria-label="5일 일정"><div class="hd" role="row"><span role="columnheader"></span><span role="columnheader">오전</span><span role="columnheader">오후</span><span role="columnheader">저녁</span></div>' + R.map(function (r) {
      return '<a href="#plan" class="rw c' + r[0] + '" role="row" data-a="jump" data-v="' + r[0] + '"><span class="dd" role="rowheader"><b>' + r[0] + "</b>" + r[1] + "</span>" + (typeof r[2] === "string" ? '<span class="no" role="cell">' + r[2] + "</span>" : r[2].map(function (c) { return c ? '<span class="ce" role="cell"><span class="ph' + (c.p ? "" : " ico") + '">' + (c.p ? '<img src="' + IMG + c.p + '" alt="" width="240" height="180"' + (c.p === "s15" ? ' style="object-position:22% 50%"' : c.p === "s7" ? ' style="object-position:50% 20%"' : "") + ">" : ic(c.c)) + "</span><small>" + c.h + "</small><b>" + c.n + "</b></span>" : '<span class="ce" role="cell"></span>'; }).join("")) + ol(r[0]) + "</a>";
    }).join("") + "</div>";
  }
  var CRED = [["Stephen Kelly from San Francisco, CA, USA", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Tokyo_Tower_and_Skyscrapers_from_Shibuya_Sky_Observation_Deck_(53416648661).jpg"], ["David Kernan", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Shibuya_Crossing,_Aerial.jpg"], ["Kakidai", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ginza-WAKO_at_night.jpg"], ["Phineyes", "CC0", "https://commons.wikimedia.org/wiki/File:Sotokanda,_Akihabara_Electric_Town_at_night_20231114.png"], ["Ka23 13", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Ueno_20241210_133139.jpg"], ["Kakidai", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Shinjuku_Gyoen_National_Garden_-_sakura_3.JPG"], ["MaedaAkihiko", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Shinjuku-West_Omoide-Yokocho.jpg"], ["Aimaimyi", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Don_Quijote_Headquarters_-01.jpg"], ["chidorian from Japan", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Sushi_platter.jpg"], ["海鮮ドン", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kaisendon.jpg"], ["Jonathan Lin", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Yakiniku_002.jpg"], ["pelican from Tokyo, Japan", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Beef_cutlet_(8567066968).jpg"], ["Quercus acuta", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg"], ["ajari", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sukiyaki_01.jpg"], ["663highland", "CC BY 2.5", "https://commons.wikimedia.org/wiki/File:Tokyo_Chikuyotei_Unadon01s2100.jpg"], ["竹麦魚(Searobin)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Cooking_yakitori.jpg"], ["Japanexperterna.se", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Izakaya_Exterior_Gotanda.jpg"], ["加茂川の民2", "CC0", "https://commons.wikimedia.org/wiki/File:%E4%B8%80%E8%88%AC%E7%9A%84%E3%81%AA%E3%81%96%E3%82%8B%E8%95%8E%E9%BA%A6.jpg"], ["Hykw-a4", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Yataioden.jpg"]];
  function credits() { return '<details class="cred"><summary>사진 출처</summary><p>' + CRED.map(function (c) { return '<a href="' + c[2] + '" target="_blank" rel="noopener">' + esc(c[0]) + "</a> (" + esc(c[1]) + ")"; }).join(", ") + "</p></details>"; }
  /* 시간이 남으면 더할 수 있는 곳. af: 이 항목 다음에 괄호로 나옵니다 */
  var OPT = [
    { d: 13, w: "a", af: "a6", n: "가부키초 야경 산책", s: "호텔에서 걸어서 11분입니다. 다음 날 일정이 있으니 가볍게 돌아봅니다.", to: "新宿東宝ビル", m: "w" },
    { d: 14, w: "a", af: "b3", n: "알펜 도쿄 먼저 보기", s: "교엔에서 걸어서 12분입니다. 목요일은 11시에 엽니다. 16일에 여섯 명이 함께 가니 미리 보고 싶은 사람만 들릅니다.", to: "Alpen TOKYO 新宿本店", m: "w" },
    { d: 14, af: "e5", n: "알펜 도쿄", s: "돈키호테에서 걸어서 2분입니다. 평일도 밤 10시까지 엽니다. 여기서 다 사면 16일이 한가해집니다.", to: "Alpen TOKYO 新宿本店", m: "w" },
    { d: 15, af: "f3", n: "도쿄타워", s: "긴자 대신 갈 수 있습니다. 쓰키지에서 택시 12분, 시부야까지 16분입니다. 올라가지 않고 아래에서 사진만 찍어도 됩니다.", to: "東京タワー", m: "d" },
    { d: 15, af: "f8", n: "시부야 파르코", s: "교차로에서 걸어서 9분입니다. 닌텐도와 포켓몬 매장이 있어 아이들 선물을 사기 좋습니다.", to: "渋谷PARCO", m: "w" },
    { d: 15, af: "f9", n: "에비스 맥주 박물관", s: "에비스 요코초에서 걸어서 13분입니다. 들어가는 것은 무료이고 평일은 저녁 8시까지입니다. 들르려면 저녁을 한 시간 늦춥니다.", to: "YEBISU BREWERY TOKYO", m: "w" },
    { d: 16, af: "g2", n: "갓파바시 주방도구 거리", s: "아메요코에서 택시 6분입니다. 칼과 그릇, 캠핑에 쓸 조리도구를 봅니다.", to: "かっぱ橋道具街", m: "d" },
    { d: 16, af: "g3", n: "스카이트리", s: "아키하바라 대신 갈 수 있습니다. 우에노에서 택시 18분입니다. 전망대가 15일과 겹쳐 선택으로 뺐습니다.", to: "東京スカイツリー", m: "d" },
    { d: 16, af: "g5", n: "라쿠아 온천", s: "춥거나 피곤하면 여기서 몸을 녹입니다. 아키하바라에서 택시 9분, 알펜까지 22분입니다. 알펜 시간은 그만큼 줄어듭니다.", to: "東京ドーム天然温泉 Spa LaQua", m: "d" },
    { d: 16, af: "g5", n: "스모 1월 대회", s: "1월 10일부터 료고쿠 국기관에서 열리는 것으로 나옵니다. 아키하바라에서 택시 10분입니다. 표가 있어야 하고 토요일은 빨리 매진됩니다.", to: "両国国技館", m: "d" },
    { d: 16, af: "g9", n: "신주쿠 골든가이", s: "작은 술집이 모인 옛 골목입니다. 도호 빌딩에서 걸어서 7분입니다.", to: "新宿ゴールデン街", m: "w" },
    { d: 17, af: "h3", n: "공항 면세점과 기념품 가게", s: "비행기가 12시 55분이라 두 시간쯤 여유가 있습니다.", to: "", m: "w" }
  ];
  function nk(p) { return p === "alp" ? "kabu" : p; }
  function opts(id) { return OPT.filter(function (o) { return o.af === id && (!o.w || o.w === team() || tab === "plan"); }); }
  function optRow(o) { return '<li class="ox"><time></time><i class="pt"></i><div><h4>(' + o.n + ")</h4><p>" + o.s + "</p>" + (o.to ? '<div class="bt">' + ext(route(o.to, o.m), "현재 위치에서 길 찾기") + "</div>" : "") + "</div></li>"; }
  /* 이동마다 다른 안내: 첫 줄은 바로 보이고, 나머지는 단계로 */
  var TAXI_IN = "숙소나 가게 앞이면 GO 앱으로 부르고, 역이나 관광지면 택시 승강장에서 탑니다.";
  var HOW = {
    a3: ["공항 열차로 닛포리까지 간 뒤 JR로 갈아탑니다.", ["입국장을 나와 철도(Railways) 표지를 따라갑니다. 제3터미널에 내렸으면 무료 버스나 걸어서 15분쯤 가면 됩니다.", "공항 제2빌딩역 게이세이 창구에서 스카이라이너 표를 받습니다. 미리 산 표도 여기서 여권을 보이고 바꿉니다.", "스카이라이너를 탑니다. 지정석이니 표에 적힌 호차와 자리에 앉습니다.", "닛포리역에서 내립니다. 36~42분 걸립니다.", "JR 야마노테선(연두색), 이케부쿠로·신주쿠 방면으로 갈아탑니다. 교통카드를 찍거나 표를 따로 삽니다.", "신오쿠보역에서 내려 호텔까지 걸어서 2~3분입니다."]],
    c3: ["앉아서 가는 공항 열차입니다.", ["입국장을 나와 철도(Railways) 표지를 따라갑니다. 제3터미널에 내렸으면 무료 버스나 걸어서 15분쯤 가면 됩니다.", "공항 제2빌딩역 게이세이 창구에서 스카이라이너 표를 받습니다.", "지정석이니 표에 적힌 호차와 자리에 앉습니다.", "닛포리역에서 내립니다."]],
    c4: ["닛포리역 밖 택시 승강장에서 탑니다.", ["역 안의 택시(タクシー) 표지를 따라 나갑니다."]],
    b2: ["신주쿠 문(新宿門) 앞에서 내립니다.", ["호텔 앞에서 GO 앱으로 부릅니다."]], b4: ["점심 먹을 식당 근처에서 내립니다.", []],
    e2: ["남쪽 신주쿠역 방향으로 걸어갑니다.", []], e4: ["가부키초 쪽으로 길을 건너면 됩니다.", []], e6: ["22시부터 요금이 20% 오릅니다. 걸으면 15분입니다.", []], b8: ["호텔에서 짐을 찾아 평지로 걸어갑니다.", []],
    f1: ["시장 입구에서 내립니다. 점심에는 길이 붐빕니다.", []], f4: ["미유키도리를 따라 긴자 쪽으로 곧장 걷습니다.", []], f6: ["시부야 스크램블 스퀘어 건물 앞에서 내려 14층 입구로 갑니다.", []], f9: ["에비스 요코초 입구에서 내립니다.", []], f11: ["숙소 앞까지 탑니다.", []],
    g1: ["아메요코 시장 입구에서 내립니다.", []], g4: ["아키하바라역 전자상가 쪽(電気街口)에서 내립니다.", []], g6: ["신주쿠산초메점 말고 신주쿠역 동쪽의 본점입니다.", []], g8: ["야스쿠니 큰길을 건너 도호 빌딩(고질라 머리) 쪽으로 갑니다.", []], g10: ["밤길이라 큰길로 걷습니다.", []],
    h2: ["08:00에 기사님이 숙소 앞으로 옵니다.", ["예약 확인 메일을 켜 두고 이름을 맞춰 봅니다.", "큰 가방 여섯 개를 먼저 싣습니다.", "내릴 터미널을 항공권에서 확인해 기사님께 알려 줍니다.", "눈으로 길이 막히면 택시로 닛포리역까지 가서 스카이라이너를 탑니다."]]
  };
  function howTo(x) {
    var h = HOW[x.i] || ["", []], s = h[1].slice(), two = /2대/.test(x.m[0]);
    if (/택시/.test(x.m[0])) s = s.concat([TAXI_IN, two ? "한 대에 네 명까지라 두 대에 세 명씩 나눠 탑니다." : "세 명이 한 대에 탑니다.", "기사님께 보여 주기를 눌러 일본어 목적지를 보여 줍니다.", "뒷문은 기사님이 열고 닫습니다. 내릴 때 카드나 현금으로 냅니다."]);
    if (/걷기/.test(x.m[0])) s = s.concat(["현재 위치에서 길 찾기를 누르면 걷는 길이 나옵니다."]);
    return [h[0], s];
  }
  function dirTo(t, mode) { return route(t.home && !t.j ? t.at.join(",") : (t.j || t.at.join(",")) + (t.a ? " " + t.a : ""), mode); }
  function ext(h, t, c) { return '<a class="' + (c || "b") + '" target="_blank" rel="noopener" href="' + h + '">' + t + "</a>"; }
  function legBox(x) {
    var t = target(x), h = howTo(x), g = legOf(x.m);
    return '<div class="bx"><p class="ht">' + ic(g.k) + "<b>" + esc(x.m[0]) + " " + x.m[4] + "분</b></p><p>" + esc(t.n) + "까지" + (x.m[3] ? ", " + x.m[3] : "") + ". " + (x.m[6] ? esc(x.m[5]) : "돈은 들지 않습니다") + ".</p>" + (h[0] ? "<p>" + h[0] + "</p>" : "") +
      (h[1].length ? '<details class="stp2" data-k="' + x.i + '"><summary>타는 방법</summary><ol>' + h[1].map(function (y) { return "<li>" + y + "</li>"; }).join("") + "</ol></details>" : "") +
      '<div class="bt">' + ext(dirTo(t, x.m[7]), "현재 위치에서 길 찾기", "b main") + (x.m[7] === "d" ? btn("b", "driver", x.i, "기사님께 보여 주기") : "") + "</div></div>";
  }
  /* 식사 역: 정한 식당과 예약, 아니면 후보 */
  function mealBox(x) {
    var m = x.meal, f = live.fix[m] && foodOf(m, live.fix[m]), bk = live.done["rb" + m], pl = x.at || "shin", n = MEAL[m];
    if (f) return '<div class="bx rs"><p class="ht"><b>' + esc(f.n) + "</b></p><p>" + esc(f.c) + ", 평점 " + f.r + ". " + n[2] + ", " + n[3] + '명</p><p class="bk' + (bk ? " y" : "") + '">' + (bk ? "예약했습니다" : "아직 예약하지 않았습니다") + '</p><div class="bt">' + ext(route(f.j + " " + f.q, "walking"), "현재 위치에서 길 찾기", "b main") + (f.p ? '<a class="b" href="tel:' + f.p + '">전화</a>' : "") + ext(mapPlace(f), "사진과 리뷰") + btn("b", "say", m + ":" + f.i, "예약 문장") + btn("b", bk ? "undo" : "done", "rb" + m, bk ? "예약 표시 지우기" : "예약 끝냈습니다") + btn("b", "gomeal", m, "식당 바꾸기") + '<a class="b" href="#near-' + pl + '">근처 다른 식당</a></div></div>';
    var v = function (f) { return live.picks.filter(function (p) { return p.meal === m && p.place === f.i; }).length; }, c = FOOD[m].slice().sort(function (a, b) { return v(b) - v(a) || b.r - a.r; }).slice(0, 3);
    return '<div class="bx rs"><p class="ht"><b>생각해 둔 식당</b></p><ul class="cd">' + c.map(function (f) { return "<li>" + ext(mapPlace(f), esc(f.n), "a") + "<span>" + esc(f.c) + ", 평점 " + f.r + (v(f) ? ", " + v(f) + "명 고름" : "") + "</span></li>"; }).join("") + '</ul><div class="bt">' + btn("b main", "gomeal", m, "골라서 정하기") + '<a class="b" href="#near-' + pl + '">근처 다른 식당</a></div></div>';
  }
  function road(L, D, cur) {
    var open = {}; Array.prototype.forEach.call(document.querySelectorAll("details.stp2[open]"), function (d) { open[d.getAttribute("data-k")] = 1; });
    var h = '<ol class="rd">' + L.map(function (x) {
      var k = cur === x.i ? " on" : D && D[x.i] ? " off" : "";
      if (x.k === "move") return '<li class="lx' + k + '"><time>' + x.h + '</time><i class="pt"></i>' + legBox(x) + "</li>" + opts(x.i).map(optRow).join("");
      var p = x.at && PL[x.at], near = p && !x.meal && x.at !== "nrt" && x.k === "stop" ? (NEAR[nk(x.at)] ? nk(x.at) : "") : "";
      return '<li class="sx' + k + '"><time>' + x.h + '</time><i class="pt"></i><div><h4>' + esc(x.t) + "</h4>" + (x.y ? '<p class="yy">' + x.y + " 머뭅니다</p>" : "") + (x.s ? "<p>" + esc(x.s) + "</p>" : "") + (x.meal ? mealBox(x) : near ? '<div class="bt"><a class="b" href="#near-' + near + '">근처 식당 찾기</a></div>' : "") + "</div></li>" + opts(x.i).map(optRow).join("");
    }).join("") + "</ol>";
    return h.replace(/<details class="stp2" data-k="(\w+)"/g, function (a, i) { return open[i] ? a + " open" : a; });
  }

  /* 근처 식당: 장소별로 모아 둔 자료를 평점, 추천, 거리로 정렬 */
  var NEAR = {}, NEARBY = __NEAR__, NP = ["shin", "gyoen", "omo", "kabu", "tsu", "ginza", "sky1", "ebi", "ueno", "aki", "tree"], NN = { shin: "오쿠보 숙소", gyoen: "신주쿠 교엔", omo: "신주쿠 서쪽", kabu: "가부키초", tsu: "쓰키지", ginza: "긴자", aki: "아키하바라", sky1: "시부야", ebi: "에비스", ueno: "우에노", tree: "스카이트리" };
  var GN = { all: "전체", fish: "스시, 해산물", meat: "고기, 꼬치", noodle: "면", pub: "이자카야", etc: "그 밖" }, SO = { r: "평점순", k: "추천순", d: "거리순" }, nearAt = "", nSort = "r", nGen = "all", nAll = false;
  NP.forEach(function (p) { NEAR[p] = NEARBY[p].map(function (x, i) { return { i: x[0], n: x[1], j: x[1], c: x[2], g: x[3], r: x[4].toFixed(1), a: [x[5], x[6]], q: x[7], e: x[8], k: i, m: "", p: "", w: "" }; }); });
  function nearOf(id) { for (var i = 0; i < NP.length; i++) for (var j = 0; j < NEAR[NP[i]].length; j++) if (NEAR[NP[i]][j].i === id) return NEAR[NP[i]][j]; }
  function nearMeals(p) { return Object.keys(MEAL).filter(function (m) { var it = mealItem(m); return (it.at || "shin") === p && (MEAL[m][3] === 6 || team() === "a"); }); }
  function drawNear() {
    var p = nearAt, o = pos || PL[p][2], g = NEAR[p].filter(function (f) { return nGen === "all" || f.g === nGen; }).map(function (f) { return { f: f, d: dist(o, f.a) }; });
    g.sort(nSort === "d" ? function (a, b) { return a.d - b.d; } : nSort === "k" ? function (a, b) { return a.f.k - b.f.k; } : function (a, b) { return b.f.r - a.f.r || a.f.k - b.f.k; });
    var ms = nearMeals(p), show = nAll ? g : g.slice(0, 10), seg = function (act, cur, obj) { return Object.keys(obj).map(function (k) { return btn("b" + (cur === k ? " on" : ""), act, k, obj[k], ' aria-pressed="' + (cur === k) + '"'); }).join(""); };
    $("food").innerHTML = swap(1) + '<section class="lead"><h1>' + NN[p] + ' 근처 식당</h1></section><div class="pl" role="group" aria-label="장소">' + NP.map(function (x) { return '<a class="b' + (x === p ? " on" : "") + '"' + (x === p ? ' aria-current="true"' : "") + ' href="#near-' + x + '">' + NN[x] + "</a>"; }).join("") + '</div><div class="acts three" role="group" aria-label="정렬">' + seg("nsort", nSort, SO) + '</div><div class="pl" role="group" aria-label="음식">' + seg("ngen", nGen, GN) + "</div>" +
      '<div class="bt">' + btn("b", "loc", "", pos ? "내 위치로 재는 중" : "내 위치에서 재기") + ext("https://www.google.com/maps/search/" + encodeURIComponent({ fish: "寿司 海鮮", meat: "焼肉 焼き鳥", noodle: "ラーメン そば", pub: "居酒屋" }[nGen] || "レストラン") + "/@" + o.join(",") + ",17z?hl=ko", "지금 연 곳 지도로") + '</div><p class="hint">' + (pos ? "내 위치" : NN[p]) + "에서 잰 거리, 모두 " + g.length + "곳</p>" +
      (show.length ? '<ol class="nl">' + show.map(function (x, i) {
        var f = x.f, w = Math.max(1, Math.round(x.d * 1.3 / 70)), on = ms.filter(function (m) { return live.fix[m] === f.i; })[0];
        return '<li><img src="' + IMG + dish(f.c) + '" alt="" loading="lazy" width="300" height="300"><div><h3><span>' + (i + 1) + "</span>" + esc(f.n) + '</h3><p><b class="rt">' + f.r + "</b> " + esc(f.c) + '</p><p class="ds">' + (w > 40 ? far(x.d) : "걸어서 약 " + w + "분, " + far(x.d)) + (f.e ? ", 온라인 예약 가능" : "") + (+f.r >= 4.9 ? ". 평점이 아주 높으면 리뷰가 적을 수 있습니다" : "") + "</p>" + (on ? '<p class="bk y">' + MEAL[on][0] + "으로 정한 곳</p>" : "") + '</div><div class="bt">' + ext(route(f.n + " " + f.q, "walking"), "길 찾기", "b main") + ext(mapPlace(f), "리뷰와 사진") + (ms.length ? btn("b", "setnear", p + ":" + f.i, "여기로 정하기") : "") + "</div></li>";
      }).join("") + "</ol>" : '<p class="hint">이 종류의 식당은 모아 둔 곳이 없습니다. 구글 지도에서 찾아보세요.</p>') + (g.length > show.length ? btn("b wide", "nall", "", "나머지 " + (g.length - show.length) + "곳 더 보기") : "") +
      '<p class="fine">평점은 2027년 1월 2일 구글 지도 기준입니다. 추천순은 구글이 리뷰 수와 인기를 반영해 보여 준 순서입니다. 리뷰 수와 영업시간은 리뷰와 사진을 눌러 확인하세요. 사진은 음식 종류를 알려 주는 예시입니다.</p>';
    Array.prototype.forEach.call($("food").querySelectorAll(".pl .on"), function (b) { b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.offsetLeft - 60; });
  }
  function swap(n) { return '<div class="acts sw"><a class="b' + (n ? "" : " on") + '" href="#food">일정 식당</a><a class="b' + (n ? " on" : "") + '" href="#near-' + (nearAt || "shin") + '">근처에서 찾기</a></div>'; }
  function homeNote(id) { var t = live.set[id === "h13" ? "n13" : "n14"]; return (id === "h13" || id === "h14") && t ? '<ul class="note">' + t.split("\n").filter(Boolean).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }
  function stays() {
    var o = [["h13", "13일 호텔 (선발대 3명)", "체크인 20:45쯤, 체크아웃 10:00, 짐은 저녁 8시까지 보관"], ["h14", "14~17일 숙소 (여섯 명)", "체크인 16:00~22:00, 체크아웃 10:00, 오쿠보역 1분"]].filter(function (x) { return live.set[x[0]]; });
    return o.length ? '<h2 class="sec">예약한 숙소</h2><ul class="opt">' + o.map(function (x) { return "<li><b>" + x[1] + '</b><span lang="ja">' + esc(live.set[x[0]]) + "</span><span>" + x[2] + '</span><a href="' + mapPlace({ j: live.set[x[0]], q: "" }) + '" target="_blank" rel="noopener">지도에서 보기</a>' + homeNote(x[0]) + "</li>"; }).join("") + "</ul>" : "";
  }
  var planDay = 0;
  function drawPlan() {
    var sum = 0; DAYS.forEach(function (d) { d.l.forEach(function (x) { if (!x.w && x.m && /택시/.test(x.m[0])) sum += x.m[6]; }); });
    if (!planDay) planDay = realDay() || (team() === "a" ? 13 : 14);
    var was = $("plan").querySelector("details.st"), keepOpen = was && was.open;
    $("plan").innerHTML = '<section class="lead"><h1>4박 5일 한눈에</h1><p>날짜를 누르면 그날 일정으로 내려갑니다.</p></section>' + wide() + '<details class="st how"' + (keepOpen ? " open" : "") + "><summary>예약한 숙소 주소와 안내</summary><div>" + (stays() || "<p>아직 없습니다.</p>") + "</div></details>" + '<div class="days dsel" id="dsel" role="group" aria-label="날짜">' + DAYS.map(function (d) { return btn("b c" + d.d + (d.d === planDay ? " on" : ""), "jump", d.d, d.d + "일", ' aria-pressed="' + (d.d === planDay) + '"'); }).join("") + "</div>" + DAYS.filter(function (d) { return d.d === planDay; }).map(function (d) {
      var c = 0; d.l.forEach(function (x) { if (!x.w && x.m) c += x.m[6]; });
      var g = function (w, h) { var l = d.l.filter(function (x) { return (x.w || "") === w; }); return l.length ? (h ? "<h3>" + h + "</h3>" : "") + diagram(l) + '<h4 class="tlh">차례대로 가는 길</h4>' + road(l) : ""; };
      return '<section class="day c' + d.d + '" id="d' + d.d + '">' + band(d, "h2") + g("a", d.d === 14 ? "선발대 3명" : "") + g("b", "후발대 3명") + g("", d.d === 14 ? "오후 4시부터 여섯 명 함께" : "") + (c ? '<p class="sumc">여섯 명이 함께 타는 차비 약 ' + yen(c) + "</p>" : "") + "</section>";
    }).join("") + '<p class="fine">시내는 대부분 택시 두 대로 다닙니다. 시내 택시는 모두 약 ' + yen(Math.round(sum / 1000) * 1000) + "입니다. 요금은 2026년 요금표와 지도 거리로 어림한 것이라 길이 막히면 더 나옵니다.</p>" + credits();
  }
__MONEY__
  function draw() {
    if (tab === "money" && me && !keeper(me)) { tab = "today"; history.replaceState(null, "", location.pathname + location.search + "#today"); }
    $("tabMoney").hidden = !(key && keeper(me)); $("tabs").classList.toggle("five", !$("tabMoney").hidden);
    var free = tab === "prep" && !(key && !me); $("gate").hidden = free || (key && me); $("nokey").hidden = !!key; $("names").hidden = !key;
    ["today", "food", "plan", "money", "prep"].forEach(function (t) { $(t).hidden = t !== tab || (!free && !(key && me)); });
    $("me").textContent = me ? me : ""; $("me").hidden = !me || !key;
    Array.prototype.forEach.call(document.querySelectorAll(".tabs a"), function (a) { if (a.getAttribute("href") === "#" + tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (free) { drawRes(); drawTodo(); } if (key && me) { if (tab === "today") drawToday(); if (tab === "food") drawFood(); if (tab === "plan") drawPlan(); if (tab === "money") drawMoney(); }
  }
  function openDlg(h) { $("dlgIn").innerHTML = h; $("dlg").showModal(); }
  function find(id) { var r; DAYS.forEach(function (d) { d.l.forEach(function (x) { if (x.i === id) r = x; }); }); return r; }
  function locate() {
    if (watch) { navigator.geolocation.clearWatch(watch); watch = 0; pos = null; draw(); return; }
    if (!navigator.geolocation) { say("이 휴대폰에서는 위치를 쓸 수 없습니다", 1); return; }
    say("위치를 찾는 중입니다");
    var firstFix = true;
    watch = navigator.geolocation.watchPosition(function (p) { var n = [+p.coords.latitude.toFixed(5), +p.coords.longitude.toFixed(5)]; if (firstFix || dist(n, pos) > 80) { pos = n; if (firstFix) say(""); firstFix = false; draw(); } }, function (e) { if (firstFix) { navigator.geolocation.clearWatch(watch); watch = 0; say(e.code === 1 ? "위치 사용을 허용해 주세요. 휴대폰 설정에서 바꿀 수 있습니다" : "위치를 찾지 못했습니다. 잠시 뒤 다시 눌러 주세요", 1); } }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 15000 });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"); if (!b) return; var a = b.getAttribute("data-a"), v = b.getAttribute("data-v") || "", s = v.split(":");
    if (moneyClick(a, v, b)) return;
    if (a === "name") { if (v !== me) { token = ""; store("tl.tk", null); } me = v; mon = null; form = null; $("money").innerHTML = ""; store("tl.me", v); draw(); sync(); window.scrollTo(0, 0); }
    else if (a === "who") { me = ""; token = ""; store("tl.tk", null); mon = null; form = null; $("money").innerHTML = ""; draw(); window.scrollTo(0, 0); }
    else if (a === "done" || a === "undo") act(a, v);
    else if (a === "pick" || a === "fix" || a === "unfix") act(a, s[0], s[1]);
    else if (a === "nsort") { nSort = v; var y1 = window.scrollY; draw(); window.scrollTo(0, y1); }
    else if (a === "ngen") { nGen = v; nAll = false; var y2 = window.scrollY; draw(); window.scrollTo(0, y2); }
    else if (a === "nall") { nAll = true; var y3 = window.scrollY; draw(); window.scrollTo(0, y3); }
    else if (a === "gomeal") { pick = v; location.hash = "food"; if (tab === "food") { nearAt = ""; draw(); window.scrollTo(0, 0); } }
    else if (a === "setnear") { var nf = nearOf(s[1]); openDlg("<h2>" + esc(nf.n) + "</h2><p>어느 끼니로 정할까요? 여섯 명 화면에 함께 바뀝니다.</p>" + nearMeals(s[0]).map(function (m) { return btn("go", "fixnear", m + ":" + s[1], MEAL[m][0] + "으로 정하기"); }).join("")); }
    else if (a === "fixnear") { $("dlg").close(); act("fix", s[0], s[1]); }
    else if (a === "jump") { e.preventDefault(); planDay = +v; draw(); $("dsel").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    else if (a === "todo") act("pick", "todo", v);
    else if (a === "cp") { navigator.clipboard.writeText(v).then(function () { say("복사했습니다: " + v); setTimeout(function () { say(""); }, 2000); }, function () { say("글을 길게 눌러 복사해 주세요", 1); }); }
    else if (a === "meal") { pick = v; draw(); }
    else if (a === "view") { view = +v; mock = {}; draw(); window.scrollTo(0, 0); }
    else if (a === "loc") locate();
    else if (a === "close") $("dlg").close();
    else if (a === "driver") { var t = target(find(v)); openDlg(t.home && !t.j ? "<p>숙소 주소가 아직 들어 있지 않습니다. 관리자가 숙소를 예약한 뒤 넣으면 여기에 일본어로 나옵니다.</p>" : '<p lang="ja" class="jp">' + esc(t.j) + '</p><p lang="ja" class="jp2">' + esc(t.a) + '</p><p lang="ja" class="jp2">ここまでお願いします。</p><p>뜻: ' + esc(t.n) + "까지 부탁합니다.</p>"); }
    else if (a === "say") {
      var m = MEAL[s[0]], f = foodOf(s[0], s[1]), n = m[3], txt = "1月" + m[1] + "日(" + WDAY[m[1]] + ") " + m[2].replace(":", "時").replace("時00", "時") + (/:00$/.test(m[2]) ? "" : "分") + "に、大人" + n + "名で予約をお願いできますでしょうか。韓国からの旅行者です。よろしくお願いいたします。";
      openDlg("<h2>" + esc(f.n) + ' 예약 문장</h2><p lang="ja" class="jt" id="jt">' + txt + "</p><p>1월 " + m[1] + "일 " + m[2] + ", 어른 " + n + "명 예약을 부탁드립니다. 한국에서 온 여행자입니다.</p>" + btn("go", "copy", "", "일본어 문장 복사") + '<h2>전화로 말할 때</h2><p>"요야쿠 오네가이시마스. ' + (n === 6 ? "로쿠메이" : "산메이") + '데스." (예약 부탁합니다. ' + n + "명입니다.)</p><p>일본어로만 받는 가게가 많습니다. 온라인 예약이 있으면 그쪽이 쉽습니다.</p>" + (f.p ? '<a class="b" href="tel:' + f.p + '">' + f.p + " 전화하기</a>" : ""));
    }
    else if (a === "copy") { navigator.clipboard.writeText($("jt").textContent).then(function () { b.textContent = "복사했습니다"; }, function () { b.textContent = "글을 길게 눌러 복사해 주세요"; }); }
    else if (a === "copypass") { navigator.clipboard.writeText($("passText").innerText).then(function () { b.textContent = "복사했습니다"; }, function () { b.textContent = "글을 길게 눌러 복사해 주세요"; }); }
  });
  $("names").innerHTML = NAMES.map(function (n) { return btn("b", "name", n, n); }).join("");

  function initAdmin() {
    $("admin").hidden = false; $("tabs").hidden = true; var code = "";
    function put(j) { ["notice", "h13", "h14", "n13", "n14"].forEach(function (k) { $("s_" + k).value = j.set[k] || ""; }); $("adl").hidden = true; $("adb").hidden = false; $("s_pin").value = ""; adminMoney(j.money || []); $("s_rate").value = j.set.rate || 849.44; }
    function run(a, x) { $("adm").textContent = "처리 중입니다"; return api("/api/admin", Object.assign({ code: code, action: a }, x)).then(function (j) { put(j); $("adm").textContent = a === "get" ? "" : "저장했습니다"; }).catch(function (e) { $("adm").textContent = e.message; }); }
    $("adg").addEventListener("click", function () { code = $("adc").value.trim(); run("get"); });
    $("ads").addEventListener("click", function () { run("save", { set: { notice: $("s_notice").value, h13: $("s_h13").value, h14: $("s_h14").value, n13: $("s_n13").value, n14: $("s_n14").value, rate: $("s_rate").value } }); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pin]"), function (b) { b.addEventListener("click", function () { run("pin", { name: b.getAttribute("data-pin"), pin: $("s_pin").value.trim() }); }); });
    var sure = false; $("adr").addEventListener("click", function () { if (!sure) { sure = true; this.textContent = "정말 지우기"; return; } sure = false; this.textContent = "진행 기록과 식당 투표 지우기"; run("reset"); });
  }
  function go() { var h = location.hash.slice(1); var nr = /^near-(\w+)$/.exec(h); nearAt = nr && NEAR[nr[1]] ? nr[1] : ""; if (nr) { nAll = false; h = "food"; } tab = /^(today|food|plan|money|prep)$/.test(h) ? h : h === "pass" || h === "app" ? "prep" : (location.pathname === "/prep" ? "prep" : "today"); draw(); if (h === "pass" || h === "app") $(h).scrollIntoView(); else window.scrollTo(0, 0); }
  if (location.pathname === "/admin") initAdmin();
  else { moneyInit(); window.addEventListener("hashchange", go); document.addEventListener("visibilitychange", sync); go(); sync(); setInterval(sync, 15000); }
})();
