export const KOREAN_WORDS = [
  "사과", "바나나", "딸기", "수박", "포도", "복숭아", "배", "감", "귤", "참외",
  "고양이", "강아지", "토끼", "거북이", "물고기", "새", "호랑이", "사자", "코끼리", "기린",
  "학교", "집", "병원", "공원", "도서관", "마트", "카페", "식당", "영화관", "박물관",
  "컴퓨터", "핸드폰", "텔레비전", "냉장고", "세탁기", "자동차", "자전거", "비행기", "기차", "버스",
  "축구", "야구", "농구", "테니스", "수영", "달리기", "배드민턴", "탁구", "골프", "스키",
  "봄", "여름", "가을", "겨울", "비", "눈", "바람", "구름", "햇빛", "무지개",
  "가족", "친구", "선생님", "의사", "경찰", "소방관", "요리사", "운전기사", "간호사", "화가",
  "책", "연필", "지우개", "공책", "가방", "의자", "책상", "칠판", "시계", "달력",
  "음악", "그림", "영화", "드라마", "게임", "운동", "여행", "요리", "독서", "산책",
  "한국", "서울", "부산", "대구", "인천", "광주", "대전", "울산", "강원도", "제주도"
];

export function getRandomWord(): string {
  const randomIndex = Math.floor(Math.random() * KOREAN_WORDS.length);
  return KOREAN_WORDS[randomIndex];
}

export function decomposeKorean(word: string): string[] {
  const letters: string[] = [];
  
  for (const char of word) {
    const code = char.charCodeAt(0);
    
    // 한글 완성형 문자인지 확인
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const syllableIndex = code - 0xAC00;
      
      // 초성, 중성, 종성 분리
      const initialIndex = Math.floor(syllableIndex / (21 * 28));
      const medialIndex = Math.floor((syllableIndex % (21 * 28)) / 28);
      const finalIndex = syllableIndex % 28;
      
      // 자모 테이블
      const initials = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
      const medials = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
      const finals = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
      
      letters.push(initials[initialIndex]);
      letters.push(medials[medialIndex]);
      if (finals[finalIndex]) {
        letters.push(finals[finalIndex]);
      }
    } else {
      letters.push(char);
    }
  }
  
  return Array.from(new Set(letters)); // 중복 제거
}