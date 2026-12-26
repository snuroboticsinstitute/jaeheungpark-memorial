(() => {
  const speakers = [
    { name: "Frank C. Park", org: "Professor, Dept. of Mechanical Engineering, SNU · Associate Director for Research, Robotics Institute", lab: "Robotics Laboratory", url: "https://sites.google.com/robotics.snu.ac.kr/fcp/", photo: "../assets/speakers/park-frankchongwoo.jpg" },
    { name: "Nojun Kwak", org: "Professor, Dept. of Intelligence and Information, SNU", lab: "Machine Intelligence and Pattern Analysis Lab", url: "https://mipal.snu.ac.kr/", photo: "../assets/speakers/kwak-nojun.jpg" },
    { name: "Yong-Lae Park", org: "Professor, Dept. of Mechanical Engineering, SNU · Robotics Institute", lab: "Soft Robotics and Bionics Lab", url: "https://softrobotics.snu.ac.kr/", photo: "../assets/speakers/park-yonglae.jpg" },
    { name: "Jun Ki Lee", org: "Research Professor, AI Institute, SNU", lab: "Biointelligence Lab", url: "https://bi.snu.ac.kr/", photo: "../assets/speakers/lee-junki.jpg" },
    { name: "Dr. Yisoo Lee", org: "Principal Researcher, Center for Humanoid Research, Korea Institute of Science and Technology (KIST)", url: "https://sites.google.com/view/kist-arc/home/people/pi-profile", photo: "../assets/speakers/lee-yisoo.jpg" },
    { name: "Sungmoon Hur", org: "CEO, Blue Robin (a spin-off of DYROS Lab, SNU)", url: "https://www.bluerobin.co.kr/", photo: "../assets/speakers/hur-sungmoon.jpg" },
    { name: "Hanbyul Joo", org: "Professor, Dept. of Computer Science and Engineering, SNU · Robotics Institute", lab: "Visual Computing Lab", url: "https://jhugestar.github.io/", photo: "../assets/speakers/joo-hanbyul.jpg" },
    { name: "Dongjun Lee", org: "Professor, Dept. of Mechanical Engineering, SNU · Robotics Institute", lab: "Interactive & Networked Robotics Lab (INRoL)", url: "https://www.inrol.snu.ac.kr/", photo: "../assets/speakers/lee-dongjun.jpg" },
    { name: "Sanghyun Kim", org: "Professor, Dept. of Mechanical Engineering, Kyung Hee University", lab: "RCI Lab", url: "https://rcilab.khu.ac.kr/", photo: "../assets/speakers/kim-sanghyun.jpg" },
    { name: "Kyu-Jin Cho", org: "Professor, Dept. of Mechanical Engineering, SNU · Director, Robotics Institute", lab: "BioRobotics Laboratory", url: "https://www.biorobotics.snu.ac.kr/", photo: "../assets/speakers/cho-kyujin.jpg" },
    { name: "Jonghyun Choi", org: "Professor, Dept. of Electrical and Computer Engineering, SNU · Robotics Institute", lab: "Machine Perception & Reasoning Lab", url: "https://snumprlab.github.io/", photo: "../assets/speakers/choi-jonghyun.jpg" },
    { name: "Suhan Park", org: "Professor, School of Robotics, Kwangwoon University", lab: "DREAM Lab", url: "https://drl.kw.ac.kr/", photo: "../assets/speakers/park-suhan.jpg" },
    { name: "Dr. Junhyung Kim", org: "Researcher, Korea Institute of Machinery and Materials (KIMM)", url: "https://www.kimm.re.kr/sub010204", photo: "../assets/speakers/kim-junhyung.jpg" },
    { name: "Jaeyoung Do", org: "Professor, Dept. of Electrical and Computer Engineering, SNU · Robotics Institute", lab: "AIDAS Lab", url: "https://aidas.snu.ac.kr/", photo: "../assets/speakers/do-jaeyoung.jpg" },
    { name: "Daegyu Lim", org: "Chief AI Officer, ROBROS", url: "https://www.robros.co.kr/", photo: "../assets/speakers/lim-daegyu.jpg" },
    { name: "Dongjun Shin", org: "Professor, Dept. of Mechanical Engineering, Yonsei University", lab: "Human-Centered AI Robotics Lab", url: "https://hcr.yonsei.ac.kr/", photo: "../assets/speakers/shin-dongjun.jpg" },
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  const compact = document.getElementById("event-speakers");
  if (compact) {
    compact.classList.add("ev-timeline");
    for (const part of window.EVENT_PROGRAM || []) {
      for (const item of part.items || []) {
        const row = element("li", item.pause ? "ev-sp ev-sp-pause" : "ev-sp");
        row.append(element("span", "ev-sp-time", item.time), element("span", "ev-sp-name", item.title));
        if (item.org) {
          const keynote = " · Keynote";
          const org = element("span", "ev-sp-org", item.org.replace(keynote, ""));
          if (item.org.includes(keynote)) org.append(element("span", "ev-sp-tag", "Keynote"));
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
    const photo = element("div", "talk-photo", person.photo ? "" : "Photo to be added");
    if (person.photo) {
      const image = document.createElement("img");
      image.src = person.photo;
      image.alt = `Photo of ${person.name}`;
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
