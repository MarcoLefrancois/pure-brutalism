# PURE BRUTALISM

[![Illustration de PURE BRUTALISM : le numéro 8 des Boilermen tient la balle devant le capitaine d'Anvil, dans l'arène The Iron Boiler](docs/title.jpg)](https://marcolefrancois.github.io/pure-brutalism/)

*Illustration de présentation. Un clic ouvre le jeu.*

Un jeu de sport d'arène original, dans le navigateur : deux clubs, deux mi-temps de 90 secondes, des buts et des coups d'épaule. TypeScript, Three.js et Vite ; le son est synthétisé.

**Jouer : https://marcolefrancois.github.io/pure-brutalism/** (clavier, manette ou pouces sur un téléphone ; les commandes sont dans le menu CONTROLS).

C'est un prototype. L'étape **The Match** est validée. L'étape actuelle, **The Season**, commence par **Blood Feud** : deux matchs reliés par les blessés, ce qu'on dit à la presse et un rival qui se souvient.

## Lancer le jeu chez soi

```powershell
npm install
npm run dev      # jeu : http://localhost:5175  banc d'essai : /bench.html
npm run check    # types et tests
npm run lab      # 600 matchs simulés : clubs, inversion, miroir
npm run deploy   # publie la page du jeu, depuis un `main` déjà poussé
```

| Dossier | Rôle |
| :--- | :--- |
| `src/core` | Règles du match, sans affichage ni navigateur. 60 pas par seconde, rejouable à l'identique. |
| `src/game` | Three.js, son synthétisé, commandes, banc d'essai. |
| `src/core/story.ts`, `src/game/tale.ts` | Blood Feud : deux matchs reliés par les blessés, la promo, Crowd Hype et Heat. |
| `src/core/bond.ts`, `src/core/air.ts` | Team Chemistry, puis Crowd Hype et Heat dans la saison. Tout se relit dans les résultats : rien de plus n'est enregistré. |
| `src/core/loot.ts`, `src/game/loot.ts` | Crédits et armures au sol, en saison seulement : règles, puis affichage. |
| `tests` | Règles, et 16 matchs complets. `tests/baseline` : 200 matchs simples enregistrés avant The Season, à ne jamais réenregistrer. |
| `lab.ts`, `person.ts` | Équilibrage : IA contre IA, puis tactiques humaines simples contre l'IA. |

Dans `src/core` : pas de `Math.random`, de `Math.sin` ni d'horloge. Le hasard passe par `random(match)`.

Jeu sans joueur humain : http://localhost:5175/?demo

## Affichage
`look.ts` : peinture en aplats, contour noir, arête néon · `ink.ts` : le même trait sur l'arène · `body.ts` : corps et armures par archétype · `figure.ts` : squelette, démarche, chutes, plongeons · `/celebrations.html` : les six célébrations en boucle · `/sheet.html?a=run&role=Tank` : planche d'une action (`run`, `stop`, `tackle`, `down`, `dive`) · `overloads.ts` : trappes, icônes et effets des Overloads · `stage.ts` et `crowd.ts` : The Iron Boiler et sa foule · `logo.ts`, `screens.ts` et `menu.ts` : titre, menu, réglages et présentation · touche `C` : caméra Broadcast ou Classic.
Le panneau du navigateur bride les pages masquées (10 à 14 images par seconde) : ne mesurer la fluidité que panneau affiché.
