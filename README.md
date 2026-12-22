# PURE BRUTALISM

Prototype du jeu, étape 3 de la feuille de route : **The Season**, première tranche. Question posée : les décisions entre deux matchs changent-elles le match suivant ? L'étape 2, **The Match**, est validée.

La conception vit dans `C:\git\projects\SpeedBall` (GDD, fiches, feuille de route).

```powershell
npm install
npm run dev      # jeu : http://localhost:5175  banc d'essai : /bench.html
npm run check    # types et tests
npm run lab      # 600 matchs simulés : clubs, inversion, miroir
```

| Dossier | Rôle |
| :--- | :--- |
| `src/core` | Règles du match, sans affichage ni navigateur. 60 pas par seconde, rejouable à l'identique. |
| `src/game` | Three.js, son synthétisé, commandes, banc d'essai. |
| `src/core/story.ts`, `src/game/tale.ts` | Blood Feud : deux matchs reliés par les blessés, la promo, Crowd Hype et Heat. |
| `tests` | Règles, et 16 matchs complets. `tests/baseline` : 200 matchs simples enregistrés avant The Season, à ne jamais réenregistrer. |
| `lab.ts`, `person.ts` | Équilibrage : IA contre IA, puis tactiques humaines simples contre l'IA. |

Dans `src/core` : pas de `Math.random`, de `Math.sin` ni d'horloge. Le hasard passe par `random(match)`.

Jeu sans joueur humain : http://localhost:5175/?demo

## Affichage
`look.ts` : peinture en aplats, contour noir, arête néon · `body.ts` : corps et armures par archétype · `figure.ts` : squelette, démarche, chutes, plongeons · `/celebrations.html` : les six célébrations en boucle · `/sheet.html?a=run&role=Tank` : planche d'une action (`run`, `stop`, `tackle`, `down`, `dive`) · `overloads.ts` : trappes, icônes et effets des Overloads · `stage.ts` et `crowd.ts` : The Iron Boiler et sa foule · `logo.ts`, `screens.ts` et `menu.ts` : titre, menu, réglages et présentation · touche `C` : caméra Broadcast ou Classic.
Le panneau du navigateur bride les pages masquées (10 à 14 images par seconde) : ne mesurer la fluidité que panneau affiché.
