// Content of the tabs. Projects are sorted by date (most recent first), "about me" stays on top.
// tabImg is a file in public/images. Projects finished with Claude get 'Claude' in projectLanguages.
const finishedWithClaude = new Date(2026, 11);

const tabs = [
  {
    id: 1,
    tabTopic: 'about',
    tabTitle: 'about me',
    tabImg: undefined,
    tabContent: [
      "I'm passionate about programming and designing intuitive website interfaces. ",
      "Currently training to become a frontend developer, I'm diving deep into JavaScript and React with a relentless curiosity to master and optimize every line of code. ",
    ],
  },
  {
    id: 2,
    tabTopic: 'project',
    tabTitle: 'Disneydle',
    projectDate: finishedWithClaude,
    projectLanguages: ['React', 'TypeScript', 'React Router', 'Claude'],
    tabImg: 'disneydle.webp',
    tabContent: [
      'A daily guessing game in the Disney universe, made with my classmate Jenny at Interface3. ',
      'Every day at midnight, three new riddles: guess the character from clues (movie, role, species, year…), find who said the quote of the day, and name the mystery song whose video gets less blurry after each mistake. ',
    ],
    githubProjectLink: 'https://github.com/Blacg13/IF3_Disneydle',
    liveProjectLink: 'https://blacg13.github.io/IF3_Disneydle/',
  },
  {
    id: 3,
    tabTopic: 'project',
    tabTitle: 'SunHours',
    projectDate: finishedWithClaude,
    projectLanguages: ['HTML5', 'CSS3', 'JavaScript', 'Axios', 'Claude'],
    tabImg: 'sunhours.webp',
    tabContent: [
      'My first HTML, CSS and JavaScript project at Interface3: enter coordinates and a date to get the exact sunrise and sunset times. ',
      'A CSS-only sun crosses the screen in an arc on every screen size, and the contact page is a little postcard. ',
    ],
    githubProjectLink: 'https://github.com/Blacg13/IF3_sunhours',
    liveProjectLink: 'https://blacg13.github.io/IF3_sunhours/',
  },
  {
    id: 4,
    tabTopic: 'project',
    tabTitle: 'Todo Manager',
    projectDate: finishedWithClaude,
    projectLanguages: ['React', 'CSS3', 'Claude'],
    tabImg: 'todo-manager.webp',
    tabContent: [
      'A React exercise about communication between components: props going down, callbacks going up, immutable state. ',
      'Add tasks with a priority, mark them as done or delete them. Tasks are saved in the browser, and the form is accessible. ',
    ],
    githubProjectLink: 'https://github.com/Blacg13/IF3_exo_react_06_todoManager',
    liveProjectLink: 'https://blacg13.github.io/IF3_exo_react_06_todoManager/',
  },
  {
    id: 5,
    tabTopic: 'project',
    tabTitle: 'Pokedex',
    projectDate: finishedWithClaude,
    projectLanguages: ['React', 'CSS3', 'Claude'],
    tabImg: 'pokedex.webp',
    tabContent: [
      'A React exercise: the first 500 Pokémon with their picture, types, stats and description. ',
      'Filter by type, search by name or number, and browse comfortably on mobile or with the keyboard. ',
    ],
    githubProjectLink: 'https://github.com/Blacg13/IF3_exo_react_04_pokedex',
    liveProjectLink: 'https://blacg13.github.io/IF3_exo_react_04_pokedex/',
  },
  {
    id: 6,
    tabTopic: 'project',
    tabTitle: 'Mastermind',
    projectDate: finishedWithClaude,
    projectLanguages: ['HTML5', 'CSS3', 'JavaScript', 'Claude'],
    tabImg: 'mastermind.webp',
    tabContent: [
      'The classic code-breaking game in vanilla JavaScript: find the hidden code of 4 colors in 10 tries, with hints after each guess. ',
      'Each color also has a symbol so you can play without telling colors apart, and the whole game works with the keyboard. The game rules are covered by automated tests. ',
    ],
    githubProjectLink: 'https://github.com/Blacg13/IF3_mastermind',
    liveProjectLink: 'https://blacg13.github.io/IF3_mastermind/',
  },
  {
    id: 7,
    tabTopic: 'project',
    tabTitle: 'rock paper scissors',
    projectDate: finishedWithClaude,
    projectLanguages: ['HTML5', 'CSS3', 'JavaScript', 'Claude'],
    tabImg: 'rock-paper-scissors.webp',
    tabContent: [
      '"Rock, paper, scissors" game made during my training as a frontend developer at Interface3 (Brussels, Belgium). ',
      'Pick your hand, the computer answers after a short drum roll, and the first to 3 points wins the round. Statistics, confetti for your wins, a grey downpour for your losses, and it works with the keyboard and on mobile. ',
    ],
    githubProjectLink: 'https://github.com/Blacg13/IF3_rock_paper_scissors',
    liveProjectLink: 'https://blacg13.github.io/IF3_rock_paper_scissors/',
  },
  {
    id: 8,
    tabTopic: 'project',
    tabTitle: 'Greenier please',
    projectDate: new Date(2024, 10),
    projectLanguages: ['Phaser', 'React', 'CSS3'],
    tabImg: 'greenier-please.webp',
    tabContent: ['This website hosts a game designed to raise awareness about green IT. It was created during a hackathon at Interface3, in October 23-25 2024. ', 'In the game, you take on the role of a recruiter tasked with selecting the CV that demonstrates the best environmental practices in IT. Be quick – you only have 30 seconds per round to make your choice! In each round, you\'ll receive an explanation of the correct answer and its source. '],
    githubProjectLink: 'https://github.com/Blacg13/IF3_Greenier_please',
    liveProjectLink: null,
  },
  {
    id: 9,
    tabTopic: 'project',
    tabTitle: 'FestivalFlow',
    projectDate: new Date(2024, 10),
    projectLanguages: ['node.js', 'React', 'CSS3'],
    tabImg: 'festival-flow.webp',
    tabContent: ['The ambition of this website is to streamline the management of exhibitors for a small festival in Wallonia, replacing spreadsheets, emails, and physical files. ', 'It centralizes contact management, contract tracking, and payment follow-ups while aiming to automate tasks like reminder emails. ', 'The key priorities are enabling contact, organizing data, and ensuring data communication. '],
    githubProjectLink: 'https://github.com/Blacg13/FestivalFlow',
    liveProjectLink: null,
  },
];

export default tabs;
