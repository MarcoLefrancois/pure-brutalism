# Intent: The Season, la mini-saison
Author: Marco. Status: accepted by Marco, 2026-12-22 (« Je confirme »).
Format: visual

## At a glance
- **Delivers** : une saison de quatre clubs et six matchs, un classement, puis une finale.
- **Sacrifices** : deux clubs à créer ; pas d'argent ni de transferts ; une finale en un seul match, pas en 3 de 5.
- **Key decision** : les blessures et la fatigue suivent d'un match à l'autre, donc qui aligner devient un choix.
- **Status** : acceptée par Marco le 2026-12-22.

```mermaid
flowchart LR
  A[Choisir l'équipe] --> B[Match joué ou simulé]
  B --> C[Blessés et fatigue]
  C --> D[Presse et rancunes]
  D --> E[Classement]
  E -->|six matchs| A
  E -->|deux premiers| F[Finale]
```

## Problem
- **Question de l'étape** : « Les décisions entre les matchs changent-elles les matchs ? »[^1]
- **Fin trop rapide** : il n'y a que deux clubs, et l'histoire s'arrête après deux matchs[^2].
- **Aucune usure** : chaque joueur recommence chaque match à pleine énergie, même s'il l'a fini épuisé[^3].

## Proposed outcome
- **Ligue** : New Sheffield, Anvil et deux nouveaux clubs ; chaque adversaire est affronté deux fois.
- **Usure** : les blessures et la fatigue suivent les joueurs, dans tous les clubs.
- **Équipe** : avant chaque match, le jeu propose neuf partants ; on accepte d'un toucher ou on change.
- **Nouveaux clubs** : une façon de jouer propre, des armures repeintes, et une vedette sculptée chacun : Dante Vance et Callum Reid.
- **Match simulé** : le résultat tombe tout de suite, avec les buteurs, les blessés et le moment clé.
- **Déplacements** : la même arène, aux couleurs du club qui reçoit.
- **Rancunes** : la Blood Feud peut naître contre n'importe quel club et se régler au match retour.
- **Fin** : les deux premiers du classement jouent une finale.

## Affected users and systems
- **Marco et ses amis** : jouent une saison sur ordinateur ou sur téléphone.
- **Le jeu** : clubs, histoire, menu, écrans entre les matchs, partie enregistrée.

## Constraints
- Un match de son équipe peut être simulé au lieu d'être joué, avec le même moteur[^4].
- Les deux adversaires ajoutés viennent du carnet : Vespera Nightshift et Ironport Dreadnoughts[^5].
- Les matchs gardent leurs règles et leur équilibre validés à l'étape 2.
- Les noms sont originaux ; Marco les valide avant qu'ils soient acquis.
- Tout écran nouveau se lit et se touche sur un téléphone, debout et couché.
- Le plan de l'arène et ses règles sont les mêmes partout ; seul l'habillage change.
- Les images des deux vedettes sont générées par Marco ; la saison doit pouvoir se jouer sans les attendre.
- Hors périmètre : argent, transferts, vieillissement, autres clubs, finale en 3 de 5, consigne d'équipe, entrer dans un match simulé, une vraie arène par club.

## Open questions
- Des armures repeintes suffisent-elles à distinguer quatre clubs vus d'en haut ?
- Quelle part de la fatigue reste au match suivant, et combien un joueur au repos récupère-t-il ?
- Que se passe-t-il si trop de joueurs sont blessés en même temps ?
- Combien de points vaut une victoire ou une nulle, et comment départage-t-on une égalité ?
- Que voit-on si son club ne se qualifie pas pour la finale, et que se passe-t-il si la finale est nulle ?
- Que fait-on quand on quitte pendant un match, ou entre deux matchs ?
- Que deviennent l'entrée BLOOD FEUD du menu et une histoire déjà commencée ?
- Les forces Iron Grip et Overdrive font quoi, sans défaire l'équilibre ?
- La simulation reste-t-elle rapide sur un téléphone ?

## Detail
Ronde 1, réponses de Marco le 2026-12-22 (confiance 5 sur 5) :
- Q1 : « A — Quatre clubs, chacun affronté deux fois »
- Q2 : « A — Les blessures et la fatigue »
- Q3 : « A — Une finale entre les deux premiers »
- Q4 : « A — Elle entre dans la saison, entre deux matchs contre le même club »

Ronde 2, le 2026-12-22, acceptée par délégation : « Je prends tes recommandations pour la ronde 2 »
- Q5 : « A — Mes neuf partants, à partir d'une équipe proposée »
- Q6 : « A — Leur façon de jouer, armures repeintes, une vedette sculptée par club »
- Q7 : « A — Le résultat tout de suite, avec buts et blessés »
- Q8 : « A — Dans la même arène, habillée aux couleurs du club qui reçoit »

Mesures, 300 matchs IA contre IA, New Sheffield contre Anvil :
- Blessés par match : 0,66 chez New Sheffield, 0,38 chez Anvil. New Sheffield finit sans blessé une fois sur deux (50 %).
- Énergie moyenne au dernier sifflet : 56 sur 100 chez New Sheffield, 68 chez Anvil. Sous 40, seuil où un joueur ralentit : 34 % et 22 % des joueurs.
- Un match simulé se calcule en 0,115 seconde sur le poste, trois calculs en parallèle.

[^1]: `C:/git/projects/SpeedBall/analyse/roadmap.md:11`
[^2]: `src/core/story.ts:4`
[^3]: `src/core/match.ts:168`
[^4]: `C:/git/projects/SpeedBall/analyse/roadmap.md:43`
[^5]: `C:/git/projects/SpeedBall/design/05-franchises-rivalries.md:10`
