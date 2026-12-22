# Intent: The Season, première Blood Feud
Author: Marco. Status: accepted by Marco, 2026-12-22 (« Je confirme »).
Format: visual

## At a glance
- **Delivers** : deux matchs contre Krasnometal Anvil, reliés par une promo et par une rancune née sur le terrain.
- **Sacrifices** : pas de saison, pas d'autres clubs, pas de crédits ; un match sans blessé ne crée pas de Blood Feud, sauf par une promo agressive.
- **Key decision** : le deuxième match se sent d'abord par un rival précis qui te cherche.
- **Status** : acceptée par Marco le 2026-12-22.

```mermaid
flowchart LR
  A[Match 1] --> B{Blessure ?}
  B -->|oui| C[Blood Feud]
  B -->|non| D[Promo]
  C --> D
  D -->|ton et promesse| E[Match 2]
  E --> F[Dénouement]
```

## Problem
- **Question de l'étape** : « Les décisions entre les matchs changent-elles les matchs ? »[^1]
- **Aucune mémoire** : chaque match repart de zéro, avec les mêmes joueurs au complet[^2].
- **Un rival sans visage** : 64 % des blessures infligées à New Sheffield viennent d'un Enforcer sans nom.

## Proposed outcome
- **Histoire** : ce qui est vraiment arrivé dans le match 1 allume la Blood Feud.
- **Choix** : trois tons de promo, Respectful, Cocky et Aggressive, avec une promesse chacun.
- **Promesses** : Respectful, aucun titulaire blessé ; Cocky, deux buts de Mercer ; Aggressive, blesser un rival.
- **Sensation** : dans le match 2, un rival précis cherche le joueur que tu contrôles.
- **Visages** : tous les joueurs des deux clubs ont un nom, bancs compris.
- **Jauges** : Crowd Hype et Heat se voient entre les matchs seulement ; en match, on les devine par la foule et le rival.
- **Fin** : la promesse est jugée, un dénouement tombe, puis c'est fini.

## Affected users and systems
- **Marco** : joue les deux matchs et juge si le deuxième est différent.
- **Le jeu** : le moteur de match, les écrans et le menu.

## Constraints
- Les tons, les promesses et leur mémoire suivent la matrice narrative déjà décidée[^3].
- Un blessé léger se repose, ou joue avec un risque d'aggravation, comme dans les fiches de carrière[^4].
- Les noms sont originaux ; Marco les valide avant qu'ils soient acquis.
- Les matchs gardent leurs règles et leur équilibre validés à l'étape 2.
- Hors périmètre : calendrier, autres clubs, transferts, crédits, simulation des matchs, Deflect et la surveillance.

## Open questions
- Qui est le rival quand la blessure vient d'un joueur lui-même sorti du match, ou quand c'est toi qui as blessé quelqu'un ?
- Que devient la promesse de Mercer s'il est blessé avant le match 2, ou pendant ?
- Jusqu'où le rival peut-il te chercher sans défaire l'équilibre et les trois niveaux de difficulté ?
- Qu'est-ce que Crowd Hype et Heat changent dans le match 2, et de combien ?
- Que se passe-t-il si on quitte entre les deux matchs ?
- Par où entre-t-on dans cette histoire depuis le menu ?

## Detail
Ronde 1, réponses de Marco le 2026-12-22 (confiance 3 sur 5) :
- Q1 : « A — Ce qui est vraiment arrivé dans le match 1 »
- Q2 : « A — Respectful, Cocky et Aggressive, une promesse chacun »
- Q3 : « A — Un rival précis qui me cherche »
- Q4 : « A — Un dénouement, puis c'est fini »

Ronde 2, réponses de Marco le 2026-12-22 :
- Q5 : « A — Aucun titulaire blessé, deux buts de Mercer, blesser un rival »
- Q6 : « A — Le joueur que je contrôle »
- Q7 : « A — Oui, tu proposes et je valide »
- Q8 : « A — Seulement entre les matchs »

Mesures, 1 000 matchs IA contre IA, New Sheffield contre Krasnometal, chances qu'une promesse se réalise sans la viser :
- Finir sans titulaire blessé : 48 %. Blesser un rival : 49 %. Deux buts de Mercer : 16 %. Un but de Mercer : 52 %. Tenir les trois Breakers : 10 %. Réussir The Guillotine : 8 %.
- Au moins une blessure dans le match : 80 %. Morozov blessé : 0 %.

[^1]: `C:/git/projects/SpeedBall/analyse/roadmap.md:11`
[^2]: `src/core/match.ts:175`
[^3]: `C:/git/projects/SpeedBall/analyse/narrative-matrix.md:3`
[^4]: `C:/git/projects/SpeedBall/design/02-career.md:28`
