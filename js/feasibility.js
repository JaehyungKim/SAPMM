/* ═══════════════════════════════════════════════════════════════
   실제 구현 방안 (Feasibility Check) — 아키텍처 모달의 두 번째 탭
   출처: MM 7개 시나리오 Feasibility 평가 문서 (사용자 제공).
   데모 데이터와 어긋나지 않게 문서번호·건수 같은 구체 수치는 넣지 않는다.
═══════════════════════════════════════════════════════════════ */
(function feasibility() {
  'use strict';

  const FEAS = {
    agent1: {
      grade: 'HIGH', saving: '4시간 → 3분', poc: '4~6주', phase: 'Phase 3 · Advanced',
      summary: '재고 소진율을 예측해 악성재고 전환 1개월 전에 알리고, 위험 자재의 PO 납기 변경·Block을 사용자 승인 후 실행합니다.',
      apis: [
        ['MMBE/MB52 재고현황 OData', '사용 가능', '자재별 재고 수량·플랜트·저장위치 조회'],
        ['자재 이동 이력 CDS View', '사용 가능', '입고·출고·이동 이력 — 소진율 계산의 기초 데이터'],
        ['PO Change API (납기/Block)', 'Joule 2602 GA', '자연어로 복수 PO 납기 일괄 변경']
      ],
      ai: 'SAP-RPT-TS(시계열 Foundation Model)로 재고 소진율을 zero-shot 예측합니다. 별도 훈련 없이 과거 이동 데이터만으로 확률적 예측과 신뢰구간을 만들고, 고도화가 필요하면 SAP AI Core에 품목별 계절성·수명주기를 반영한 커스텀 aging 모델을 배포합니다.',
      mcp: ['재고 현황 조회 (MMBE/MB52 MCP)', 'SAP-RPT-TS 예측 호출', '위험 자재 식별', 'PO Block · 납기 변경 (승인 후)'],
      mcpNote: 'S/4HANA Cloud에 내장된 ABAP MCP Server가 OData·RFC·REST 호출을 같은 형식의 도구로 노출하고, Joule Agent Planner가 런타임에 도구를 고릅니다.',
      risks: [
        '품목 특성(계절성·수명주기·수요 변동성)에 따라 예측 정확도 편차 — 신규·불규칙 수요 자재는 커스텀 모델 필요',
        'PO Block 오탐지로 정상 발주가 막힐 수 있음 — 초기에는 승인 단계 필수'
      ],
      verdict: 'SAP-RPT-TS + MCP Server + Joule Agent + PO Change API로 PoC 충분히 구현 가능. 필수 API가 모두 사용 가능하고 stockout risk 예측이 공식 검증된 패턴입니다.'
    },
    agent2: {
      grade: 'MEDIUM', saving: '약 2일 → 5분', poc: '8~12주', phase: 'Phase 4 · Complex',
      summary: 'BOM을 Knowledge Graph로 만들어 단산 부품의 영향 완제품을 추론하고, 관련 공급업체에 대체 부품 협의 메일을 승인 후 발송합니다.',
      apis: [
        ['BOM Explosion API (CS_BOM_EXPL)', '표준 제공', 'OData/RFC로 다단계 BOM 전개 — 상·하위 구조 재귀 탐색'],
        ['Where-Used List', '표준 제공', '자재가 쓰인 상위 어셈블리·완제품 역방향 조회'],
        ['Email 발송', 'MS Graph / Business Network', '공급업체에 구조화된 메일 발송']
      ],
      ai: '핵심은 BOM Knowledge Graph 추론입니다. SAP HANA Cloud Graph Engine 또는 외부 Graph DB로 "이 부품이 단산되면 어떤 완제품이 영향받는가"를 직접·간접 사용처까지 계층적으로 파악하고 전용 부품 여부를 판별합니다. 가장 큰 커스텀 개발 영역입니다.',
      mcp: ['단산 부품 입력', 'BOM 전개 · 영향 분석 (BOM Analysis MCP)', '공급업체 식별', '메일 초안 생성 · 발송 (Communication MCP, 승인 후)'],
      mcpNote: 'BOM Explosion API와 Graph 쿼리는 하나의 BOM Analysis MCP로 묶고, 메일은 별도 Communication MCP로 분리합니다.',
      risks: [
        'Knowledge Graph 구축·유지 비용 — BOM 변경 시 동기화 필요, 초기 적재에만 수 주 소요',
        'BOM 데이터 품질에 정확도가 전적으로 좌우됨',
        '공급업체 커뮤니케이션은 검토·승인 후 발송 (완전 자동화 부적절)'
      ],
      verdict: '개념적으로 가능하나 Knowledge Graph 구축이 PoC 범위를 넘길 수 있습니다. MVP는 BOM Explosion + Where-Used API만으로 영향 분석을 구현하고, Graph 기반 간접 영향 추론은 2단계로 분리하는 것을 권장합니다.'
    },
    agent3: {
      grade: 'HIGH', saving: '4시간 → 2분', poc: '3~4주', phase: 'Phase 1 · Quick Win',
      summary: 'MRP 예외를 긴급도·영향도로 자동 트리아지하고, PO 납기 단축을 자연어로 요청합니다. SAP가 거의 같은 capability를 이미 제공 중입니다.',
      apis: [
        ['MRP Exception CDS View (I_MRPElementItem 등)', '사용 가능', 'MRP 예외 목록 조회'],
        ['PO Delivery Date Change', 'Joule 2602 GA', '자연어 납기 변경 — 복수 PO 항목 일괄 변경'],
        ['Planned Order Display', 'Joule 지원', '자재·플랜트·수량·MRP 영역·계획 시작/종료일 조회']
      ],
      ai: '예외를 긴급도(납기 임박도·생산 일정 영향)와 영향도(매출 규모·고객 중요도)로 분류합니다. LLM reasoning으로 충분하며 별도 ML 모델은 필요 없습니다. 초기에는 규칙 기반 + LLM 추론으로 시작하고, 납기 지연 예측은 SAP-RPT-TS로 확장할 수 있습니다.',
      mcp: ['MRP Exception CDS View 조회', 'LLM 트리아지 (긴급도 · 영향도)', '조치 권고', 'Joule 납기 변경 (승인 후)'],
      mcpNote: 'S/4HANA OData API별 전용 MCP 서버를 두는 패턴이 SAP 튜토리얼(Supplier Performance Assistant)로 검증되어 있습니다.',
      risks: [
        '우선순위 판단 비즈니스 룰 정의가 핵심 — 잘못된 트리아지는 생산 차질로 직결',
        '완화: AI는 추천만, 최종 승인은 사람 · confidence score 임계값 이하는 수동 검토 · 현업과 룰 공동 정의 후 단계적 확대'
      ],
      verdict: '가장 먼저 PoC로 검증할 수 있는 시나리오. CDS View 접근 → LLM 트리아지 → Joule 납기 변경의 End-to-End 흐름을 빠르게 구현할 수 있습니다.'
    },
    agent4: {
      grade: 'HIGH', saving: '3일 → 10분', poc: '4~6주', phase: 'Phase 2 · Core Value',
      summary: 'PO·GR·송장 간 가격 차이의 근본 원인을 분석하고, 허용 범위 안이면 승인을 거쳐 지급보류를 해제합니다.',
      apis: [
        ['Supplier Invoice API (A_SupplierInvoice)', '사용 가능', '송장 헤더·라인, 차단 사유, 금액 조회'],
        ['Invoice Verification', 'S/4HANA 표준', 'PO-GR-Invoice 수량·가격·금액 매칭 검증'],
        ['Payment Block Release API', '사용 가능', 'MRBR 대응 — 지급보류 해제 실행']
      ],
      ai: 'LLM이 PO·GR·송장·계약 데이터를 교차 비교해 차이 원인을 추론합니다: (1) 계약 단가 변동 (2) PO 환율 vs 송장 환율 (3) GR·송장 수량 불일치 (4) 세금·운송비 등 부대비용. SAP-RPT 기반 이상 탐지도 가능합니다.',
      mcp: ['송장 상세 · 차단 사유 (Invoice MCP)', 'PO 조건 · 가격 · 수량 (PO MCP)', '계약 단가 이력 (Contract MCP)', '원인 판별 → 허용 범위면 지급보류 해제 (승인 후)'],
      mcpNote: 'Invoice·PO(A_PurchaseOrder)·Contract API를 각각 MCP 서버로 두고 Agent Planner가 세 응답을 종합합니다.',
      risks: [
        '지급보류 해제는 재무 영향이 커 Human Approval 필수',
        '자동 해제는 사전 정의 허용 범위(예: 차이율 2% 또는 절대 금액 한도) 안으로 제한',
        '모든 판단 근거와 해제 이력을 Audit Trail로 기록'
      ],
      verdict: 'SAP Invoice Reminder Agent · Operational Procurement Assistant와 유사합니다. 차별점은 근인 분석의 깊이 — 계약·환율·수량·세금 차원까지 원인을 추론하는 것이 표준 대비 부가가치입니다.'
    },
    agent5: {
      grade: 'HIGH', saving: '매일 약 2시간 → 1분', poc: '5~7주', phase: 'Phase 2 · Core Value',
      summary: '공급업체 납기 준수율(OTD) 리스크를 자동 스코어링하고, 고위험 공급업체에 독촉 메일 초안을 만들어 담당자 확인 후 발송합니다.',
      apis: [
        ['Supplier Evaluation API', '튜토리얼 사례 있음', '공급업체 평가 스코어카드·이력 조회'],
        ['PO Delivery Schedule API', '사용 가능', 'PO 납기 일정 조회·모니터링'],
        ['Email API', 'MS Graph / Business Network', '독촉 메일 발송']
      ],
      ai: '과거 납기 준수율과 현재 미납 현황을 결합해 리스크 점수를 계산합니다. 커스텀 ML 없이 규칙 기반 + SAP-RPT-TS 조합으로 구현할 수 있고, SAP-RPT를 활용한 PO 납기 지연 예측 실험 사례가 공개되어 있습니다.',
      mcp: ['공급업체 평가 조회 (Supplier Evaluation MCP)', '미납 PO 모니터링 (PO Monitoring MCP)', '리스크 스코어링', '독촉 메일 초안 → 검토 후 발송 (Email MCP)'],
      mcpNote: 'SAP Developer Tutorial의 Supplier Performance Assistant가 거의 같은 구조(OData API당 전용 MCP 서버 1개)를 보여줍니다.',
      risks: [
        '독촉 메일 자동 발송은 공급업체 관계 리스크 — 반드시 Human Review 후 발송',
        'OTD 임계값은 비즈니스 판단 — 초기에는 보수적으로 설정 후 점진 조정'
      ],
      verdict: 'SAP가 가장 적극적으로 추진하는 Procurement AI 영역입니다. Supplier Performance Assistant 튜토리얼을 베이스로 확장하면 빠르게 프로토타입을 만들 수 있습니다.'
    },
    agent6: {
      grade: 'HIGH', saving: '1.5일 → 5분', poc: '3~5주', phase: 'Phase 1 · Quick Win',
      summary: 'SAP-RPT-TS로 판매 이력 기반 수요를 예측하고, 부족 자재에 대해 구매요청(PR) 초안을 생성합니다. 가장 SAP-native한 구현이 가능한 케이스입니다.',
      apis: [
        ['SAP-RPT-TS', 'GA', 'fine-tuning 없는 zero-shot 수요 예측 — 확률적 예측 + 신뢰구간'],
        ['MRP 소요량 CDS View', '표준 제공', '현재 재고·계획 주문·소요량 — 부족 자재 식별'],
        ['PR Creation API (API_PURCHASEREQ_PROCESS_SRV)', 'GA', 'Joule 자연어 PR 생성']
      ],
      ai: '예측 수요와 현재 재고·안전재고·리드타임을 비교해 부족 자재와 발주 수량을 정합니다. 예측 상·하한(quantile)을 PR 수량 결정에 반영하는 로직이 필요합니다.',
      mcp: ['수요 예측 (RPT-TS MCP)', '재고 · MRP 조회 (Material Stock MCP)', '부족 자재 · 수량 결정', 'PR 초안 생성 (PR Creation MCP, 승인 후)'],
      mcpNote: 'SAP Community 블로그에서 Joule Work Desktop으로 재고 조회 → RPT-TS 예측 → 대시보드 생성 흐름이 이미 시연되었습니다.',
      risks: [
        '예측 불확실성을 사용자에게 명확히 시각화해야 의사결정 품질 확보',
        '상위 quantile만으로 발주하면 과잉 재고 — 안전재고·리드타임·현재고를 종합한 발주량 최적화 필요',
        'zero-shot 정확도는 판매 이력 품질·연속성에 의존 — 계절성 강한 자재는 정확도 모니터링 필수'
      ],
      verdict: 'RPT-TS와 Joule PR Creation이 핵심 요구사항을 거의 그대로 커버하며 필수 API가 모두 GA입니다. 데모 준비 대비 임팩트가 가장 높은 케이스입니다.'
    },
    agent7: {
      grade: 'MEDIUM', saving: '3시간 → 2분', poc: '8~10주', phase: 'Phase 4 · Complex',
      summary: '플랜트 간 재고 불균형을 탐지하고 STO 생성 → 납품 → 출고 → 입고의 4단계를 자동화합니다. 멀티스텝 오케스트레이션이 최대 난이도입니다.',
      apis: [
        ['Stock Overview API (MMBE 대응)', '사용 가능', '플랜트별 재고 조회'],
        ['STO Creation (ME21N 대응)', 'OData API 존재', '재고이동오더 생성'],
        ['Delivery Creation (VL10B 대응)', '사용 가능', '납품 생성'],
        ['Goods Issue (VL02N 대응)', '사용 가능', '출고 전기'],
        ['Goods Receipt (MIGO 대응)', '사용 가능', '입고 전기']
      ],
      ai: '불균형 탐지는 안전재고 대비 과잉·부족을 비교하는 단순 로직으로 충분합니다. 운송비·리드타임까지 고려한 최적 이동 수량은 optimization 모델(SAP IBP 또는 SAP AI Core)이 필요합니다.',
      mcp: ['재고 조회 · 불균형 탐지', 'STO 생성 (승인 후)', '납품 → 출고', '입고 · 단계별 롤백 처리'],
      mcpNote: 'Joule Studio Agent Builder의 multi-step 패턴과 A2A 프로토콜로 단계별 분리 구현이 가능하나, 각 단계의 성공/실패·롤백 로직이 복잡합니다.',
      risks: [
        '트랜잭션 무결성 — 4단계가 하나의 트랜잭션이 아니어서 중간 실패 시 부분 완료 처리 어려움',
        '플랜트 간 이동은 조직 간 승인이 수반되어 완전 자동화에 제약',
        '물류 비용 최적화까지 넣으면 범위가 크게 확대됨'
      ],
      verdict: 'PoC 1단계는 재고 조회 + 불균형 탐지 + STO 생성까지로 핵심 가치를 먼저 증명하고, 2단계에서 납품 → 출고 → 입고를 보상 트랜잭션 설계와 함께 순차 추가하는 것을 권장합니다.'
    }
  };

  const PREREQ = 'S/4HANA Cloud 테넌트(Public/Private) · BTP 서브어카운트(AI Core · AI Launchpad) · SAP AI Core 프로비저닝(Generative AI Hub + RPT-TS) · Joule Studio 접근 권한(Skill Builder · Agent Builder GA)';
  const ROADMAP = [
    ['Phase 1 · Quick Win', '3~5주', 'M3 MRP 예외 · M6 수요예측 발주'],
    ['Phase 2 · Core Value', '4~7주', 'M4 3-Way Matching · M5 납기 리스크'],
    ['Phase 3 · Advanced', '4~6주', 'M1 장기/악성 재고'],
    ['Phase 4 · Complex', '8~12주', 'M7 재고이동 · M2 단산관리']
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function render(f) {
    const hi = f.grade === 'HIGH';
    return `
      <div class="fz-head">
        <span class="fz-tag ${hi ? 'hi' : 'mid'}">Feasibility ${f.grade}</span>
        <span class="fz-tag">${esc(f.saving)}</span>
        <span class="fz-meta">PoC ${esc(f.poc)}</span>
        <span class="fz-meta">${esc(f.phase)}</span>
      </div>
      <p class="fz-summary">${esc(f.summary)}</p>
      <div class="fz-strip">모든 실행(write) 단계는 Human-in-the-loop — 에이전트는 조회·분석·초안까지, 최종 실행은 사용자 승인 후 처리합니다.</div>
      <div class="fz-grid">
        <section class="fz-sec fz-wide">
          <h3>필요 API</h3>
          <table class="fz-api"><thead><tr><th>API</th><th>가용성</th><th>용도</th></tr></thead><tbody>
            ${f.apis.map(([n, st, d]) => `<tr><td>${esc(n)}</td><td><span class="fz-st">${esc(st)}</span></td><td>${esc(d)}</td></tr>`).join('')}
          </tbody></table>
        </section>
        <section class="fz-sec">
          <h3>AI 요소</h3>
          <p>${esc(f.ai)}</p>
        </section>
        <section class="fz-sec">
          <h3>MCP 구현 흐름</h3>
          <ol class="fz-flow">${f.mcp.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
          <p class="fz-note">${esc(f.mcpNote)}</p>
        </section>
        <section class="fz-sec">
          <h3>리스크 · 가드레일</h3>
          <ul class="fz-risk">${f.risks.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        </section>
        <section class="fz-sec">
          <h3>판정 · 권고</h3>
          <p>${esc(f.verdict)}</p>
        </section>
        <section class="fz-sec fz-wide">
          <h3>PoC 로드맵 (7개 시나리오, 4~6개월 · 1인 풀타임 기준)</h3>
          <div class="fz-road">${ROADMAP.map(([ph, wk, sc]) => `<div class="fz-ph${ph === f.phase ? ' on' : ''}"><b>${ph}</b><span>${wk}</span><em>${sc}</em></div>`).join('')}</div>
          <p class="fz-note">공통 전제조건: ${esc(PREREQ)}</p>
        </section>
      </div>`;
  }

  /* 모달에 탭(아키텍처 | 실제 구현 방안)과 구현 방안 패널을 붙인다 */
  const body = document.querySelector('#arch-modal .arch-modal-body');
  if (!body) return;
  const tabs = document.createElement('div');
  tabs.className = 'fz-tabs';
  tabs.innerHTML = `<button class="fz-tab on" data-tab="arch">아키텍처</button><button class="fz-tab" data-tab="feas">실제 구현 방안</button>`;
  const panel = document.createElement('div');
  panel.className = 'fz-panel';
  panel.hidden = true;
  body.prepend(tabs);
  body.appendChild(panel);

  function show(tab) {
    tabs.querySelectorAll('.fz-tab').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    body.classList.toggle('fz-on', tab === 'feas');
    panel.hidden = tab !== 'feas';
    body.scrollTop = 0;
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('.fz-tab'); if (b) show(b.dataset.tab); });

  const origOpen = window.openArchModal;
  window.openArchModal = function (agentId, tab) {
    origOpen(agentId);
    const f = FEAS[agentId];
    tabs.hidden = !f;
    panel.innerHTML = f ? render(f) : '';
    show(f && tab === 'feas' ? 'feas' : 'arch');
  };
  window.FEASIBILITY = FEAS;
})();
