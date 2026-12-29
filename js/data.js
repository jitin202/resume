/* Your content lives here: certificates, project, games, socials, marks.
   Loaded before main.js. */
/* ====================== YOUR CONTENT — edit here ====================== */
const certifications=[
  {image:'assets/images/cert-google.jpg',alt:'Google Student Ambassador Program 2026 Certificate of Participation for the Google Study Notebooks Understanding Session, Jitin Ruhela',issuer:'GOOGLE STUDENT AMBASSADOR PROGRAM · 27 NOVEMBER 2026',title:'Google Study Notebooks — Understanding Session',details:'Certificate of Participation from the Google Student Ambassador Program 2026 (Semester 2) for an online session on Google Study Notebooks, held on Google Meet.'},
  {image:'assets/images/cert-futurelearn.jpg',alt:'FutureLearn Certificate of Achievement: Study UK: Preparing for Work, awarded to Jitin Ruhela',issuer:'FUTURELEARN · BRITISH COUNCIL · 15 NOVEMBER 2026',title:'Study UK: Preparing for Work',details:'Completed the British Council and GREAT Campaign online course on career advice and practical guidance for moving from university studies into employment. 3 weeks, 4 hours per week.'},
  {image:'assets/images/cert-sih.jpg',alt:'Internal Smart India Hackathon 2026 Software Edition certificate of participation for Jitin Ruhela',issuer:'SMART INDIA HACKATHON · PIET JAIPUR · 24–25 SEPTEMBER 2026',title:'Internal Smart India Hackathon 2026 — Participant',details:'Took part in the Software Edition of the internal Smart India Hackathon at Poornima Institute, run under Ministry of Education, Government of India guidelines.'},
  {image:'assets/images/cert-quizx.jpg',alt:'QuizX 2026 Certificate of Excellence issued to Jitin Ruhela',issuer:'POORNIMA INSTITUTE · 18 SEPTEMBER 2026',title:'QuizX 2026 — Certificate of Excellence',details:'Recognized for outstanding performance, analytical thinking, and excellence in AI knowledge during QuizX 2026 at PIET, Jaipur.'},
  {image:'assets/images/cert-hackindia.jpg',alt:'HackIndia Spark-12 2026 participation certificate for Jitin Ruhela and Team Strawhats',issuer:'HACKINDIA SPARK-12 · 18 SEPTEMBER 2026',title:'HackIndia Spark-12 — Participant',details:'Participated with Team Strawhats at HackIndia Spark-12 in Jaipur, contributing to a team experience centered on innovation, collaboration, and impact.'}
];
/* ▶ PROJECT DRAFT: check the name and description, then edit them to match what your project really does */
const project={
  title:'Hand-Sensing Interactive Box',
  video:'assets/video/project-demo.mp4',poster:'assets/images/project-poster.jpg',
  photos:[{src:'assets/images/project-circuit.jpg',cap:'Wiring on the breadboard'},{src:'assets/images/project-arduino-nano.jpg',cap:'Arduino Nano brain'}],
  tags:['ARDUINO NANO','HC-SR04 × 2','SG90 SERVO','3D-PRINTED CASE','C++'],
  description:'A 3D-printed interactive box that reacts to your hand. Two HC-SR04 ultrasonic sensors sit on the front like eyes and measure how close you are. An Arduino Nano turns that distance into motion, driving an SG90 servo that spins the ship-wheel on the front of the box. Wave your hand near it and the wheel comes alive.',
  flow:[['SENSE','Two ultrasonic “eyes” measure distance in real time.'],['THINK','The Arduino Nano reads both sensors and decides when to react.'],['MOVE','A servo spins the wheel, so the box responds to you.']]
};
const games=[
  {name:'Rogue',kind:'3D open-world action game',live:'https://jitin202.github.io/game/',src:'https://github.com/jitin202/game',art:'rogue',
   about:'A 3D open-world city you can explore on foot or by vehicle, with story missions, a police “wanted” system, weapons and a living day-and-night world. It runs entirely in the browser and also plays on phones.',
   feats:['Story missions with voiced lines','Wanted level and police chases','Drive cars and bikes with a speedometer','Weapons: AKM, G17, SMG, sniper, RPG, grenades','Sprint, crouch, roll, emotes, first-person view','Day/night cycle, rain and car radio','3 save slots with autosave','Graphics: Fast / High / Ultra, touch controls'],
   tech:['Three.js','WebGL','GLTF models','JavaScript'],credit:'Code assisted by Claude. Models from Sketchfab, animation from Mixamo.'},
  {name:'Street Circuit Racing',kind:'3D multiplayer racing game',live:'https://jitin202.github.io/car-racing/',src:'https://github.com/jitin202/car-racing',art:'race',
   about:'A 3D racing game with four tracks, five very different cars and a garage where you spend the credits you win on upgrades. Race solo, or create a room and race up to four friends online.',
   feats:['4 tracks: Motegi, Silver Lake, Tahiti Dirt Track, Coastal Circuit','5 cars from a kei hot hatch to a NASCAR Mustang','Online rooms for up to 4 players, 2–5 laps','Garage: engine, tires, brakes, suspension, nitro and more','Nitro boost, handbrake drifts and drift points','Accounts with email or Google sign-in','Choose your car and your track','Keyboard and touch controls'],
   tech:['Three.js','WebGL','Firebase','Multiplayer'],credit:'Car models from Sketchfab (CC BY / CC BY-NC-SA), credited in-game.'}
];
const socialLinks=[
  {name:'YouTube',icon:'▶',url:'https://www.youtube.com/@JitinRuhela-q9f'},
  {name:'LinkedIn',icon:'in',url:'https://www.linkedin.com/in/jtinruhela/'},
  {name:'GitHub',icon:'⌘',url:'https://github.com/jitin202'},
  {name:'LeetCode',icon:'&lt;/&gt;',url:'https://leetcode.com/u/jitin202/'}
];
/* ▶ UPDATE MARKS HERE when results come out: put the number in marks:'' (e.g. marks:'82') and fill cgpa:'' */
const academics=[{
  degree:'Bachelor of Technology (B.Tech)',status:'B.TECH · ENGINEERING',
  school:'Poornima Institute of Engineering and Technology',url:'https://www.poornima.org/',
  theory:[{name:'PPS',marks:''},{name:'BME',marks:''},{name:'BEE',marks:''},{name:'Communication',marks:''},{name:'Maths',marks:''},{name:'Chemistry',marks:''}],
  labs:[{name:'CP Lab',marks:''},{name:'AMPWS Workshop Lab',marks:''},{name:'Idea Lab',marks:''},{name:'Soft Skills Lab',marks:''},{name:'Chemistry Lab',marks:''},{name:'CAEG Lab',marks:''}],
  cgpa:''
}];
/* ====================================================================== */

