<img width="1173" height="1173" alt="code-canard" src="https://github.com/user-attachments/assets/526c00b3-5ed0-4717-8afa-9c1a465f8c86" />
# Portfolio

Hi, welcome to my portfolio :-)

👉 **See it online: https://blacg13.github.io/blagasse_portfolio/**

## Projects

| Project | Code | Demo |
| --- | --- | --- |
| Writing workshop | [atelier](https://github.com/Blacg13/atelier) | [open](https://blacg13.github.io/atelier/) |
| Disneydle | [IF3_Disneydle](https://github.com/Blacg13/IF3_Disneydle) | [play](https://blacg13.github.io/IF3_Disneydle/) |
| SunHours | [IF3_sunhours](https://github.com/Blacg13/IF3_sunhours) | [open](https://blacg13.github.io/IF3_sunhours/) |
| Todo Manager | [IF3_exo_react_06_todoManager](https://github.com/Blacg13/IF3_exo_react_06_todoManager) | [open](https://blacg13.github.io/IF3_exo_react_06_todoManager/) |
| Pokédex | [IF3_exo_react_04_pokedex](https://github.com/Blacg13/IF3_exo_react_04_pokedex) | [open](https://blacg13.github.io/IF3_exo_react_04_pokedex/) |
| Mastermind | [IF3_mastermind](https://github.com/Blacg13/IF3_mastermind) | [play](https://blacg13.github.io/IF3_mastermind/) |
| Rock Paper Scissors | [IF3_rock_paper_scissors](https://github.com/Blacg13/IF3_rock_paper_scissors) | [play](https://blacg13.github.io/IF3_rock_paper_scissors/) |
| Greenier Please | [IF3_Greenier_please](https://github.com/Blacg13/IF3_Greenier_please) | |
| FestivalFlow | [FestivalFlow](https://github.com/Blacg13/FestivalFlow) | |

Projects with a **Claude** label were finished with the help of [Claude](https://claude.ai), the AI assistant by Anthropic.

## Add or edit a project

Everything is in [`src/components/Tabs/tabs.js`](src/components/Tabs/tabs.js):

- `tabImg`: a screenshot in `public/images/` (WebP, about 1000 px wide, keeps the site light);
- `projectLanguages`: names from [`tech.js`](src/components/Tabs/tech.js), which links each name to its logo in `public/icons/tech/`;
- `githubProjectLink` and `liveProjectLink`: the links shown under the project.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # production version in dist/
```

Every push to `main` builds the site and publishes it on GitHub Pages (`.github/workflows/deploy.yml`).

## Credits

- Technology logos: [Simple Icons](https://simpleicons.org) (CC0). Each logo belongs to its owner; the Claude symbol belongs to Anthropic.
- GitHub and LinkedIn icons: [Bootstrap Icons](https://icons.getbootstrap.com) (MIT).
