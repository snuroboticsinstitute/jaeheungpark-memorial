(() => {
  // 발표자 명단 (표시 순서 = 이 목록 순서)
  // name: 이름, org: 소속과 직함 (직함은 소속 바로 뒤), lab: 연구실(교수만), url: 연구실 또는 회사·기관 홈페이지 (lab이 있으면 연구실 이름에, 없으면 소속에 링크), photo: 사진 경로 (없으면 비워 두기)
  // 메인 페이지와 시간표 페이지의 이름·소속·직함은 event-schedule.js에서 고침
  const speakers = [
    { name: "박종우", org: "서울대학교 기계공학부 교수 · 로보틱스연구소 연구부소장", lab: "로보틱스 연구실 (Robotics Laboratory)", url: "https://sites.google.com/robotics.snu.ac.kr/fcp/", photo: "./assets/speakers/park-frankchongwoo.jpg" },
    { name: "곽노준", org: "서울대학교 지능정보융합학과 교수", lab: "컴퓨터지능 및 패턴인식 연구실 (Machine Intelligence and Pattern Analysis Lab)", url: "https://mipal.snu.ac.kr/", photo: "./assets/speakers/kwak-nojun.jpg" },
    { name: "박용래", org: "서울대학교 기계공학부 교수 · 로보틱스연구소", lab: "소프트 로봇 및 바이오닉스 연구실 (Soft Robotics and Bionics Lab)", url: "https://softrobotics.snu.ac.kr/", photo: "./assets/speakers/park-yonglae.jpg" },
    { name: "이준기", org: "서울대학교 AI연구원 교수", lab: "바이오지능연구실 (Biointelligence Lab)", url: "https://bi.snu.ac.kr/", photo: "./assets/speakers/lee-junki.jpg" },
    { name: "이이수", org: "한국과학기술연구원(KIST) 휴머노이드연구단 박사", url: "https://sites.google.com/view/kist-arc/home/people/pi-profile", photo: "./assets/speakers/lee-yisoo.jpg" },
    { name: "허성문", org: "블루로빈 대표 · 서울대 DYROS 스핀오프", url: "https://www.bluerobin.co.kr/", photo: "./assets/speakers/hur-sungmoon.jpg" },
    { name: "주한별", org: "서울대학교 컴퓨터공학부 교수 · 로보틱스연구소", lab: "비주얼 컴퓨팅 연구실 (Visual Computing Lab)", url: "https://jhugestar.github.io/", photo: "./assets/speakers/joo-hanbyul.jpg" },
    { name: "이동준", org: "서울대학교 기계공학부 교수 · 로보틱스연구소", lab: "인터랙티브/네트워크 로보틱스 연구실 (INRoL)", url: "https://www.inrol.snu.ac.kr/", photo: "./assets/speakers/lee-dongjun.jpg" },
    { name: "김상현", org: "경희대학교 기계공학부 교수", lab: "로봇 제어 및 지능 연구실 (RCI Lab)", url: "https://rcilab.khu.ac.kr/", photo: "./assets/speakers/kim-sanghyun.jpg" },
    { name: "조규진", org: "서울대학교 기계공학부 교수 · 로보틱스연구소장", lab: "비아이로보틱스 실험실 (Bioinspired Embodied Intelligence Robotics Lab)", url: "https://www.biorobotics.snu.ac.kr/", photo: "./assets/speakers/cho-kyujin.jpg" },
    { name: "최종현", org: "서울대학교 전기·정보공학부 교수 · 로보틱스연구소", lab: "기계 인지 및 추론 연구실 (Machine Perception & Reasoning Lab)", url: "https://snumprlab.github.io/", photo: "./assets/speakers/choi-jonghyun.jpg" },
    { name: "박수한", org: "광운대학교 로봇학부 교수", lab: "동적로봇 및 자율조작 연구실 (DREAM Lab)", url: "https://drl.kw.ac.kr/", photo: "./assets/speakers/park-suhan.jpg" },
    { name: "김준형", org: "한국기계연구원 AI로봇연구소 첨단로봇연구센터 박사", url: "https://www.kimm.re.kr/sub010204", photo: "./assets/speakers/kim-junhyung.jpg" },
    { name: "도재영", org: "서울대학교 전기·정보공학부 교수 · 로보틱스연구소", lab: "인공지능 및 빅데이터 시스템 연구실 (AIDAS Lab)", url: "https://aidas.snu.ac.kr/", photo: "./assets/speakers/do-jaeyoung.jpg" },
    { name: "임대규", org: "로브로스 최고AI책임자", url: "https://www.robros.co.kr/", photo: "./assets/speakers/lim-daegyu.jpg" },
    { name: "신동준", org: "연세대학교 기계공학부 교수", lab: "인간중심AI로보틱스 연구실 (Human-Centered AI Robotics Lab)", url: "https://hcr.yonsei.ac.kr/", photo: "./assets/speakers/shin-dongjun.jpg" },
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // 메인 페이지 발표 일정: event-schedule.js의 이름·소속·주제를 그대로 씀
  const compact = document.getElementById("event-speakers");
  if (compact) {
    compact.classList.add("ev-timeline");
    for (const part of window.EVENT_PROGRAM || []) {
      for (const item of part.items || []) {
        const row = element("li", item.pause ? "ev-sp ev-sp-pause" : "ev-sp");
        row.append(element("span", "ev-sp-time", item.time), element("span", "ev-sp-name", item.title));
        if (item.org) {
          const keynote = " · 기조강연";
          const org = element("span", "ev-sp-org", item.org.replace(keynote, ""));
          if (item.org.includes(keynote)) org.append(element("span", "ev-sp-tag", "기조강연"));
          row.append(org);
        }
        if (item.topic) row.append(element("span", "ev-sp-topic", item.topic));
        compact.append(row);
      }
    }
  }

  function link(href, text) {
    const a = element("a", "speaker-link", text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  const list = document.getElementById("speaker-list");
  if (!list) return;

  for (const person of speakers) {
    const card = element("li", "speaker-card");
    const photo = element("div", "talk-photo", person.photo ? "" : "사진 추가 예정");
    if (person.photo) {
      const image = document.createElement("img");
      image.src = person.photo;
      image.alt = `${person.name} 사진`;
      image.loading = "lazy";
      photo.append(image);
    }
    const text = element("div", "speaker-text");
    const name = element("h2", "speaker-name", person.name);
    const org = element("p", "speaker-org", person.lab || !person.url ? person.org : "");
    if (!person.lab && person.url) org.append(link(person.url, person.org));
    text.append(name, org);
    if (person.lab) {
      const lab = element("p", "speaker-lab", person.url ? "" : person.lab);
      if (person.url) lab.append(link(person.url, person.lab));
      text.append(lab);
    }
    card.append(photo, text);
    list.append(card);
  }
})();
