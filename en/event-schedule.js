(() => {
  const venue = "Haedong Advanced Engineering Building 2nd Floor, Seoul National University";
  const program = [
    {
      title: "Part 1 - Symposium",
      topic: "The Challenges He Left Us: The Road to the True Humanoid",
      time: "10:00–17:00",
      location: venue,
      items: [
        { time: "10:00–10:05", title: "Opening and Welcoming Remarks", pause: true },
        { time: "10:05–10:30", title: "Frank C. Park", topic: "From Whole-Body Control to Avatars and Humanoids: The Legacy of Jaeheung Park", org: "Professor, Dept. of Mechanical Engineering, SNU · Robotics Laboratory · Keynote", link: "Robotics Laboratory", url: "https://sites.google.com/robotics.snu.ac.kr/fcp/" },
        { time: "10:30–10:45", title: "Nojun Kwak", topic: "Robot Agent Frameworks for Physical AI", org: "Professor, Dept. of Intelligence and Information, SNU · MIPA Lab", link: "MIPA Lab", url: "https://mipal.snu.ac.kr/" },
        { time: "10:45–11:00", title: "Yong-Lae Park", topic: "Soft Artificial Skin and Muscles for Future Humanoids", org: "Professor, Dept. of Mechanical Engineering, SNU · Soft Robotics and Bionics Lab", link: "Soft Robotics and Bionics Lab", url: "https://softrobotics.snu.ac.kr/" },
        { time: "11:00–11:15", title: "Break", pause: true },
        { time: "11:15–11:30", title: "Jun Ki Lee", topic: "Robot Foundation Model and Data Flywheel", org: "Research Professor, AI Institute, SNU · Biointelligence Lab", link: "Biointelligence Lab", url: "https://bi.snu.ac.kr/" },
        { time: "11:30–11:45", title: "Dr. Yisoo Lee", topic: "Reinforcement Learning for Walking Control of Our In-House Humanoid: Problems Faced and Research", org: "Principal Researcher, Center for Humanoid Research, Korea Institute of Science and Technology (KIST)", link: "Center for Humanoid Research, Korea Institute of Science and Technology (KIST)", url: "https://sites.google.com/view/kist-arc/home/people/pi-profile" },
        { time: "11:45–12:00", title: "Sungmoon Hur", topic: "Toward Robots That Help People: The Beginnings and Challenges of Blue Robin", org: "CEO, Blue Robin (a spin-off of DYROS Lab, SNU)", link: "Blue Robin", url: "https://www.bluerobin.co.kr/" },
        { time: "12:00–12:15", title: "Hanbyul Joo", topic: "From Human Motion to Humanoid Motion", org: "Professor, Dept. of Computer Science and Engineering, SNU · Visual Computing Lab", link: "Visual Computing Lab", url: "https://jhugestar.github.io/" },
        { time: "12:15–13:45", title: "Lunch", pause: true },
        { time: "13:45–14:00", title: "Dongjun Lee", topic: "Technical Challenges of Simulation for Humanoid Development", org: "Professor, Dept. of Mechanical Engineering, SNU · Interactive & Networked Robotics Lab (INRoL)", link: "Interactive & Networked Robotics Lab (INRoL)", url: "https://www.inrol.snu.ac.kr/" },
        {
          time: "14:00–14:15",
          title: "Sanghyun Kim", topic: "The Question Whole-Body Control Left Us: Satisfying Constraints in the Age of Learning",
          org: "Professor, Dept. of Mechanical Engineering, Kyung Hee University · RCI Lab", link: "RCI Lab", url: "https://rcilab.khu.ac.kr/",
          talks: [
            {
              name: "Sanghyun Kim",
              honorific: "",
              affiliation: "Professor, Dept. of Mechanical Engineering, Kyung Hee University · RCI Lab",
              photo: "../assets/shkim.jpg",
              title: "The Question Whole-Body Control Left Us: Satisfying Constraints in the Age of Learning",
              abstract: "Whole-body control of humanoids has long dealt with the problem of moving many joints together while respecting constraints such as joint limits, collisions and contact forces at every instant. Today learned policies generate a robot’s motion, but those policies do not guarantee that the constraints will hold. Starting from the whole-body control research the speaker carried out at DYROS under the guidance of the late Professor Jaeheung Park, this talk asks where and how constraints should be satisfied in the age of learning, and answers with this year’s work at the RCI Lab, Kyung Hee University. It presents, with results on real robots, methods for handling constraints directly within sampling-based predictive control (MPPI), for planning paths suited to the robot’s body and its surroundings, and for correcting learned policies such as Diffusion Policy and VLA with optimal control and force information, without retraining. Finally, viewing optimal control and learning as different solutions to the same problem, it suggests directions that students beginning humanoid research could study together.",
            },
          ],
        },
        { time: "14:15–14:30", title: "Kyu-Jin Cho", topic: "From Bionic Hands to Robot Hands", org: "Professor, Dept. of Mechanical Engineering, SNU · BioRobotics Laboratory · Director, Robotics Institute", link: "BioRobotics Laboratory", url: "https://www.biorobotics.snu.ac.kr/" },
        { time: "14:30–14:45", title: "Break", pause: true },
        { time: "14:45–15:00", title: "Jonghyun Choi", topic: "Adapting Actions to Changing Environments by Vision and Language", org: "Professor, Dept. of Electrical and Computer Engineering, SNU · Machine Perception & Reasoning Lab", link: "Machine Perception & Reasoning Lab", url: "https://snumprlab.github.io/" },
        { time: "15:00–15:15", title: "Suhan Park", topic: "Autonomous Manipulation: The Dream We Share with Humanoids", org: "Professor, School of Robotics, Kwangwoon University · DREAM Lab", link: "DREAM Lab", url: "https://drl.kw.ac.kr/" },
        { time: "15:15–15:30", title: "Dr. Junhyung Kim", topic: "Expanding the Motor Capabilities of Humanoids: From Stable Walking to Dynamic Whole-Body Motion", org: "Researcher, Korea Institute of Machinery and Materials (KIMM)", link: "Korea Institute of Machinery and Materials (KIMM)", url: "https://www.kimm.re.kr/sub010204" },
        { time: "15:30–15:45", title: "Break", pause: true },
        { time: "15:45–16:00", title: "Jaeyoung Do", topic: "Combining Physical Work with Intelligent Agents", org: "Professor, Dept. of Electrical and Computer Engineering, SNU · AIDAS Lab", link: "AIDAS Lab", url: "https://aidas.snu.ac.kr/" },
        { time: "16:00–16:15", title: "Daegyu Lim", topic: "The Lab2Real Gap: Problems Humanoid Companies Must Solve", org: "Chief AI Officer, ROBROS", link: "ROBROS", url: "https://www.robros.co.kr/" },
        { time: "16:15–16:30", title: "Dongjun Shin", topic: "Beyond “Advanced Robotics”", org: "Professor, Dept. of Mechanical Engineering, Yonsei University · Human-Centered AI Robotics Lab", link: "Human-Centered AI Robotics Lab", url: "https://hcr.yonsei.ac.kr/" },
        { time: "16:30–17:00", title: "Symposium Wrap-up & Closing", pause: true },
      ],
    },
    {
      title: "Part 2 - Memorial Service",
      topic: "Beyond the Humanoid Winter",
      time: "17:00–18:00",
      location: venue,
      items: [],
    },
  ];
  window.EVENT_PROGRAM = program;

  const panel = document.getElementById("event-program");
  if (!panel) return;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  const pending = "TBA";

  function talkCard(talk, index) {
    const card = element("li", "talk-card", "");
    const profile = element("div", "talk-profile", "");
    const photo = element("div", "talk-photo", "Photo to be added");
    if (talk.photo) {
      const image = document.createElement("img");
      image.src = talk.photo;
      image.alt = talk.name ? `Photo of ${talk.name}` : "Speaker photo";
      image.loading = "lazy";
      photo.replaceChildren(image);
    }
    const name = [talk.name, talk.honorific].filter(Boolean).join(" ");
    const affiliation = [talk.affiliation, talk.role].filter(Boolean).join(" · ");
    const profileText = element("div", "talk-profile-text", "");
    profileText.append(
      element("h3", "talk-name", name || `Speaker ${index + 1} · ${pending}`),
      element("p", "talk-affiliation", affiliation || `Affiliation ${pending}`),
    );
    profile.append(photo, profileText);

    const talkInfo = element("dl", "talk-info", "");
    talkInfo.append(
      element("dt", "", "Title"),
      element("dd", "", talk.title || pending),
      element("dt", "", "Abstract"),
      element("dd", "", talk.abstract || pending),
    );
    card.append(profile, talkInfo);
    return card;
  }

  for (const { title, topic, time, location, items, transition } of program) {
    const part = element("section", "program-part", "");
    const header = element("header", "program-header", "");
    const heading = element("h2", "program-title", title);
    if (topic) heading.append(element("span", "program-theme", topic));
    header.append(
      heading,
      element("p", "program-meta sans", time),
    );
    const list = element("ul", "program-list sans", "");
    for (const item of items) {
      const entry = document.createElement("li");
      const row = element(item.talks ? "summary" : "div", item.pause ? "program-row program-pause" : item.muted ? "program-row program-muted" : "program-row", "");
      const label = element("span", "program-item", item.pause ? item.title : "");
      if (!item.pause) {
        label.append(element("span", "program-name", item.title));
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
