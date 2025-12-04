<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# ViralScript.AI 🎬

**떡상한 영상의 DNA를 복제하세요!**

AI가 성공한 영상의 대본을 분석하고, 새로운 주제를 제안하며, 바이럴 가능성 높은 대본을 자동 생성합니다.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/helenlogsin-lab/-youtube)

## ✨ 주요 기능

- 🔍 **대본 분석**: 성공한 영상의 구조, 훅, 페이싱, 감정선 분석
- 💡 **주제 추천**: AI가 분석 결과를 바탕으로 3개의 새로운 주제 제안
- 📝 **대본 생성**: 선택한 주제로 섹션별 상세 대본 자동 작성
- 💾 **자동 저장**: 브라우저에 결과 자동 저장 (새로고침해도 유지)
- 🔐 **API Key 관리**: 브라우저에만 저장되는 안전한 API Key 관리

## 🚀 빠른 시작

### 필수 요구사항
- Node.js 18 이상
- Google AI Studio API Key ([발급받기](https://aistudio.google.com/app/apikey))

### 로컬 실행

1. **저장소 클론**
   ```bash
   git clone https://github.com/helenlogsin-lab/-youtube.git
   cd -youtube
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```

4. **브라우저에서 접속**
   - http://localhost:3000 열기
   - API Key 입력 (한 번만 입력하면 기억됩니다)
   - 참고 대본 붙여넣기 후 생성 시작!

## 📦 Vercel 배포

1. **GitHub에 푸시**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Vercel에서 배포**
   - [Vercel](https://vercel.com) 접속 후 GitHub 연동
   - 이 저장소 선택
   - 자동으로 빌드 및 배포 완료!

3. **배포 후 사용**
   - 배포된 URL에서 API Key 입력
   - 브라우저 localStorage에 저장되어 안전하게 관리됩니다

## 🛠️ 기술 스택

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **AI**: Google Gemini API
- **UI**: Tailwind CSS
- **Charts**: Recharts
- **Deployment**: Vercel

## 📖 사용 방법

1. **API Key 설정**: Google AI Studio에서 발급받은 API Key 입력
2. **대본 입력**: 성공한 영상의 대본을 텍스트 영역에 붙여넣기
3. **분석 시작**: "새 대본 생성하기" 버튼 클릭
4. **주제 선택**: AI가 추천한 3개 주제 중 하나 선택 (또는 직접 입력)
5. **대본 확인**: 생성된 대본 확인 및 복사

## 🔒 보안

- API Key는 **브라우저 localStorage에만 저장**
- 서버로 전송되지 않음
- 사용자 기기에서만 관리

## 📄 라이선스

MIT License

---

Made with ❤️ using Google Gemini AI
