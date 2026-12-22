

<div align= "center">
<a href="https://github.com/devxb/gitanimals">
<img
  src="https://render.gitanimals.org/farms/hellonaeunkim"
  width="600"
  height="300"
/>
</a>
 </div>

<h2 align="center">🚀 Projects</h2>

<h3>HubEleven</h3>
<strong>허브 간 배송과 상품 재고를 관리하는 물류 서비스</strong>
<ul>
<li>Redisson 분산 락으로 같은 상품의 재고 차감 요청을 한 번에 하나씩 처리하도록 구현했습니다.</li>
<li>같은 상품에 차감 요청 100건을 동시에 보내 <b>최종 재고 0개, 초과 판매 0건</b>을 확인했습니다.</li>
<li>상품 조회와 응답 생성을 락 범위에서 제외해 평균 락 점유 시간을 6.10ms에서 5.46ms로 줄였습니다.</li>
<li>초당 성공 처리량은 151.60건에서 166.53건으로 <b>9.85% 증가</b>했고, 평균 응답 시간은 1,334ms에서 1,223ms로 줄었습니다.</li>
</ul>
<blockquote>k6 부하 테스트 기준 · 가상 사용자 200명, 60초간 변경 전후 각 3회 측정한 중앙값</blockquote>
<a href="https://github.com/hellonaeunkim/hub-eleven/blob/dev/product/load-test/README.md">GitHub ↗</a>　·　<a href="https://annovation.tistory.com/566">Blog ↗</a>


<h3>Plan-it</h3>
<strong>여행 일정을 짜고 내 일정에 대해 질문할 수 있는 서비스</strong>
<ul>
<li>여행 일정과 행선지를 관리하는 API와 사용자 일정을 참고해 답하는 AI 챗봇을 개발했습니다.</li>
<li>여섯 번째 요청의 입력량이 첫 요청의 약 두 배가 돼, 매번 보내던 전체 일정과 대화 기록을 줄였습니다.</li>
<li>앞으로 180일 안에 예정된 일정 중 가까운 3개와 최근 대화 3턴만 보내도록 바꿨습니다.</li>
<li>답변 규칙까지 조정한 뒤 전체 입력 토큰이 11,551개에서 9,712개로 <b>15.92% 감소</b>했습니다.</li>
</ul>
<blockquote>동일 모델과 일정 데이터로 평가 요청 12개를 변경 전후 한 번씩 실행한 결과</blockquote>
<a href="https://github.com/hellonaeunkim/plan-it/tree/develop/docs/ai-chatbot">GitHub ↗</a>　·　<a href="https://annovation.tistory.com/584">Blog ↗</a>


<h3>Block-server</h3>
<strong>블록 단위로 문서를 편집하는 협업 서비스</strong>
<ul>
<li>상위 문서를 휴지통으로 옮길 때 하위 문서까지 <b>UPDATE 한 번</b>으로 삭제 상태로 바꾸도록 구현했습니다.</li>
<li>편집 요청의 문서 버전이 현재 버전과 다르면 <b>409 Conflict</b>를 반환하도록 했습니다.</li>
<li>삭제와 복구 중에는 블록별 버전 갱신을 건너뛰어 문서 버전이 한 번만 올라가도록 수정했습니다.</li>
<li>서비스 테스트와 API 통합 테스트로 일반 편집과 휴지통 처리에서 버전이 각각 올바르게 바뀌는지 확인했습니다.</li>
</ul>
<a href="https://github.com/jho951/service-editor/tree/main/docs">GitHub ↗</a>　·　<a href="https://annovation.tistory.com/545">Blog ↗</a>

<h2 align="center">🛠️ Tech Stack</h2>

- **Languages** Java, Python, Kotlin
- **Backend &amp; Infra** Spring Boot, Docker
- **Data Stores** MySQL, PostgreSQL, Redis
- **Tools** GitHub, IntelliJ IDEA, ChatGPT, Claude

<div align= "center">
    <h2 style="border-bottom: 1px solid #d8dee4; color: #282d33;"> 🏅 Stats </h2> <div align= "center">
        <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=hellonaeunkim&layout=compact&bg_color=180,000000,&title_color=000000&text_color=000000"
          /> </div>
    </div>

<div align= "center">
    <h2 style="border-bottom: 1px solid #d8dee4; color: #282d33;"> 📕 Latest Blog Posts </h2>
    <div style="display: flex; flex-direction: column; align-items: center; margin: 20px auto;">
</div>


- [[LLM Deep Dive #02] 토큰화(Tokenization) : BPE, 임베딩 및 신경망 가중치의 이해](https://annovation.tistory.com/590)
- [[LLM Deep Dive #01] 사전학습 데이터(Pretraining Data)의 개념과 전처리 과정](https://annovation.tistory.com/589)
- [[정신의학과 인공지능(AI)] 정신질환의 진단부터 치료, 예측, 그리고 미래까지](https://annovation.tistory.com/585)
- [[chatbot] plan-it 프로젝트 챗봇 초기 구조](https://annovation.tistory.com/584)
- [[리팩토링] Spring AI 1.0.0-M6 &rarr; 1.1.8 업그레이드](https://annovation.tistory.com/579)

</div>
