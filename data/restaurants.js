// DriveOne Matzip — Restaurant Data
// 3 areas: mapo / gongdeok / yeouido
// 4 cuisines: korean / japanese / western / chinese
// 4 moods: meal / date / vibe / room

const RESTAURANTS = [

  // ==================== 마포역 ====================
  // 한식
  { id:1,  area:"mapo", cuisine:"korean",   moods:["meal","room"],       name:"마포갈매기",        address:"서울 마포구 마포대로 72",        lat:37.5442, lng:126.9516, menu:"갈매기살·삼겹살", price:"₩₩",  rating:4.5, desc:"두꺼운 갈매기살로 유명한 연탄구이 전문점" },
  { id:2,  area:"mapo", cuisine:"korean",   moods:["meal"],              name:"마포옛날순대국",     address:"서울 마포구 마포대로 69",        lat:37.5437, lng:126.9512, menu:"순대국·수육",     price:"₩",   rating:4.3, desc:"30년 전통 진한 국물의 순대국밥" },
  { id:3,  area:"mapo", cuisine:"korean",   moods:["meal","room"],       name:"공덕리 한정식",      address:"서울 마포구 백범로 31",          lat:37.5450, lng:126.9520, menu:"한정식 코스",     price:"₩₩₩",rating:4.6, desc:"계절 재료로 구성한 격조 있는 한정식" },
  { id:4,  area:"mapo", cuisine:"korean",   moods:["vibe","date"],       name:"마포 고깃집골목",    address:"서울 마포구 도화길 22",          lat:37.5440, lng:126.9508, menu:"차돌박이·꽃살",   price:"₩₩",  rating:4.4, desc:"마포 대표 고깃집 골목 분위기 맛집" },
  { id:5,  area:"mapo", cuisine:"korean",   moods:["meal"],              name:"마포추어탕",         address:"서울 마포구 마포대로 55",        lat:37.5435, lng:126.9510, menu:"추어탕·도리뱅뱅이",price:"₩",  rating:4.2, desc:"얼큰한 미꾸라지 추어탕 전문" },
  { id:6,  area:"mapo", cuisine:"korean",   moods:["date","vibe"],       name:"어반다이닝마포",     address:"서울 마포구 토정로 3",           lat:37.5448, lng:126.9525, menu:"한우·해물코스",   price:"₩₩₩",rating:4.7, desc:"한강 전망 루프탑이 있는 파인다이닝" },
  { id:7,  area:"mapo", cuisine:"korean",   moods:["meal","room"],       name:"마포족발",          address:"서울 마포구 마포대로 61",        lat:37.5438, lng:126.9514, menu:"족발·보쌈",       price:"₩₩",  rating:4.4, desc:"마포역 대표 족발 맛집, 룸 예약 가능" },
  { id:8,  area:"mapo", cuisine:"korean",   moods:["meal"],              name:"청춘식당",          address:"서울 마포구 도화길 18",          lat:37.5443, lng:126.9506, menu:"제육볶음·된장찌개",price:"₩",  rating:4.1, desc:"정직한 가격의 집밥 느낌 백반" },
  { id:9,  area:"mapo", cuisine:"korean",   moods:["vibe","room"],       name:"마포포차",          address:"서울 마포구 마포대로 78",        lat:37.5444, lng:126.9518, menu:"해물파전·막걸리",  price:"₩₩",  rating:4.3, desc:"전통 포차 분위기의 해물요리 전문점" },
  { id:10, area:"mapo", cuisine:"korean",   moods:["date"],              name:"봄날 한식다이닝",   address:"서울 마포구 백범로 27",          lat:37.5452, lng:126.9522, menu:"산나물비빔밥·구이",price:"₩₩",  rating:4.5, desc:"깔끔하고 세련된 분위기의 현대 한식" },

  // 일식
  { id:11, area:"mapo", cuisine:"japanese", moods:["date","vibe"],       name:"스시마포",          address:"서울 마포구 도화길 25",          lat:37.5446, lng:126.9503, menu:"오마카세·초밥",    price:"₩₩₩",rating:4.8, desc:"마포 숨은 스시 오마카세 명소" },
  { id:12, area:"mapo", cuisine:"japanese", moods:["meal"],              name:"마포라멘",          address:"서울 마포구 마포대로 59",        lat:37.5436, lng:126.9513, menu:"돈코츠라멘·교자",  price:"₩₩",  rating:4.4, desc:"진한 돈코츠 베이스의 일본식 라멘" },
  { id:13, area:"mapo", cuisine:"japanese", moods:["meal","room"],       name:"아자부 마포점",     address:"서울 마포구 마포대로 67",        lat:37.5439, lng:126.9515, menu:"가이세키·사케",    price:"₩₩₩",rating:4.6, desc:"정통 일본 가이세키 요리, 룸 보유" },
  { id:14, area:"mapo", cuisine:"japanese", moods:["meal"],              name:"이자카야 도화",     address:"서울 마포구 도화길 30",          lat:37.5447, lng:126.9502, menu:"야키토리·하이볼",  price:"₩₩",  rating:4.3, desc:"퇴근 후 한 잔하기 좋은 이자카야" },
  { id:15, area:"mapo", cuisine:"japanese", moods:["date"],              name:"사시미 하나",       address:"서울 마포구 토정로 7",           lat:37.5450, lng:126.9527, menu:"회·사시미",       price:"₩₩₩",rating:4.7, desc:"신선한 제철 생선 사시미 전문" },

  // 양식
  { id:16, area:"mapo", cuisine:"western",  moods:["date","vibe"],       name:"르 마포",           address:"서울 마포구 마포대로 80",        lat:37.5445, lng:126.9519, menu:"파스타·스테이크",  price:"₩₩₩",rating:4.6, desc:"브런치와 디너 모두 좋은 프렌치 레스토랑" },
  { id:17, area:"mapo", cuisine:"western",  moods:["meal"],              name:"마포 피자공장",     address:"서울 마포구 백범로 23",          lat:37.5453, lng:126.9521, menu:"나폴리탄피자",     price:"₩₩",  rating:4.3, desc:"화덕에 굽는 정통 나폴리탄 피자" },
  { id:18, area:"mapo", cuisine:"western",  moods:["vibe","room"],       name:"더 그릴 마포",      address:"서울 마포구 도화길 14",          lat:37.5442, lng:126.9504, menu:"드라이에이징 스테이크",price:"₩₩₩",rating:4.7, desc:"숙성 소고기 전문 그릴 레스토랑, 룸 가능" },
  { id:19, area:"mapo", cuisine:"western",  moods:["date"],              name:"아틀리에 다이닝",   address:"서울 마포구 마포대로 74",        lat:37.5443, lng:126.9517, menu:"코스 파인다이닝",  price:"₩₩₩",rating:4.8, desc:"갤러리 같은 공간의 모던 유러피안" },
  { id:20, area:"mapo", cuisine:"western",  moods:["meal"],              name:"샌드위치 마포",     address:"서울 마포구 마포대로 53",        lat:37.5434, lng:126.9509, menu:"수제버거·샌드위치", price:"₩",  rating:4.2, desc:"점심에 가볍게 즐기는 수제버거" },

  // 중식
  { id:21, area:"mapo", cuisine:"chinese",  moods:["meal","room"],       name:"마포루",            address:"서울 마포구 마포대로 63",        lat:37.5437, lng:126.9515, menu:"짜장·짬뽕",       price:"₩₩",  rating:4.4, desc:"마포 대표 중화요리 전문점, 룸 예약 가능" },
  { id:22, area:"mapo", cuisine:"chinese",  moods:["meal"],              name:"사천성 마포",       address:"서울 마포구 도화길 12",          lat:37.5441, lng:126.9505, menu:"마라탕·훠궈",      price:"₩₩",  rating:4.3, desc:"얼얼한 마라 향이 매력적인 사천 요리" },
  { id:23, area:"mapo", cuisine:"chinese",  moods:["vibe","room"],       name:"베이징가든",        address:"서울 마포구 백범로 19",          lat:37.5455, lng:126.9520, menu:"베이징덕·딤섬",    price:"₩₩₩",rating:4.5, desc:"정통 베이징 오리구이, 프라이빗 룸 완비" },
  { id:24, area:"mapo", cuisine:"chinese",  moods:["date"],              name:"차이나팰리스",      address:"서울 마포구 마포대로 71",        lat:37.5441, lng:126.9516, menu:"광동 코스요리",     price:"₩₩₩",rating:4.6, desc:"세련된 인테리어의 광동식 파인다이닝" },
  { id:25, area:"mapo", cuisine:"chinese",  moods:["meal"],              name:"교자 마포",         address:"서울 마포구 토정로 5",           lat:37.5449, lng:126.9526, menu:"군만두·물만두",    price:"₩",   rating:4.1, desc:"손으로 빚는 만두 전문점" },

  // ==================== 공덕역 ====================
  // 한식
  { id:26, area:"gongdeok", cuisine:"korean",   moods:["meal"],          name:"공덕시장 순대타운", address:"서울 마포구 백범로 85",          lat:37.5477, lng:126.9519, menu:"순대·떡볶이",      price:"₩",   rating:4.2, desc:"공덕시장 골목의 인기 분식 순대국" },
  { id:27, area:"gongdeok", cuisine:"korean",   moods:["meal","room"],   name:"공덕갈비",          address:"서울 마포구 마포대로 130",       lat:37.5482, lng:126.9526, menu:"양념갈비·생갈비",  price:"₩₩",  rating:4.5, desc:"참숯 화로에 굽는 특제 양념갈비" },
  { id:28, area:"gongdeok", cuisine:"korean",   moods:["date","vibe"],   name:"공덕 한옥식당",     address:"서울 마포구 신공덕로 9",         lat:37.5470, lng:126.9510, menu:"코스 한정식",      price:"₩₩₩",rating:4.7, desc:"한옥 개조 공간의 프리미엄 한정식" },
  { id:29, area:"gongdeok", cuisine:"korean",   moods:["meal"],          name:"효자손 설렁탕",     address:"서울 마포구 백범로 91",          lat:37.5480, lng:126.9522, menu:"설렁탕·도가니탕",  price:"₩",   rating:4.3, desc:"24시간 우려낸 진한 사골 설렁탕" },
  { id:30, area:"gongdeok", cuisine:"korean",   moods:["room"],          name:"공덕 삼겹살 명가",  address:"서울 마포구 마포대로 128",       lat:37.5480, lng:126.9524, menu:"삼겹살·목살",      price:"₩₩",  rating:4.3, desc:"공덕역 인근 삼겹살 맛집, 룸 가능" },
  { id:31, area:"gongdeok", cuisine:"korean",   moods:["vibe"],          name:"공덕동막걸리",      address:"서울 마포구 신공덕로 12",        lat:37.5472, lng:126.9512, menu:"막걸리·전·고기",   price:"₩₩",  rating:4.4, desc:"와글와글한 분위기의 전통 막걸리 주점" },
  { id:32, area:"gongdeok", cuisine:"korean",   moods:["meal"],          name:"공덕 냉면옥",       address:"서울 마포구 백범로 87",          lat:37.5478, lng:126.9520, menu:"물냉면·비빔냉면",  price:"₩₩",  rating:4.4, desc:"맑고 시원한 육수의 평양식 물냉면" },
  { id:33, area:"gongdeok", cuisine:"korean",   moods:["date"],          name:"모란식당",          address:"서울 마포구 마포대로 133",       lat:37.5484, lng:126.9527, menu:"낙지볶음·해물탕",  price:"₩₩",  rating:4.5, desc:"싱싱한 낙지와 해산물 요리 전문점" },
  { id:34, area:"gongdeok", cuisine:"korean",   moods:["meal","room"],   name:"공덕 해장국거리",   address:"서울 마포구 신공덕로 5",         lat:37.5468, lng:126.9508, menu:"뼈해장국·선지국",  price:"₩",   rating:4.2, desc:"공덕역 해장국 골목 원조 맛집" },
  { id:35, area:"gongdeok", cuisine:"korean",   moods:["vibe","room"],   name:"공덕통 주막",       address:"서울 마포구 마포대로 126",       lat:37.5479, lng:126.9523, menu:"두루치기·묵무침",  price:"₩₩",  rating:4.3, desc:"정겨운 주막 분위기, 룸과 홀 모두 가능" },

  // 일식
  { id:36, area:"gongdeok", cuisine:"japanese", moods:["date","vibe"],   name:"사쿠라정",          address:"서울 마포구 백범로 95",          lat:37.5482, lng:126.9524, menu:"스시·사케",        price:"₩₩₩",rating:4.6, desc:"도쿄 스타일의 정통 카이센동·스시" },
  { id:37, area:"gongdeok", cuisine:"japanese", moods:["meal"],          name:"공덕 라멘",         address:"서울 마포구 마포대로 135",       lat:37.5485, lng:126.9528, menu:"라멘·차슈동",      price:"₩₩",  rating:4.4, desc:"12시간 우린 사골 돈코츠 라멘" },
  { id:38, area:"gongdeok", cuisine:"japanese", moods:["date","room"],   name:"긴자 공덕",         address:"서울 마포구 신공덕로 15",        lat:37.5474, lng:126.9514, menu:"철판요리·스테이크", price:"₩₩₩",rating:4.7, desc:"눈 앞에서 조리하는 라이브 철판 요리" },
  { id:39, area:"gongdeok", cuisine:"japanese", moods:["meal"],          name:"우동야",            address:"서울 마포구 백범로 89",          lat:37.5479, lng:126.9521, menu:"가케우동·튀김",    price:"₩",   rating:4.3, desc:"수타 면발의 쫄깃한 우동 전문점" },
  { id:40, area:"gongdeok", cuisine:"japanese", moods:["vibe"],          name:"야키니쿠 공덕",     address:"서울 마포구 마포대로 131",       lat:37.5483, lng:126.9526, menu:"와규·호르몬",      price:"₩₩₩",rating:4.5, desc:"프리미엄 와규와 다양한 부위 야키니쿠" },

  // 양식
  { id:41, area:"gongdeok", cuisine:"western",  moods:["date"],          name:"그레이스 다이닝",   address:"서울 마포구 백범로 97",          lat:37.5483, lng:126.9525, menu:"파인다이닝 코스",  price:"₩₩₩",rating:4.8, desc:"감각적인 공간의 컨템퍼러리 유러피안" },
  { id:42, area:"gongdeok", cuisine:"western",  moods:["meal"],          name:"공덕 브런치카페",   address:"서울 마포구 신공덕로 8",         lat:37.5471, lng:126.9511, menu:"에그베네딕트·샐러드",price:"₩₩", rating:4.3, desc:"주말 브런치 명소, 아늑한 공간" },
  { id:43, area:"gongdeok", cuisine:"western",  moods:["vibe","room"],   name:"더 스테이크하우스", address:"서울 마포구 마포대로 137",       lat:37.5486, lng:126.9529, menu:"숙성 스테이크",    price:"₩₩₩",rating:4.6, desc:"웨이건드라이 에이징 전문 스테이크하우스, 룸" },
  { id:44, area:"gongdeok", cuisine:"western",  moods:["meal"],          name:"파스타 공덕",       address:"서울 마포구 백범로 83",          lat:37.5476, lng:126.9518, menu:"까르보나라·봉골레", price:"₩₩",  rating:4.3, desc:"이탈리아 정통 레시피 파스타" },
  { id:45, area:"gongdeok", cuisine:"western",  moods:["date"],          name:"와인비스트로 공덕", address:"서울 마포구 신공덕로 18",        lat:37.5476, lng:126.9516, menu:"와인·안주 코스",   price:"₩₩₩",rating:4.5, desc:"와인 셀렉션과 페어링 안주가 훌륭한 비스트로" },

  // 중식
  { id:46, area:"gongdeok", cuisine:"chinese",  moods:["meal"],          name:"공덕 차이나",       address:"서울 마포구 마포대로 125",       lat:37.5478, lng:126.9522, menu:"짬뽕·탕수육",     price:"₩₩",  rating:4.3, desc:"바삭한 탕수육과 얼큰한 해물짬뽕" },
  { id:47, area:"gongdeok", cuisine:"chinese",  moods:["date","room"],   name:"상하이가든 공덕",   address:"서울 마포구 백범로 99",          lat:37.5484, lng:126.9526, menu:"상하이 코스요리",  price:"₩₩₩",rating:4.6, desc:"정통 상하이 요리, 룸 예약 필수" },
  { id:48, area:"gongdeok", cuisine:"chinese",  moods:["meal"],          name:"마라샹궈 공덕",     address:"서울 마포구 신공덕로 11",        lat:37.5473, lng:126.9513, menu:"마라샹궈·마라탕",  price:"₩₩",  rating:4.4, desc:"직접 재료 고르는 마라샹궈 전문" },
  { id:49, area:"gongdeok", cuisine:"chinese",  moods:["vibe"],          name:"홍콩야시장",        address:"서울 마포구 마포대로 127",       lat:37.5480, lng:126.9523, menu:"딤섬·완탕면",     price:"₩₩",  rating:4.4, desc:"홍콩 야시장 분위기의 딤섬 전문점" },
  { id:50, area:"gongdeok", cuisine:"chinese",  moods:["meal","room"],   name:"대동루 공덕",       address:"서울 마포구 백범로 93",          lat:37.5481, lng:126.9523, menu:"북경식 코스",      price:"₩₩₩",rating:4.5, desc:"중화 코스 요리 전문, 룸 완비" },

  // ==================== 여의도 ====================
  // 한식
  { id:51, area:"yeouido", cuisine:"korean",   moods:["meal","room"],    name:"여의도 한정식",     address:"서울 영등포구 여의대로 14",       lat:37.5219, lng:126.9243, menu:"특선 한정식",      price:"₩₩₩",rating:4.6, desc:"여의도 비즈니스 미팅에 최적, 룸 보유" },
  { id:52, area:"yeouido", cuisine:"korean",   moods:["meal"],           name:"여의도 갈비",       address:"서울 영등포구 국제금융로 14",     lat:37.5224, lng:126.9237, menu:"LA갈비·구이",      price:"₩₩",  rating:4.4, desc:"직장인들에게 사랑받는 여의도 갈비 맛집" },
  { id:53, area:"yeouido", cuisine:"korean",   moods:["vibe","date"],    name:"한강뷰 레스토랑",   address:"서울 영등포구 여의대로 18",       lat:37.5222, lng:126.9248, menu:"한우·와인",        price:"₩₩₩",rating:4.8, desc:"한강 야경이 보이는 루프탑 한우 다이닝" },
  { id:54, area:"yeouido", cuisine:"korean",   moods:["meal"],           name:"여의도 참치",       address:"서울 영등포구 여의나루로 7",      lat:37.5215, lng:126.9230, menu:"참치회·매운탕",    price:"₩₩₩",rating:4.7, desc:"신선한 대형 참치 전문점" },
  { id:55, area:"yeouido", cuisine:"korean",   moods:["room","meal"],    name:"고궁 여의도점",     address:"서울 영등포구 국제금융로 16",     lat:37.5225, lng:126.9239, menu:"돼지갈비·냉면",    price:"₩₩",  rating:4.5, desc:"여의도 인기 돼지갈비, 넓은 룸" },
  { id:56, area:"yeouido", cuisine:"korean",   moods:["meal"],           name:"여의도 칼국수",     address:"서울 영등포구 여의대로 10",       lat:37.5217, lng:126.9240, menu:"바지락칼국수·만두",price:"₩",   rating:4.3, desc:"진한 조개 육수의 손칼국수" },
  { id:57, area:"yeouido", cuisine:"korean",   moods:["date","vibe"],    name:"섬 다이닝",         address:"서울 영등포구 여의나루로 10",     lat:37.5213, lng:126.9227, menu:"한강뷰 오마카세", price:"₩₩₩",rating:4.9, desc:"여의도 섬 내 한강뷰 프라이빗 다이닝" },
  { id:58, area:"yeouido", cuisine:"korean",   moods:["vibe"],           name:"여의도 포장마차",   address:"서울 영등포구 여의대로 6",        lat:37.5213, lng:126.9238, menu:"오뎅·순대·떡볶이", price:"₩",   rating:4.2, desc:"한강변 감성 포장마차 거리" },
  { id:59, area:"yeouido", cuisine:"korean",   moods:["meal","room"],    name:"부촌 여의도",       address:"서울 영등포구 국제금융로 10",     lat:37.5221, lng:126.9234, menu:"한우 구이 코스",   price:"₩₩₩",rating:4.7, desc:"한우 프리미엄 구이, 프라이빗 룸 완비" },
  { id:60, area:"yeouido", cuisine:"korean",   moods:["meal"],           name:"여의도 쌈밥",       address:"서울 영등포구 여의나루로 3",      lat:37.5211, lng:126.9225, menu:"쌈밥 정식",        price:"₩₩",  rating:4.3, desc:"다양한 쌈 채소와 정갈한 반찬" },

  // 일식
  { id:61, area:"yeouido", cuisine:"japanese", moods:["date","room"],    name:"스시 여의도",       address:"서울 영등포구 여의대로 20",       lat:37.5223, lng:126.9250, menu:"오마카세·스시",    price:"₩₩₩",rating:4.8, desc:"여의도 오마카세 1위, 룸 예약 필수" },
  { id:62, area:"yeouido", cuisine:"japanese", moods:["meal"],           name:"쇼군 여의도점",     address:"서울 영등포구 국제금융로 18",     lat:37.5226, lng:126.9241, menu:"덴푸라·우동",      price:"₩₩",  rating:4.4, desc:"바삭한 튀김 덴푸라와 쫄깃한 우동" },
  { id:63, area:"yeouido", cuisine:"japanese", moods:["vibe","room"],    name:"이자카야 여의",     address:"서울 영등포구 여의나루로 12",     lat:37.5216, lng:126.9229, menu:"야키토리·사케",    price:"₩₩",  rating:4.5, desc:"퇴근 후 회식에 딱 좋은 이자카야, 룸" },
  { id:64, area:"yeouido", cuisine:"japanese", moods:["meal"],           name:"돈부리 여의도",     address:"서울 영등포구 여의대로 8",        lat:37.5214, lng:126.9239, menu:"카츠동·규동",      price:"₩₩",  rating:4.3, desc:"푸짐한 돈카츠와 규동 전문" },
  { id:65, area:"yeouido", cuisine:"japanese", moods:["date"],           name:"나카무라 여의도",   address:"서울 영등포구 국제금융로 12",     lat:37.5222, lng:126.9235, menu:"일본 코스요리",    price:"₩₩₩",rating:4.7, desc:"정통 일본 회석 코스 요리" },
  { id:66, area:"yeouido", cuisine:"japanese", moods:["meal"],           name:"여의도 라멘바",     address:"서울 영등포구 여의나루로 5",      lat:37.5212, lng:126.9226, menu:"미소라멘·츠케멘",  price:"₩₩",  rating:4.4, desc:"농후한 미소 베이스의 홋카이도 라멘" },

  // 양식
  { id:67, area:"yeouido", cuisine:"western",  moods:["date","vibe"],    name:"더 테라스 여의도",  address:"서울 영등포구 여의대로 22",       lat:37.5224, lng:126.9252, menu:"한강뷰 파인다이닝",price:"₩₩₩",rating:4.9, desc:"한강 뷰 루프탑의 컨템퍼러리 파인다이닝" },
  { id:68, area:"yeouido", cuisine:"western",  moods:["meal"],           name:"IFC 브라세리",      address:"서울 영등포구 국제금융로 20",     lat:37.5227, lng:126.9243, menu:"브런치·비스텍",    price:"₩₩₩",rating:4.5, desc:"IFC몰 내 세련된 올데이 다이닝" },
  { id:69, area:"yeouido", cuisine:"western",  moods:["meal"],           name:"파이브가이즈 IFC",  address:"서울 영등포구 국제금융로 20",     lat:37.5227, lng:126.9243, menu:"수제버거·쉐이크",  price:"₩₩",  rating:4.4, desc:"미국 감성 수제버거 인기 체인" },
  { id:70, area:"yeouido", cuisine:"western",  moods:["room","date"],    name:"시에나 여의도",     address:"서울 영등포구 여의대로 16",       lat:37.5220, lng:126.9245, menu:"이탈리안 코스",    price:"₩₩₩",rating:4.6, desc:"프라이빗 룸이 있는 이탈리안 파인다이닝" },
  { id:71, area:"yeouido", cuisine:"western",  moods:["vibe"],           name:"해가 지는 비스트로", address:"서울 영등포구 여의나루로 8",     lat:37.5214, lng:126.9228, menu:"타파스·와인",      price:"₩₩",  rating:4.5, desc:"한강 노을 맛집, 스페인식 타파스와 와인" },
  { id:72, area:"yeouido", cuisine:"western",  moods:["meal"],           name:"베이커리 카페 63",  address:"서울 영등포구 63로 50",          lat:37.5199, lng:126.9401, menu:"샌드위치·커피",    price:"₩₩",  rating:4.2, desc:"63빌딩 내 뷰 맛집 베이커리 카페" },

  // 중식
  { id:73, area:"yeouido", cuisine:"chinese",  moods:["meal","room"],    name:"여의도 팔보채",     address:"서울 영등포구 국제금융로 8",      lat:37.5220, lng:126.9233, menu:"팔보채·북경오리",  price:"₩₩₩",rating:4.6, desc:"고급 중화 코스, 비즈니스 룸 완비" },
  { id:74, area:"yeouido", cuisine:"chinese",  moods:["meal"],           name:"중화반점 여의도",   address:"서울 영등포구 여의대로 12",       lat:37.5218, lng:126.9242, menu:"짜장면·짬뽕",     price:"₩",   rating:4.2, desc:"직장인 점심 단골 중화반점" },
  { id:75, area:"yeouido", cuisine:"chinese",  moods:["date","room"],    name:"홍루이진 여의도",   address:"서울 영등포구 국제금융로 22",     lat:37.5228, lng:126.9245, menu:"사천 코스요리",    price:"₩₩₩",rating:4.7, desc:"서울 대표 사천 파인다이닝, 룸 예약" },
  { id:76, area:"yeouido", cuisine:"chinese",  moods:["vibe"],           name:"상하이 탄 여의도",  address:"서울 영등포구 여의나루로 15",     lat:37.5218, lng:126.9231, menu:"딤섬·상하이 요리", price:"₩₩",  rating:4.4, desc:"모던 상하이 분위기, 주말 딤섬 브런치" },
  { id:77, area:"yeouido", cuisine:"chinese",  moods:["meal"],           name:"훠궈 여의도",       address:"서울 영등포구 여의대로 4",        lat:37.5212, lng:126.9237, menu:"샤브샤브·훠궈",   price:"₩₩",  rating:4.3, desc:"맑고 얼큰한 2가지 육수의 훠궈 전문" },

  // ===== 추가 데이터 (전 지역 균형) =====
  { id:78,  area:"mapo",    cuisine:"korean",   moods:["vibe","date"],   name:"노을 한식바",       address:"서울 마포구 마포대로 85",        lat:37.5446, lng:126.9520, menu:"한식 안주·막걸리",  price:"₩₩",  rating:4.5, desc:"모던 한식 안주와 자연주 전문 바" },
  { id:79,  area:"mapo",    cuisine:"western",  moods:["meal","vibe"],   name:"마포 와인바",       address:"서울 마포구 도화길 28",          lat:37.5448, lng:126.9501, menu:"와인·치즈보드",    price:"₩₩",  rating:4.4, desc:"내추럴 와인과 수제 치즈 안주" },
  { id:80,  area:"gongdeok",cuisine:"korean",   moods:["date","vibe"],   name:"공덕 루프탑 한식",  address:"서울 마포구 신공덕로 20",        lat:37.5477, lng:126.9517, menu:"한우 타르타르",     price:"₩₩₩",rating:4.6, desc:"루프탑에서 즐기는 모던 한식 다이닝" },
  { id:81,  area:"gongdeok",cuisine:"japanese", moods:["vibe","date"],   name:"공덕 오마카세",     address:"서울 마포구 백범로 101",         lat:37.5485, lng:126.9527, menu:"오마카세 18피스",  price:"₩₩₩",rating:4.8, desc:"공덕 숨은 오마카세 명소" },
  { id:82,  area:"yeouido", cuisine:"korean",   moods:["meal","room"],   name:"여의도 소갈비",     address:"서울 영등포구 국제금융로 6",      lat:37.5219, lng:126.9231, menu:"소갈비·육회",      price:"₩₩₩",rating:4.6, desc:"한우 소갈비 전문, 비즈니스 룸" },
  { id:83,  area:"yeouido", cuisine:"japanese", moods:["meal"],          name:"스시로 여의도",     address:"서울 영등포구 여의대로 9",        lat:37.5216, lng:126.9241, menu:"회전초밥",         price:"₩₩",  rating:4.1, desc:"합리적인 가격의 회전 초밥" },
  { id:84,  area:"mapo",    cuisine:"chinese",  moods:["date"],          name:"마포 딤섬바",       address:"서울 마포구 마포대로 77",        lat:37.5444, lng:126.9518, menu:"딤섬 코스",        price:"₩₩₩",rating:4.6, desc:"데이트에 어울리는 홍콩식 딤섬 다이닝" },
  { id:85,  area:"gongdeok",cuisine:"western",  moods:["vibe"],          name:"공덕 비어 하우스",  address:"서울 마포구 마포대로 129",       lat:37.5481, lng:126.9525, menu:"크래프트 맥주·안주", price:"₩₩", rating:4.3, desc:"다양한 수제 맥주와 안주가 있는 펍" },
  { id:86,  area:"yeouido", cuisine:"western",  moods:["date"],          name:"라 테라스 63",      address:"서울 영등포구 63로 50",          lat:37.5199, lng:126.9403, menu:"프렌치 코스",      price:"₩₩₩",rating:4.7, desc:"63빌딩 전망 프렌치 레스토랑" },
  { id:87,  area:"mapo",    cuisine:"japanese", moods:["room"],          name:"마포 스키야키",     address:"서울 마포구 도화길 20",          lat:37.5445, lng:126.9504, menu:"스키야키·샤브샤브", price:"₩₩₩",rating:4.5, desc:"나베 요리 전문, 프라이빗 룸 완비" },
  { id:88,  area:"gongdeok",cuisine:"chinese",  moods:["vibe","date"],   name:"공덕 딤섬타운",     address:"서울 마포구 백범로 103",         lat:37.5486, lng:126.9528, menu:"딤섬·광동요리",    price:"₩₩",  rating:4.4, desc:"주말 브런치 딤섬으로 유명한 광동 음식점" },
  { id:89,  area:"yeouido", cuisine:"korean",   moods:["vibe"],          name:"여의도 해산물 포차", address:"서울 영등포구 여의나루로 16",    lat:37.5219, lng:126.9232, menu:"해산물·소주",      price:"₩₩",  rating:4.3, desc:"한강변 분위기 있는 해산물 포차" },
  { id:90,  area:"mapo",    cuisine:"western",  moods:["room","date"],   name:"마포 셰프테이블",   address:"서울 마포구 토정로 9",           lat:37.5451, lng:126.9528, menu:"8코스 파인다이닝",  price:"₩₩₩",rating:4.9, desc:"셰프가 직접 서빙하는 프라이빗 다이닝" }
];
