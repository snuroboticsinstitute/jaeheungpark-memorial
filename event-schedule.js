(() => {
  const venue = "서울대학교 해동첨단공학관(303동) 2층";
  const program = [
    {
      title: "1부 · 그가 남긴 과제: 휴머노이드의 본질",
      time: "10:00–17:00",
      location: venue,
      items: [
        { time: "10:00–10:05", title: "개회 및 인사말", pause: true },
        { time: "10:05–10:30", title: "박종우 교수", topic: "From Whole-Body Control to Avatars and Humanoids: The Legacy of Jaeheung Park", org: "서울대학교 기계공학부 · 로보틱스 연구실 · 기조강연", link: "로보틱스 연구실", url: "https://sites.google.com/robotics.snu.ac.kr/fcp/" },
        { time: "10:30–10:45", title: "곽노준 교수", topic: "피지컬 AI를 위한 로봇 에이전트 프레임워크 (Robot Agent Frameworks for Physical AI)", org: "서울대학교 지능정보융합학과 · 컴퓨터지능 및 패턴인식 연구실", link: "컴퓨터지능 및 패턴인식 연구실", url: "https://mipal.snu.ac.kr/" },
        { time: "10:45–11:00", title: "박용래 교수", topic: "미래 휴머노이드를 위한 유연 인공 피부 및 인공 근육", org: "서울대학교 기계공학부 · 소프트 로봇 및 바이오닉스 연구실", link: "소프트 로봇 및 바이오닉스 연구실", url: "https://softrobotics.snu.ac.kr/" },
        { time: "11:00–11:15", title: "휴식", pause: true },
        { time: "11:15–11:30", title: "이준기 교수", topic: "로봇 파운데이션 모델(RFM)과 데이터 플라이휠의 선순환(Robot Foundation Model and Data Flywheel)", org: "서울대학교 AI연구원 · 바이오지능연구실", link: "바이오지능연구실", url: "https://bi.snu.ac.kr/" },
        { time: "11:30–11:45", title: "이이수 박사", topic: "자체개발 휴머노이드의 보행 제어 강화학습: 마주친 문제들과 연구들", org: "한국과학기술연구원(KIST) 휴머노이드연구단", link: "한국과학기술연구원(KIST) 휴머노이드연구단", url: "https://sites.google.com/view/kist-arc/home/people/pi-profile" },
        { time: "11:45–12:00", title: "허성문 대표", topic: "사람에게 도움이 되는 로봇을 향해: 블루로빈의 시작과 도전", org: "블루로빈 · 서울대 DYROS 스핀오프", link: "블루로빈", url: "https://www.bluerobin.co.kr/" },
        { time: "12:00–12:15", title: "주한별 교수", topic: "사람의 움직임에서 휴머노이드의 움직임으로", org: "서울대학교 컴퓨터공학부 · 비주얼 컴퓨팅 연구실", link: "비주얼 컴퓨팅 연구실", url: "https://jhugestar.github.io/" },
        { time: "12:15–13:45", title: "오찬 · 로보틱스연구소 투어", pause: true },
        { time: "13:45–14:00", title: "이동준 교수", org: "서울대학교 기계공학부 · 인터랙티브/네트워크 로보틱스 연구실", link: "인터랙티브/네트워크 로보틱스 연구실", url: "https://www.inrol.snu.ac.kr/" },
        {
          time: "14:00–14:15",
          title: "김상현 교수", topic: "전신 제어에서 Physical AI까지: 구속조건을 지키는 휴머노이드 조작 제어",
          org: "경희대학교 기계공학부 · 로봇 제어 및 지능 연구실", link: "로봇 제어 및 지능 연구실", url: "https://rcilab.khu.ac.kr/",
          talks: [
            {
              name: "김상현",
              honorific: "교수",
              affiliation: "경희대학교 로봇 제어 및 지능 연구실",
              photo: "./assets/shkim.jpg",
              title: "전신 제어에서 Physical AI까지: 구속조건을 지키는 휴머노이드 조작 제어",
              abstract: "휴머노이드가 실제 환경에서 물체를 다루려면 두 가지가 함께 필요하다. 시연과 시뮬레이션으로 학습한 정책의 범용성, 그리고 관절 한계·충돌·접촉력 같은 구속조건을 매 순간 지키는 최적제어의 보장성이다. 이 발표는 발표자가 故 박재흥 교수님의 지도로 DYROS에서 수행한 전신 제어와 작업 우선순위 제어 연구에서 출발해, 경희대학교 RCI Lab에서 이를 학습 기반 정책과 결합해 온 과정을 정리한다. 먼저 샘플링 기반 예측 제어(MPPI)가 등식·부등식·접촉 렌치·우선순위 구속을 모든 rollout에서 실시간으로 정확히 만족하도록 하는 방법을 소개한다. 여러 대의 휴머노이드가 한 물체를 맞잡고 좁은 통로를 지나는 경로 계획도 함께 다룬다. 다음으로 Diffusion Policy와 VLA 같은 사전학습 정책을 다시 학습하지 않고 추론·실행 단계에서 최적제어와 힘 정보로 보정하는 방법, 그리고 무게를 모르는 물체를 운반하는 휴머노이드 전신 loco-manipulation을 다룬다. 각 방법은 양팔 매니퓰레이터와 Unitree H1-2·G1 휴머노이드 실기 결과와 함께 보인다. 마지막으로 최적제어와 학습을 동역학·구속조건·비용이라는 같은 문제의 다른 풀이로 보는 관점에서, 휴머노이드 연구를 시작하는 학생들이 함께 공부하면 좋을 방향을 제안한다.",
            },
          ],
        },
        { time: "14:15–14:30", title: "조규진 교수", topic: "바이오닉 핸드에서 로봇 핸드로", org: "서울대학교 기계공학부 · 비아이로보틱스 실험실 · 로보틱스연구소장", link: "비아이로보틱스 실험실", url: "https://www.biorobotics.snu.ac.kr/" },
        { time: "14:30–14:45", title: "휴식", pause: true },
        { time: "14:45–15:00", title: "최종현 교수", topic: "Adapting actions to changing environments by vision and language", org: "서울대학교 전기·정보공학부 · 기계 인지 및 추론 연구실", link: "기계 인지 및 추론 연구실", url: "https://snumprlab.github.io/" },
        { time: "15:00–15:15", title: "박수한 교수", topic: "우리가 그리고 휴머노이드가 꿈꾸는 자율조작", org: "광운대학교 로봇학부 · 동적로봇 및 자율조작 연구실", link: "동적로봇 및 자율조작 연구실", url: "https://drl.kw.ac.kr/" },
        { time: "15:15–15:30", title: "김준형 박사", topic: "한국기계연구원(KIMM)의 휴머노이드 로봇 개발 현황", org: "한국기계연구원 AI로봇연구소 첨단로봇연구센터", link: "한국기계연구원 AI로봇연구소 첨단로봇연구센터", url: "https://www.kimm.re.kr/sub010204" },
        { time: "15:30–15:45", title: "휴식", pause: true },
        { time: "15:45–16:00", title: "도재영 교수", org: "서울대학교 전기·정보공학부 · 인공지능 및 빅데이터 시스템 연구실", link: "인공지능 및 빅데이터 시스템 연구실", url: "https://aidas.snu.ac.kr/" },
        { time: "16:00–16:15", title: "임대규 박사", topic: "Lab2Real Gap: 휴머노이드 기업이 풀어야 할 문제들", org: "로브로스 · 최고AI책임자", link: "로브로스", url: "https://www.robros.co.kr/" },
        { time: "16:15–16:30", title: "신동준 교수", topic: "Beyond “Advanced Robotics”", org: "연세대학교 기계공학부 · 인간중심AI로보틱스 연구실", link: "인간중심AI로보틱스 연구실", url: "https://hcr.yonsei.ac.kr/" },
        { time: "16:30–17:00", title: "심포지엄 마무리 및 폐회", pause: true },
      ],
    },
    {
      title: "2부 · 故 박재흥 교수 추모식",
      time: "17:00–18:00",
      location: venue,
      items: [],
    },
  ];

  // 메인 페이지(speakers.js)도 이 일정을 그대로 가져다 씀
  window.EVENT_PROGRAM = program;

  const panel = document.getElementById("event-program");
  if (!panel) return;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  const pending = "추가 예정";

  function talkCard(talk, index) {
    const card = element("li", "talk-card", "");
    const profile = element("div", "talk-profile", "");
    const photo = element("div", "talk-photo", "사진 추가 예정");
    if (talk.photo) {
      const image = document.createElement("img");
      image.src = talk.photo;
      image.alt = talk.name ? `${talk.name} 사진` : "발표자 사진";
      image.loading = "lazy";
      photo.replaceChildren(image);
    }
    const name = [talk.name, talk.honorific].filter(Boolean).join(" ");
    const affiliation = [talk.affiliation, talk.role].filter(Boolean).join(" · ");
    const profileText = element("div", "talk-profile-text", "");
    profileText.append(
      element("h3", "talk-name", name || `발표자 ${index + 1} · ${pending}`),
      element("p", "talk-affiliation", affiliation || `소속·직함 ${pending}`),
    );
    profile.append(photo, profileText);

    const talkInfo = element("dl", "talk-info", "");
    talkInfo.append(
      element("dt", "", "발표 제목"),
      element("dd", "", talk.title || pending),
      element("dt", "", "초록"),
      element("dd", "", talk.abstract || pending),
    );
    card.append(profile, talkInfo);
    return card;
  }

  for (const { title, time, location, items, transition } of program) {
    const part = element("section", "program-part", "");
    const header = element("header", "program-header", "");
    header.append(
      element("h2", "program-title", title),
      element("p", "program-meta sans", time),
    );
    const list = element("ul", "program-list sans", "");
    for (const item of items) {
      const entry = document.createElement("li");
      const row = element(item.talks ? "summary" : "div", item.pause ? "program-row program-pause" : item.muted ? "program-row program-muted" : "program-row", "");
      const label = element("span", "program-item", item.pause ? item.title : "");
      if (!item.pause) {
        // 이름은 크게, 직위(교수·박사·대표)는 소속처럼 작게
        const [who, ...rank] = item.title.split(" ");
        label.append(element("span", "program-name", who));
        if (rank.length) label.append(" ", element("span", "program-rank", rank.join(" ")));
      }
      if (item.org) {
        const org = element("span", "program-org", "");
        const at = item.link && item.url ? item.org.indexOf(item.link) : -1;
        if (at < 0) {
          org.textContent = item.org;
        } else {
          const a = element("a", "program-link", item.link);
          a.href = item.url;
          a.target = "_blank";
          a.rel = "noopener";
          org.append(item.org.slice(0, at), a, item.org.slice(at + item.link.length));
        }
        label.append(org);
      }
      if (item.topic) label.append(element("span", "program-topic", item.topic));
      row.append(element("span", "program-time", item.time), label);
      if (item.note) row.append(element("span", "program-note", item.note));
      if (item.talks) {
        const disclosure = element("details", "talk-disclosure", "");
        const talks = element("ol", "talk-list", "");
        talks.append(...item.talks.map(talkCard));
        disclosure.append(row, talks);
        entry.append(disclosure);
      } else {
        entry.append(row);
      }
      list.append(entry);
    }
    part.append(header);
    if (items.length) part.append(list);
    if (transition) part.append(element("p", "program-transition sans", transition));
    panel.append(part);
  }
})();
