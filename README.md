<p align="center">
  <img src="./building-with-empathy.svg" width="680" alt="Building technology with empathy">
</p>

<p align="center"><strong>사람의 마음을 이해하고, 기술로 더 나은 일상을 만들고 싶은 개발자 김나은입니다.</strong></p>
<p align="center">🌱 심리상담을 공부했던 경험을 바탕으로<br>백엔드와 AI 기술을 활용한 <b>정서적 지원 서비스</b>에 관심을 가지고 있습니다.</p>
<p align="center">💭 사람의 감정과 행동을 이해하는 데 관심이 있으며,<br>이를 기술로 풀어내는 방법을 고민합니다.</p>
<p align="center">💻 <b>Java와 Spring Boot</b>를 기반으로 안정적이고 효율적인 백엔드 서비스를 개발하며,<br>최근에는 AI를 활용한 개인 맞춤형 서비스로 관심 영역을 넓혀가고 있습니다.</p>
<p align="center">기술을 통해 누군가의 일상에 작은 위로와 긍정적인 변화를 더하고 싶습니다 ♡</p>

<br>

<h2 align="center">🚀 Projects</h2>

### ☁️ Mental Wellness `구상 중`

---

### 📦 HubEleven

**허브 간 배송과 상품 재고를 관리하는 물류 서비스**

- <b>Redisson 분산 락</b> : 상품별 재고 차감 시 락 획득을 회당 최대 3초씩 총 3회 시도
- <b>재고 정합성 검증</b> : 동일 상품에 차감 요청 100건을 동시에 보내 초과 판매 0건 확인
- <b>처리량 개선</b> : 락 범위를 줄여 초당 성공 처리량 151.60건 → 166.53건(9.85% 증가)

<details><summary>측정 조건</summary>

k6 부하 테스트 기준 · 가상 사용자 200명, 60초간 변경 전후 각 3회 측정한 중앙값

</details>

`Java` `Spring Boot` `Spring Data JPA` `Redis` `Redisson`

<a href="https://github.com/hellonaeunkim/hub-eleven/blob/dev/product/load-test/README.md">GitHub ↗</a>　·　<a href="https://annovation.tistory.com/566">Blog ↗</a>

---

### ✈️ Plan-it

**여행 일정을 짜고 내 일정에 대해 질문할 수 있는 서비스**

- <b>LLM 여행 챗봇</b> : DB에서 조회한 사용자 일정과 대화 기록을 프롬프트에 주입
- <b>컨텍스트 제한</b> : 6번째 입력량이 첫 요청의 1.98배로 늘어 가까운 일정 3개와 최근 대화 3턴만 전달
- <b>입력 토큰 절감</b> : 컨텍스트 제한과 답변 규칙 조정으로 11,551개 → 9,712개(15.92% 감소)

<details><summary>측정 조건</summary>

동일 모델과 일정 데이터로 평가 요청 12개를 변경 전후 한 번씩 실행한 결과

</details>

`Java` `Spring Boot` `Spring Data JPA` `MySQL` `Spring AI`

<a href="https://github.com/hellonaeunkim/plan-it/tree/develop/docs/ai-chatbot">GitHub ↗</a>　·　<a href="https://annovation.tistory.com/584">Blog ↗</a>

---

### 🧩 Block-server

**블록 단위로 문서를 편집하는 협업 서비스**

- <b>버전 기반 동시성 제어</b> : 편집 요청의 버전과 현재 문서 버전이 다르면 409 Conflict 반환
- <b>하네스 엔지니어링</b> : Codex로 구현하기 전에 작업 범위와 테스트 조건을 정하고 실행 계획 검토
- <b>Bulk Update</b> : 상위 문서와 하위 문서의 삭제 상태를 UPDATE 한 번으로 일괄 변경

`Java` `Spring Boot` `MySQL` `H2` `Codex`

<a href="https://github.com/jho951/service-editor/tree/main/docs">GitHub ↗</a>　·　<a href="https://annovation.tistory.com/545">Blog ↗</a>

<br>

<h2 align="center">🛠️ Tech Stack</h2>

<p align="center"><b>Languages</b> : Java, Python, Kotlin</p>
<p align="center"><b>Backend &amp; Infra</b> : Spring Boot, Docker</p>
<p align="center"><b>Data Stores</b> : MySQL, PostgreSQL, Redis</p>
<p align="center"><b>Tools</b> : GitHub, IntelliJ IDEA, ChatGPT, Claude</p>

<br>

<div align= "center">
    <h2 style="border-bottom: 1px solid #d8dee4; color: #282d33;"> 📕 Latest Blog Posts </h2>
</div>

<!-- BLOG-POST-LIST:START -->
<p align="center">• <a href="https://annovation.tistory.com/590">[LLM Deep Dive #02] 토큰화(Tokenization) : BPE, 임베딩 및 신경망 가중치의 이해</a></p>
<p align="center">• <a href="https://annovation.tistory.com/589">[LLM Deep Dive #01] 사전학습 데이터(Pretraining Data)의 개념과 전처리 과정</a></p>
<p align="center">• <a href="https://annovation.tistory.com/585">[정신의학과 인공지능(AI)] 정신질환의 진단부터 치료, 예측, 그리고 미래까지</a></p>
<p align="center">• <a href="https://annovation.tistory.com/584">[chatbot] plan-it 프로젝트 챗봇 초기 구조</a></p>
<p align="center">• <a href="https://annovation.tistory.com/579">[리팩토링] Spring AI 1.0.0-M6 &rarr; 1.1.8 업그레이드</a></p>
<!-- BLOG-POST-LIST:END -->

<br>

<div align= "center">
    <h2 style="border-bottom: 1px solid #d8dee4; color: #282d33;"> 🏅 Stats </h2> <div align= "center">
        <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=hellonaeunkim&layout=compact&bg_color=180,000000,&title_color=000000&text_color=000000"
          /> </div>
    </div>

<br>

<div align= "center">
<h2>🐰 GitAnimals</h2>
<a href="https://github.com/devxb/gitanimals">
<img
  src="https://render.gitanimals.org/farms/hellonaeunkim"
  width="600"
  height="300"
/>
</a>
 </div>
