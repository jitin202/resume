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
  {name:'Rogue',kind:'3D open-world action game',live:'https://jitin202.github.io/game/',src:'https://github.com/jitin202/game',shot:'assets/images/game-rogue.jpg',shotAlt:'Rogue gameplay screenshot: the player character standing in a doorway with the mission objective and minimap on screen',
   about:'A 3D open-world city you can explore on foot or by vehicle, with story missions, a police “wanted” system, weapons and a living day-and-night world. It runs entirely in the browser and also plays on phones.',
   feats:['Story missions with voiced lines','Wanted level and police chases','Drive cars and bikes with a speedometer','Weapons: AKM, G17, SMG, sniper, RPG, grenades','Sprint, crouch, roll, emotes, first-person view','Day/night cycle, rain and car radio','3 save slots with autosave','Graphics: Fast / High / Ultra, touch controls'],
   tech:['Three.js','WebGL','GLTF models','JavaScript'],credit:'Code assisted by Claude. Models from Sketchfab, animation from Mixamo.'},
  {name:'Street Circuit Racing',kind:'3D multiplayer racing game',live:'https://jitin202.github.io/car-racing/',src:'https://github.com/jitin202/car-racing',shot:'assets/images/game-street-circuit-racing.jpg',shotAlt:'Street Circuit Racing gameplay screenshot: a NASCAR Mustang leading other cars through a corner on Motegi',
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

