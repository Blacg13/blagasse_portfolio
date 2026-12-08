// Logos stored in public/icons (simple-icons, CC0) so the site does not depend on other servers.
// `img` is relative to the site root: Tab.jsx prefixes it with import.meta.env.BASE_URL.
const tech = [
  { id: 1, title: 'HTML5', img: 'icons/tech/html5.svg', color: '#e34f26' },
  { id: 2, title: 'CSS3', img: 'icons/tech/css3.svg', color: '#264de4' },
  { id: 3, title: 'JavaScript', img: 'icons/tech/javascript.svg', color: '#f7df1e' },
  { id: 4, title: 'React', img: 'icons/tech/react.svg', color: '#61DAFB' },
  { id: 5, title: 'SASS', img: 'icons/tech/sass.svg', color: '#c69' },
  { id: 6, title: 'node.js', img: 'icons/tech/nodejs.svg', color: '#3c873a' },
  {
    id: 7,
    title: 'Phaser',
    img: 'https://cdn.phaser.io/images/logo/logo-download.png',
    color: '#1A1234',
  },
  { id: 8, title: '.NET', img: 'icons/dotnet-logo.png', color: '#512BD4' },
  { id: 9, title: 'TypeScript', img: 'icons/tech/typescript.svg', color: '#3178C6' },
  { id: 10, title: 'Vite', img: 'icons/tech/vite.svg', color: '#9135FF' },
  { id: 11, title: 'React Router', img: 'icons/tech/react-router.svg', color: '#CA4245' },
  { id: 12, title: 'Axios', img: 'icons/tech/axios.svg', color: '#5A29E4' },
  // Claude symbol (Anthropic): marks the projects finished with the help of Claude.
  {
    id: 13,
    title: 'Claude',
    img: 'icons/tech/claude.svg',
    color: '#D97757',
    tooltip: 'Finished with the help of Claude, the AI assistant by Anthropic',
  },
];
export default tech;
