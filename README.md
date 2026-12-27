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

<p align="center">·　·　·</p>

### 📦 HubEleven　<a href="https://github.com/hellonaeunkim/hub-eleven/blob/dev/product/load-test/README.md">GitHub ↗</a>

**물류센터 간 배송 경로와 상품 재고를 관리하는 물류 서비스**

- 같은 상품의 재고 차감 요청을 순차 처리하도록 <b>Redisson 분산 락</b> 적용
- 상품 조회와 응답 생성을 락 밖으로 옮겨 <b>초당 성공 처리량 9.85% 증가</b> (151.60건 → 166.53건)

> **설계와 측정**　<a href="https://github.com/hellonaeunkim/hub-eleven/blob/dev/product/load-test/docs/scenario1-lock-refactoring.md">상품 조회와 응답 생성까지 락이 필요할까? ↗</a><br>
> **블로그**　<a href="https://annovation.tistory.com/566">재고 API 리팩토링 (3) 동시성 처리 최적화 ↗</a><br>

<details><summary>측정 조건</summary>

k6 부하 테스트 기준 · 가상 사용자 200명, 60초간 변경 전후 각 3회 측정한 중앙값

</details>

`Java` `Spring Boot` `Spring Data JPA` `Redis` `Redisson`

<p align="center">·　·　·</p>

### ✈️ Plan-it　<a href="https://github.com/hellonaeunkim/plan-it/tree/develop/docs/ai-chatbot">GitHub ↗</a>

**여행 일정을 계획하고 공유하며, AI에게 내 일정에 맞는 여행 코스를 물어볼 수 있는 서비스**

- 여행 일정과 방문 장소를 관리하는 API 및 사용자 일정을 참고하는 <b>Spring AI 챗봇</b> 개발
- 가까운 일정 3개와 최근 대화 3턴만 전달하고 답변 규칙을 조정해 <b>입력 토큰 15.92% 절감</b> (11,551개 → 9,712개)

> **평가 결과**　<a href="https://github.com/hellonaeunkim/plan-it/blob/develop/docs/ai-chatbot/evaluation/summary.md">일정과 대화 범위를 줄이면 입력 토큰은 얼마나 줄어들까? ↗</a><br>
> **블로그**　<a href="https://annovation.tistory.com/584">Plan-it 챗봇 초기 구조 ↗</a><br>

<details><summary>측정 조건</summary>

동일 모델과 일정 데이터로 평가 요청 12개를 변경 전후 한 번씩 실행한 결과

</details>

`Java` `Spring Boot` `Spring Data JPA` `MySQL` `Spring AI`

<p align="center">·　·　·</p>

### 🧩 Block-server　<a href="https://github.com/jho951/service-editor/tree/main/docs">GitHub ↗</a>

**블록 단위로 문서를 편집하고 하위 문서를 계층별로 정리하는 협업 서비스**

- 문서 삭제와 복구 시 하위 블록을 일괄 처리해도 <b>문서 버전이 한 번만 증가</b>하도록 수정
- <b>하네스 엔지니어링</b> 지침에 따라 Codex의 작업 범위와 테스트 조건을 정하고 변경 과정과 검증 결과를 기록

> **구현 기록**　<a href="https://github.com/jho951/service-editor/blob/6401fe3079f8c09ca4eb2e01a22fe5662b356c3c/prompts/worklog/2026-03/2026-03-25-document-version-concurrency.md?plain=1#L35-L48">휴지통 이동·복구 시 문서 버전 중복 갱신 방지와 테스트 ↗</a><br>
> **블로그**　<a href="https://annovation.tistory.com/545">Block-server 프로젝트 구조와 AI 작업 로그 관리 ↗</a><br>

<details><summary>검증 방법</summary>일반 편집과 휴지통 이동·복구 시 문서 버전이 어떻게 바뀌는지 서비스 테스트와 API 통합 테스트로 확인했습니다.</details>

`Java` `Spring Boot` `MySQL` `H2` `Codex`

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

<h2 align="center">🏅 Stats</h2>

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=hellonaeunkim&amp;layout=compact&amp;hide_border=true&amp;card_width=330&amp;langs_count=6" width="400" height="200" alt="Most Used Languages">
  <a href="https://github.com/devxb/gitanimals"><img src="https://render.gitanimals.org/farms/hellonaeunkim" width="400" height="200" alt="GitAnimals"></a>
</p>
