// 영문 추모글. 국문 tributes.js를 먼저 읽고, 여기 적힌 글만 영문으로 바꿔 보여 줌
// body가 있으면 전문 번역, 없으면 인용문과 국문 원문 링크만 나옴
(() => {
  const ICROS = "From the special tribute to Professor Jaeheung Park in the magazine of the Institute of Control, Robotics and Systems (ICROS), Korea";
  const BLOG = "From “Remembering Professor Jaeheung Park,” blog of the Graduate School of Convergence Science and Technology, SNU (July 20, 2026)";
  const WORLD = "Colleagues Around the World", WORKED = "People He Worked With", STUDENTS = "Students", FACULTY = "SNU Faculty Colleagues", FAMILY = "Family";
  const STUDENT = "Student of Professor Park";
  const DII = "Professor, Dept. of Intelligence and Information, SNU";

  const en = {
    "khatib": { group: WORLD, name: "Oussama Khatib", role: "Director, Stanford Robotics Lab, Stanford University", source: "Tribute from the Stanford Robotics Lab", original: true,
      key: "Jaeheung’s work helped shape modern robotics, but it was his character that strengthened our community.",
      note: "", cardalt: "Professor Oussama Khatib and Professor Jaeheung Park" },
    "sentis": { group: WORLD, name: "Luis Sentis", role: "Professor, The University of Texas at Austin · Fellow Ph.D. student at Stanford (2000–2005)", source: "Excerpts from the memorial talk script for IEEE-RAS Humanoids 2026 (Santa Clara, December 8, 2026) and a LinkedIn tribute (June 26, 2026)", original: true,
      key: "We co-created Whole-Body Control for humanoid robots. We built the mathematical framework that still powers humanoids today.",
      note: "The talk excerpts come from the written script and may differ slightly from the talk as given.",
      seps: { 0: "From the memorial talk at Humanoids 2026 · December 8, 2026", 2: "From the LinkedIn tribute · June 26, 2026" },
      figs: { 1: { img: "../assets/sentis-park.jpg?v=2", alt: "Professor Luis Sentis and Professor Jaeheung Park, Humanoids 2023, Austin", cap: "Professor Luis Sentis and Professor Jaeheung Park, Humanoids 2023, Austin" } },
      linklabel: "Read the original on LinkedIn", cardimg: "../assets/paper-wbc-en.jpg", cardalt: "Paper: Whole-Body Dynamic Behavior and Control of Human-Like Robots, one of the most cited papers in the International Journal of Humanoid Robotics, by Khatib, Sentis, Park and Warren, 2004",
      postalt: "Three people smiling with their joined hands raised high" },
    "ieee": { group: WORLD, name: "Frank Park · Oussama Khatib · Nancy Amato · Aude Billard · Kyujin Cho", role: "Co-authors, IEEE Robotics and Automation Society tribute", source: "IEEE Robotics & Automation Magazine, September 2026 · “In Memoriam: Jaeheung Park (1973–2026)” (excerpt)", original: true,
      key: "A leading authority on whole-body humanoid control as well as avatar robotics and human–robot interaction, he combined expertise in robotics, control theory, AI, and mechanics to develop advanced robotic platforms.",
      note: "© 2026 IEEE. The original is also available as a PDF below.", cardalt: "Opening of “In Memoriam: Jaeheung Park” in the IEEE magazine", letterlabel: "Opening of the IEEE original (image)", letteralt: "Opening of “In Memoriam: Jaeheung Park” in the IEEE magazine" },
    "sh-park": { group: WORKED, name: "Suhan Park", role: "Assistant Professor, School of Robotics, Kwangwoon University", source: ICROS,
      key: "Behind that single step and that single movement of the hand lay the time countless researchers had spent on experiments, failures and corrections, over and over again.",
      cardalt: "Team SNU’s robot holding a drill at the DARPA Robotics Challenge", videolabel: "Watch the DARPA Robotics Challenge video (YouTube)",
      body: [
        "[DARPA Robotics Challenge Finals]",
        "With barely 20 seconds left on the clock, the power tool in THORMANG’s hand finally broke through the wall. As a piece of the wall fell away and the task was confirmed a success, the spectators burst into applause, and the members of Team SNU, who had been watching from the operator station with bated breath, rose from their seats and cheered with them. To human eyes, the robot’s movements over those 60 minutes may have seemed slow. But behind that single step and that single movement of the hand lay the time countless researchers had spent on experiments, failures and corrections, over and over again. The final result was 4 points in 59 minutes and 33 seconds, 12th among 23 teams from around the world.",
        "The DARPA Robotics Challenge (DRC) was a disaster-response robotics competition conceived after the 2011 Fukushima nuclear accident in Japan. In place of people, robots had to carry out a series of tasks in a hard-to-reach site: driving a vehicle, opening a door, turning a valve, cutting through a wall, and crossing rubble and stairs. Because the scenario assumed the unstable communications of a real disaster, a key goal was to combine human judgment with robot autonomy so that the robot could keep working reliably even when communication was limited.",
        "To Professor Park, a robot was not a machine that competes with people or pushes them aside. It was closer to a colleague, one that takes on work too difficult or dangerous for people and extends the physical abilities of someone far away. He was drawn to humanoids not simply because they look like us, but because their form can be put to work in an environment built around the human body, with its stairs, doors and tools, without altering the facilities. Sending a humanoid into a disaster site no person could enter, the DRC embodied the social role he envisioned for robots. It was also a chance to see whether the walking, manipulation, perception and teleoperation technologies studied separately in the lab could work as one system in a real environment.",
        "Professor Park and his team received THORMANG, a humanoid built by ROBOTIS, and began actual experiments in January 2015, just five months before the finals. Unlike teams around the world that had spent years developing their own robots, Team SNU had to do everything in a short time, from learning the robot’s characteristics to designing its walking and manipulation motions, environment perception, communication system and user interface, and then integrate it all into one system. Unless they resolved the delays and errors that appeared when the technologies were connected, the real tasks could not succeed.",
        "Team SNU tackled these problems by dividing the work according to expertise. Professor Park’s group took charge of whole-body control, task motions and overall system integration; Professor Nojun Kwak’s group handled environment and object recognition; and SimLab, a robot simulator company, was responsible for communication and the user interface. At the Advanced Institutes of Convergence Technology, the team built a test environment with doors, valves and walls resembling the real course. They repeated the same motions, analyzed countless failures, and corrected the robot’s posture, forces, paths and order of manipulation one by one.",
        "In the on-site rehearsal just before the finals, THORMANG lost its balance while opening the door and fell, breaking its right arm. It was a serious setback on the eve of the competition, but the team replaced the arm with a spare they had brought from Korea just in case, checked step by step that the new hardware worked with the control system, and put THORMANG back on the starting line. In the finals THORMANG never fell. It did not complete the entire course, but it succeeded in driving the vehicle, opening the door, turning the valve and cutting through the wall. The wall task in particular, completed with almost all the time used up, remains a symbol of a Team SNU that did not give up until the last moment."
      ] },
    "kimdh": { group: STUDENTS, name: "Donghyeon Kim", role: "Ph.D., 1X Technologies · Student of Professor Park", source: ICROS + " (recollection quoted in a chapter compiled by Suhan Park and Sungmoon Hur)",
      key: "I’ve always thought of our lab as a little world Professor Park created for us. And I don’t think it’s a coincidence that this little world is filled with such good people.",
      cardalt: "Researchers with Team SNU’s robot on the set of a ramen commercial",
      body: [
        "I caught COVID-19 in the United States, where the avatar competition was being held. Even after the competition ended and the rest of the team had returned to Korea, the professor did not leave me there alone. He stayed with me in the United States until I had fully recovered, and he personally contacted my parents in Korea to explain the situation and reassure them.",
        "Only now that I have a child of my own do I understand that he was treating me with the heart of a parent. I was probably not a special student, but I trusted him and tried to follow him as I would a father. At the funeral, I believe I called him a good father, a good husband and a good teacher. He was a good teacher to me, and he was also a good father to me.",
        "There are many truly good people in our lab. I think of our lab as a small society the professor created, and I do not believe it is a coincidence that this small society is made up of good people. The heart and the attitude with which he treated others became the culture of the lab, and within it we learned not only how to do research but also how to live together. Thank you."
      ] },
    "leeisu": { group: WORKED, name: "Yisoo Lee", role: "Principal Researcher, Center for Humanoid Research, KIST · His student from 2010", source: ICROS,
      key: "If the research was needed, he never shied away from it, however much time and effort it took. He avoided so-called “cost-effective” research that easily becomes a paper but is never put to real use." },
    "kimsh": { group: WORKED, name: "Sanghyun Kim", role: "Professor, Dept. of Mechanical Engineering, Kyung Hee University · " + STUDENT, source: ICROS,
      key: "His philosophy of education can be summed up as “theory and practice, side by side.” He consistently believed that robotics is not completed in equations; it is proven only when a real machine moves." },
    "sh-heo": { group: WORKED, name: "Sungmoon Hur", role: "CEO, Blue Robin", source: ICROS,
      key: "A robotics competition is where real problems in society become concrete research goals, and where we find out whether technology developed in the lab actually helps people in the real world." },
    "gs-ahnjh": { group: FACULTY, name: "Jung Ho Ahn", role: DII, source: BLOG,
      key: "To the very end, he worried about his students’ futures, hoping to help even one more of them move on to the next stage of their lives in time. I was deeply moved by his passion and kindness.",
      cardalt: "Team SNU at the DARPA Robotics Challenge",
      body: [
        "Our colleague passed away today. (I am writing this on a flight to the United States for a business trip, so by now it has become yesterday.)",
        "Our fields were different (EE vs. AA), but we graduated from the same university (SNU) and the same graduate school (Stanford), and in the same year we both joined a newly created department at our alma mater. Humanoids were something I knew only as Honda’s ASIMO and Korea’s HUBO, things I had seen a few times on television. In those days, people who studied them were rare, not only at SNU but in Korea, and indeed in the world. Our department had just two full-time faculty members, and I watched with real envy as so many students came to study with him.",
        "I had chosen computer architecture because I was no good at mathematics, but I served on the thesis committees of more of his students than I could count on my fingers and toes, and I heard the words “inverse kinematics” and “whole-body control” until they rang in my ears. Later, when other professors working on vision and artificial intelligence joined the department, I gave up my place as his “buddy.” Still, I learned a great deal from watching him take on autonomous driving and the disaster-robot challenge, and I could feel the standing of our department and our graduate school rising.",
        "While supervising many students, he served the graduate school as vice dean for four years in a row. After resting for only a few months, he went on to serve as associate director of the AI Institute as well. He kindly told me about the trials of posts that come with the word “vice.” He entered competitions, chaired a conference and founded a company. As our careers grew, all of us became busier, and the memories of worrying about the graduate school over grilled meat, chatting in a pub and singing together slowly faded. Even so, though he must have been busy raising two children, he never missed a gathering.",
        "Then, with COVID as our excuse, meetings in person became rare, and it became natural to ask after one another through a Zoom screen. As COVID dragged on, even those greetings disappeared, and after it ended, remote meetings remained the routine out of inertia. I grew careless even about reading his complexion from the small image on the screen. While I served as dean from 2022 to 2024, how many times did I see him, and how deeply did we talk? We had grown distant beyond comparison with the early days of the graduate school. Still, when I first met his two grown sons, the paths they had taken in life did not feel unfamiliar to me, and that eases my self-reproach a little.",
        "At some point after COVID, watching the robots of Boston Dynamics, Unitree and Tesla, I realized how natural the whole-body control of humanoids had become. His research, too, had moved to control based on deep learning, and thanks to his students’ thesis defenses I was able to experience this new era earlier than most, a little behind the scenes. Computer architecture also deals with robots, at the forefront of emerging applications, and I had hoped that one day we might do joint research. That never came to be. But I will carry on the value of convergence, the founding spirit of our graduate school, and try before it is too late.",
        "Even as he suffered from illness, he did not let us see it. I was deeply moved by his passion and kindness: to the very end, he worried about his students’ futures, hoping to help even one more of them move on to the next stage of their lives in time. We, his colleagues, will carry on his will and devote ourselves to the advancement of Seoul National University and our country.",
        "The name of our department has changed over the years, from Intelligent Convergence Systems to Transdisciplinary Studies to Intelligence and Information, but through all that time you were always with us. Professor Jaeheung Park, rest in peace. I miss you."
      ] },
    "parkby": { group: STUDENTS, name: "Beomyeong Park", role: "Ph.D., IHMC · " + STUDENT, source: ICROS,
      key: "As we prepared for the DARPA Robotics Challenge Finals, Professor Park was with his students from beginning to end." },
    "hj-path": { group: WORKED, name: "Hyunjun Park", role: "Principal Researcher, LG Innotek", source: ICROS,
      key: "He was one of the leading robotics researchers of our time, advancing Korean robotics by pioneering whole-body control for humanoids and avatar robot platforms." },
    "gs-leehk": { group: FACULTY, name: "Howard Lee", role: "Dean, Graduate School of Convergence Science and Technology, SNU", source: BLOG,
      key: "Professor Park, who was always smiling and loved to give generously to those around him." },
    "gs-kwonkj": { group: FACULTY, name: "Gahgene Gweon", role: "Chair, Dept. of Intelligence and Information, SNU", source: BLOG,
      key: "I was so grateful that he took me aside to talk about what I should consider important in order to grow as a professor." },
    "gs-leegg": { group: FACULTY, name: "Kyogu Lee", role: DII, source: BLOG,
      key: "He always swam in the mornings, and he used to say with a smile that his goal was to finish a triathlon one day." },
    "gs-leewj": { group: FACULTY, name: "Wonjong Rhee", role: DII, source: BLOG,
      key: "The smile and warmth at the corners of his mouth: that is how I always picture him." },
    "gs-leejs": { group: FACULTY, name: "Joongseek Lee", role: DII, source: BLOG,
      key: "Always at the center of our group of professors, with an easy face and a gentle smile: that was Professor Park." },
    "gs-parkwc": { group: FACULTY, name: "Won Cheol Park", role: "Professor, Dept. of Applied Bioengineering, SNU", source: BLOG,
      key: "The warmth with which he cared for his students and colleagues will long remain in all our memories." },
    "gs-limhj": { group: FACULTY, name: "Hyung-Jun Im", role: "Professor, Dept. of Molecular Medicine and Biopharmaceutical Sciences, SNU", source: BLOG,
      key: "I never once heard him say anything negative or harsh. Even in situations where I would have complained loudly, I think all he ever said was, “That’s a tricky one.”" },
    "gs-leeih": { group: FACULTY, name: "Inho Lee", role: "Professor, Pusan National University", source: BLOG,
      key: "You were a bright lighthouse to me. I will keep moving forward with you in my thoughts." },
    "gs-chohm": { group: FACULTY, name: "Hyun-Min Joe", role: "Professor, Kyungpook National University", source: BLOG,
      key: "I will long remember your warm heart and your passion for scholarship." },
    "gs-limym": { group: STUDENTS, name: "Yumin Lim", role: "Doctoral student · “My First Lab, and a Return to Robotics That Felt Like Fate”", source: BLOG,
      key: "I have come to realize just how precious the research and passion of someone like Professor Park are to our field today: someone who truly knew robots, and who could understand and control them and their dynamics at a fundamental level.",
      cardalt: "Researchers testing red humanoid legs in the lab",
      body: [
        "DYROS and Professor Jaeheung Park, whom I met in the summer of 2018 through the internship program of SNU’s Graduate School of Convergence Science and Technology, were the first page of my life in research. It was only a short vacation, but his outstanding ability and the warmth with which he looked after his students left a deep impression on me. That my first experience of a lab was DYROS has always been a source of great pride.",
        "Later, while working on deep learning and pure AI in the research division of a large company, I began to feel doubt and skepticism toward AI that only gives answers as software on a screen. I came to the conclusion that to be of real help in people’s lives, we need something that physically moves: a robot. So I left the company and took the path of robotics research. Once I had turned toward robots, the fact that my research had begun at Professor Park’s DYROS felt like more than coincidence; it felt like fate. I am truly fortunate and grateful to have learned even a little of the fundamentals of robotics from him as an undergraduate.",
        "As physical AI draws attention, more and more attempts rely on deep learning alone, without a deep understanding of robots. And so I have come to realize just how precious the research and passion of someone like Professor Park are to our field today: someone who truly knew robots, and who could understand and control them and their dynamics at a fundamental level. He gave more interest and passion to robotics than anyone, and proved it through excellent research and through the challenges he took on. It saddens me deeply that he left us so early.",
        "The warm guidance and character his students remember, and the great footsteps he left in the research community, will be remembered forever. Professor Park, thank you always for filling the first page of my research with good memories. I hope you can lay down your heavy burdens there and rest in peace."
      ] },
    "gs-limgb": { group: STUDENTS, name: "Gyu Beom Im", role: STUDENT, source: BLOG,
      key: "As an undergraduate full of passion but short on skill, I happened to hear about an internship at the lab and applied." },
    "gs-choyh": { group: STUDENTS, name: "Yonghyun Jo", role: STUDENT, source: BLOG,
      key: "I will never forget how you gave me the chance to study the field I love and opened the way for me." },
    "gs-parkhj": { group: STUDENTS, name: "Hyeonjun Park", role: STUDENT, source: BLOG,
      key: "Your clock stopped far too soon, but I will treasure your warm smile and your kind teaching all my life." },
    "gs-kimjh": { group: STUDENTS, name: "Junhyung Kim", role: STUDENT, source: BLOG,
      key: "My beloved advisor, forever. I will work hard in academia to honor your name and never bring shame to it." },
    "gs-kimsh2": { group: STUDENTS, name: "Sanghyun Kim", role: "Kyung Hee University · " + STUDENT, source: BLOG,
      key: "I will see the project you left us through to the very end." },
    "gs-parksh": { group: STUDENTS, name: "Sanghyuk Park", role: STUDENT, source: BLOG,
      key: "I am so proud to have been your student." },
    "gs-parkby2": { group: STUDENTS, name: "Beomyeong Park", role: STUDENT, source: BLOG,
      key: "Those of us you taught will work hard in our research and help one another, so that we never bring shame to your name." },
    "gs-leesy": { group: STUDENTS, name: "SangYup Lee", role: STUDENT, source: BLOG,
      key: "When I was worried about graduating, and when finding a job felt hopeless, he gave me courage and encouragement." },
    "gs-junsh": { group: STUDENTS, name: "Suhyun Jeon", role: STUDENT, source: BLOG,
      key: "I will not forget the warm teaching and consideration with which you looked after each and every student." },
    "gs-parksuh": { group: STUDENTS, name: "Suhan Park", role: STUDENT, source: BLOG,
      key: "Most of all, I was truly happy at our dinners together. Those evenings of talking openly over lamb skewers were the memory I missed most, even after I graduated." },
    "family": { group: FAMILY, name: "Yoonhyung Cho", role: "Wife of Professor Park · “Remembering you, a good husband, a good father and a good teacher”", source: ICROS,
      key: "On the laptop screen he was looking at until his last moments were traces of a student’s paper he had been reviewing, along with the lecture notes and course schedule he had been writing for his next class." }
  };

  const path = (p) => (p ? p.replace(/^\.\//, "../") : p);
  const list = tributes.filter((t) => en[t.id]).map((t) => {
    const e = en[t.id];
    const partial = !e.original && !e.body;
    return Object.assign({}, t, {
      keyen: "", leaden: "", leadko: "", lang: "en",
      cardimg: path(t.cardimg), letter: path(t.letter), pdf: path(t.pdf), videoposter: path(t.videoposter), postimg: path(t.postimg),
      note: e.original ? "" : partial ? "This tribute was written in Korean. Only the excerpt above has been translated." : "Translated from the Korean.",
      ko: !e.original, partial,
    }, e, { body: e.original ? t.body.map((b) => b[0]) : e.body || [] });
  });
  tributes.splice(0, tributes.length, ...list);
})();
