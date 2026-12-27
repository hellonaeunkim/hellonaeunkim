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

### 📦 HubEleven　<sup><a href="https://github.com/hellonaeunkim/hub-eleven/blob/dev/product/load-test/README.md">GitHub ↗</a></sup>

**물류센터 간 배송 경로와 상품 재고를 관리하는 물류 서비스**

#### <mark>Q1. 분산 락을 걸었는데도 왜 재고가 맞지 않았을까?</mark>　<sup><a href="https://annovation.tistory.com/562">트러블슈팅 기록 ↗</a></sup>

- 같은 상품의 재고 차감 요청을 Redisson 분산 락으로 순차 처리하고, **DB 커밋 후 락을 해제**하도록 트랜잭션 경계 조정

> [락 구현 코드 ↗](https://github.com/hellonaeunkim/hub-eleven/blob/f8fd07591164edd97e84a2cba72cf6f57f386a89/product/src/main/java/com/hubEleven/stock/infrastructure/lock/RedissonStockLockManager.java)　[트랜잭션 처리 순서 ↗](https://github.com/hellonaeunkim/hub-eleven/blob/dev/product/load-test/docs/scenario1-lock-refactoring.md)

#### <mark>Q2. 재고 차감에 필요한 작업만 락 안에 남기면 처리량은 얼마나 늘어날까?</mark>　<sup><a href="https://github.com/hellonaeunkim/hub-eleven/blob/dev/product/load-test/docs/scenario1-lock-result.md">부하 테스트 결과 ↗</a></sup>

- 상품 조회와 응답 생성을 락 밖으로 옮겨 **초당 성공 처리량 9.85% 증가** (151.60건 → 166.53건)

> [재고 API 동시성 최적화 과정 ↗](https://annovation.tistory.com/566)

<details><summary>측정 조건</summary>

k6 부하 테스트 기준 · 가상 사용자 200명, 60초간 변경 전후 각 3회 측정한 중앙값

</details>

`Java` `Spring Boot` `Spring Data JPA` `Redis` `Redisson`

<p align="center">·　·　·</p>

### ✈️ Plan-it　<sup><a href="https://github.com/hellonaeunkim/plan-it/tree/develop/docs/ai-chatbot">GitHub ↗</a></sup>

**여행 일정을 계획하고 공유하며, AI에게 내 일정에 맞는 여행 코스를 물어볼 수 있는 서비스**

#### <mark>Q1. 두 일정의 시작 시각이 한 시간 차이라면 여유 시간도 한 시간일까?</mark>　<sup><a href="https://github.com/hellonaeunkim/plan-it/blob/develop/docs/ai-chatbot/evaluation/summary.md#2-단계별-진행-결과">답변 평가 기록 ↗</a></sup>

- 종료 시각과 이동 시간이 없을 때 **여유 시간을 단정하지 않도록** Spring AI 챗봇의 답변 규칙 개선

> [Plan-it 챗봇 초기 구조 ↗](https://annovation.tistory.com/584)

#### <mark>Q2. 대화가 길어질수록 늘어나는 입력 토큰을 어떻게 줄였을까?</mark>　<sup><a href="https://github.com/hellonaeunkim/plan-it/blob/develop/docs/ai-chatbot/evaluation/summary.md#5-최초-기준선과-최종-결과">토큰 비교 ↗</a></sup>

- 가까운 일정 3개와 최근 대화 3턴만 전달하고 답변 규칙을 조정해 **입력 토큰 15.92% 절감** (11,551개 → 9,712개)

> [최종 프롬프트 구성 ↗](https://github.com/hellonaeunkim/plan-it/blob/develop/docs/ai-chatbot/evaluation/summary.md#6-최종-프롬프트-컨텍스트)

<details><summary>측정 조건</summary>

동일 모델과 일정 데이터로 평가 요청 12개를 변경 전후 한 번씩 실행한 결과

</details>

`Java` `Spring Boot` `Spring Data JPA` `MySQL` `Spring AI`

<p align="center">·　·　·</p>

### 🧩 Block-server　<sup><a href="https://github.com/jho951/service-editor/tree/main/docs">GitHub ↗</a></sup>

**블록 단위로 문서를 편집하고 하위 문서를 계층별로 정리하는 협업 서비스**

#### <mark>Q1. 문서를 동시에 편집할 때 변경 사항이 덮어쓰이는 걸 어떻게 막을까?</mark>　<sup><a href="https://github.com/jho951/service-editor/blob/6401fe3079f8c09ca4eb2e01a22fe5662b356c3c/prompts/worklog/2026-03/2026-03-25-document-version-concurrency.md#step-1-문서-메타-수정-version-검증">충돌 처리 기록 ↗</a></sup>

- 요청 버전과 현재 문서 버전이 다르면 **409 Conflict**를 반환하고, 삭제와 복구 시 문서 버전이 **한 번만 증가**하도록 수정

> [휴지통 이동·복구 시 버전 갱신 테스트 ↗](https://github.com/jho951/service-editor/blob/6401fe3079f8c09ca4eb2e01a22fe5662b356c3c/prompts/worklog/2026-03/2026-03-25-document-version-concurrency.md#step-7-문서-휴지통-이동-및-복구-version-정합성-보강)

#### <mark>Q2. AI에게 구현을 맡길 때 작업 범위와 검증 기준을 어떻게 정할까?</mark>　<sup><a href="https://github.com/jho951/service-editor/blob/6401fe3079f8c09ca4eb2e01a22fe5662b356c3c/AGENTS.md">작업 지침 ↗</a></sup>

- **하네스 엔지니어링** 지침에 따라 Codex의 작업 범위와 테스트 조건을 정하고 변경 과정과 검증 결과를 기록

> [Block-server 프로젝트 구조와 AI 작업 로그 관리 ↗](https://annovation.tistory.com/545)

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