/* ---------- game cover art (generated, no screenshots needed) ---------- */
const ART={
rogue:`<div class="art"><svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1a2e"/><stop offset=".7" stop-color="#1b3a3a"/><stop offset="1" stop-color="#3a2a1a"/></linearGradient></defs><rect width="640" height="320" fill="url(#sk)"/><circle cx="500" cy="90" r="34" fill="#ffe9a8" opacity=".9"/><circle cx="500" cy="90" r="60" fill="#ffe9a8" opacity=".08"/>
<g fill="#06090c"><rect x="0" y="170" width="60" height="150"/><rect x="50" y="120" width="50" height="200"/><rect x="100" y="190" width="70" height="130"/><rect x="165" y="90" width="55" height="230"/><rect x="215" y="160" width="60" height="160"/><rect x="270" y="110" width="45" height="210"/><rect x="310" y="180" width="80" height="140"/><rect x="385" y="130" width="55" height="190"/><rect x="435" y="170" width="70" height="150"/><rect x="500" y="100" width="50" height="220"/><rect x="545" y="150" width="95" height="170"/></g>
<g fill="#3ecf8e" opacity=".85"><rect x="60" y="140" width="4" height="5"/><rect x="74" y="160" width="4" height="5"/><rect x="176" y="110" width="4" height="5"/><rect x="192" y="140" width="4" height="5"/><rect x="176" y="190" width="4" height="5"/><rect x="282" y="130" width="4" height="5"/><rect x="396" y="150" width="4" height="5"/><rect x="512" y="120" width="4" height="5"/><rect x="526" y="170" width="4" height="5"/></g>
<g fill="#ffdb13" opacity=".8"><rect x="85" y="150" width="4" height="5"/><rect x="230" y="180" width="4" height="5"/><rect x="330" y="200" width="4" height="5"/><rect x="450" y="190" width="4" height="5"/><rect x="570" y="170" width="4" height="5"/></g>
<rect y="270" width="640" height="50" fill="#0b0f12"/><g stroke="#ffffff55" stroke-width="3" stroke-dasharray="26 22"><line x1="0" y1="296" x2="640" y2="296"/></g>
<g><rect x="200" y="258" width="90" height="26" rx="6" fill="#111a22"/><rect x="215" y="246" width="55" height="18" rx="5" fill="#16222d"/><circle cx="222" cy="285" r="8" fill="#000"/><circle cx="268" cy="285" r="8" fill="#000"/><rect x="286" y="266" width="8" height="5" fill="#ffe27a"/></g></svg>
<span class="hudtag" style="left:14px;top:14px;color:#ffdb13;border-color:#ffdb1355">WANTED ★★★☆☆</span><span class="hudtag" style="right:14px;bottom:14px">142 KM/H</span></div>`,
race:`<div class="art"><svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071a2c"/><stop offset=".6" stop-color="#0c3b44"/><stop offset="1" stop-color="#0a1316"/></linearGradient></defs><rect width="640" height="320" fill="url(#sk2)"/>
<g stroke="#3ecf8e" stroke-opacity=".15"><line x1="0" y1="60" x2="640" y2="60"/><line x1="0" y1="110" x2="640" y2="110"/><line x1="0" y1="160" x2="640" y2="160"/><line x1="0" y1="210" x2="640" y2="210"/><line x1="0" y1="260" x2="640" y2="260"/><line x1="100" y1="0" x2="100" y2="320"/><line x1="220" y1="0" x2="220" y2="320"/><line x1="340" y1="0" x2="340" y2="320"/><line x1="460" y1="0" x2="460" y2="320"/><line x1="580" y1="0" x2="580" y2="320"/></g>
<g transform="translate(0,60) scale(1,1)" fill="none" stroke-linecap="round"><path d="M60 150 C 60 60, 180 40, 260 70 S 420 150, 520 100 S 600 40, 540 30" stroke="#111a22" stroke-width="34"/><path d="M60 150 C 60 60, 180 40, 260 70 S 420 150, 520 100 S 600 40, 540 30" stroke="#3ecf8e" stroke-width="2" stroke-dasharray="10 12"/></g>
<g transform="translate(0,60)"><circle class="car-dot" r="7" fill="#ffdb13" style="filter:drop-shadow(0 0 8px #ffdb13)"/></g>
<rect x="40" y="196" width="26" height="6" fill="#fff" opacity=".85"/></svg>
<span class="hudtag" style="left:14px;top:14px">LAP 2/3 · P1</span><span class="hudtag" style="right:14px;bottom:14px;color:#4ea1ff;border-color:#4ea1ff66">NITRO ▮▮▮▯</span></div>`
};
