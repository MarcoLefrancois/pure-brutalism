# Spec: The Season, la mini-saison
From: intent.md (Marco, accepted 2026-12-22). Status: accepted by Marco, 2026-12-22 (« Oui, j'accepte »).
Rules applied: `AGENTS.md` du projet SpeedBall (rien n'est décidé sans Marco), règles de The Match, spec de la première Blood Feud.
Format: visual

## At a glance
- **Delivers** : quatre clubs, six matchs joués ou simulés, des hommes qui s'usent, un classement et une finale.
- **Sacrifices** : l'ancienne histoire en deux matchs disparaît du menu ; les nouveaux clubs portent des armures repeintes, sauf leur vedette.
- **Key decision** : un joueur aligné récupère 40 d'énergie avant le match suivant, un joueur laissé de côté récupère 70 (*proposé*).
- **Status** : acceptée par Marco le 2026-12-22.

```mermaid
flowchart TD
  A[Calendrier et classement] --> B[Feuille d'équipe : neuf partants]
  B --> C{Jouer ou simuler}
  C --> D[Bilan : score, blessés, énergie]
  D --> E[Autre match de la journée, simulé]
  E --> F[Presse, avant un match retour]
  F --> A
  A -->|après six matchs| G[Finale]
```

| Deferred or risk | Owner |
| :---- | :---- |
| La fatigue peut enfoncer un club blessé jusqu'à la fin | Claude mesure, Marco juge en jouant |
| Les 24 noms peuvent ne pas te plaire | Marco |
| Iron Grip et Overdrive peuvent défaire l'équilibre | Claude mesure |
| Simuler est plus dur que jouer au niveau Rookie | Marco |
| La vitesse de simulation sur téléphone n'est pas mesurée | Claude, puis Marco sur ses appareils |

## Requirements
Toutes les valeurs sont *proposées* et se règlent en jeu.

- **R1, entrée** : le menu offre SEASON à la place de BLOOD FEUD. KICK OFF, le match simple, reste identique. Une saison en cours se reprend du menu.
- **R2, calendrier** : six journées. Anvil, Ironport, Vespera, puis les mêmes au retour. On reçoit une fois sur deux. Les deux autres clubs s'affrontent le même jour, toujours en simulé.
- **R3, classement** : victoire 3 points, nulle 1, défaite 0. Égalité : différence de points marqués, puis points marqués, puis matchs entre les deux clubs, puis tirage de la saison.
- **R4, fatigue** : l'énergie de fin de match est gardée. Avant le match suivant, un homme qui a joué reprend 40, un homme qui n'a pas joué reprend 70, jamais plus de 100. Les quatre clubs suivent la même règle.
- **R5, blessures** : léger (65 %), il manque un match ou joue blessé, au choix ; grave (35 %), il manque deux matchs. Jouer blessé garde l'effet actuel : 60 d'énergie au plus et 10 points de risque en plus.
- **R6, équipe toujours complète** : au plus trois absents par club. Au-delà, les moins touchés jouent blessés. Sans gardien, un remplaçant garde le but.
- **R7, feuille d'équipe** : le jeu propose neuf partants selon le rôle, l'énergie et les blessures. Un toucher accepte. Toucher un partant, puis un remplaçant, les échange. L'énergie et la blessure de chacun sont visibles.
- **R8, simuler** : « Play » ou « Simulate » sur chaque match, finale comprise. Le match simulé passe par le même moteur et montre score, buteurs, blessés et moment clé. Recharger la page redonne le même résultat.
- **R9, vitesse** : l'écran ne fige jamais pendant une simulation. Une journée se calcule en moins de 3 secondes sur les deux téléphones de Marco.
- **R10, Ironport Dreadnoughts** : défense à deux Tanks et trois Disruptors, longs lancers. **Iron Grip** : pendant 6 secondes après un arrêt propre, leurs passes vont 20 % plus vite et leurs réceptions portent 20 % plus loin.
- **R11, Vespera Nightshift** : attaque, deux Enforcers et trois Strikers. **Overdrive** : une interception rend toute l'équipe 8 % plus rapide pendant 4 secondes.
- **R12, équilibre** : entre deux clubs reposés, sur 300 matchs simulés, aucun ne gagne plus de 70 %. New Sheffield contre Anvil reste identique au match actuel.
- **R13, allure** : violet pour Vespera, ocre pour Ironport, sur les armures existantes repeintes, sans trace du rouge d'Anvil. Vance et Reid portent leur propre sculpture dès que les images existent ; d'ici là, une armure repeinte.
- **R14, arène** : bannières, anneau central et foule prennent les couleurs du club qui reçoit. Le plan, les murs et les règles ne changent pas. En finale, chaque moitié de la foule porte les couleurs d'un finaliste.
- **R15, Blood Feud** : au match aller, le jeu retient qui a blessé qui, club par club. Avant le match retour contre ce club, l'écran de presse actuel sert tel quel : jauges, trois tons, promesse, rival. La finale reprend la rancune du dernier match contre ce club, sans nouvelle promo.
- **R16, finale** : les deux premiers la jouent. En cas de nulle, le prochain point gagne ; après 90 secondes sans point, le premier du classement est champion.
- **R17, sans finale** : si New Sheffield n'est pas qualifié, la finale est simulée et on voit le champion, puis le bilan de sa saison.
- **R18, bilan** : champion, classement final, meilleur buteur, homme le plus blessé et une manchette avec de vrais noms.
- **R19, sauvegarde** : la saison s'enregistre après chaque choix et chaque match. Quitter pendant un match le fait reprendre au coup d'envoi, avec la même équipe. Une sauvegarde abîmée est ignorée sans bloquer le jeu.
- **R20, téléphone** : chaque écran nouveau se lit et se touche en 390 × 664 et en 667 × 320, sans bouton hors de l'écran.

### Noms proposés

| Numéro | Ironport Dreadnoughts | Vespera Nightshift |
| :---- | :---- | :---- |
| 1 | Reid, Goalkeeper, vedette | Calloway, Goalkeeper |
| 2 | Galbraith, Tank | Broussard, Tank |
| 3 | Struthers, Tank | Vance, Enforcer, vedette |
| 4 | Tulloch, Disruptor | Rourke, Enforcer |
| 5 | Penhallow, Playmaker | Delacroix, Playmaker |
| 6 | Haldane, Disruptor | Montoya, Disruptor |
| 7 | Lockhart, Striker | Fontaine, Striker |
| 8 | Rennick, Disruptor | Escarra, Striker |
| 9 | Kinnaird, Striker | Whitlock, Striker |
| 10 | Muir, Striker | Ledoux, Striker |
| 11 | Dunmore, Disruptor | Barragan, Enforcer |
| 12 | Balfour, Tank | Pruitt, Disruptor |

## Design
- **Règles à part** : un module de saison dans `src/core`, sans écran ni son, comme l'histoire actuelle : calendrier, classement, usure, sauvegarde.
- **Histoire élargie** : `src/core/story.ts` ne connaît qu'Anvil ; il recevra le club adverse en paramètre. Pour Ironport, sans Enforcer et avec un gardien pour vedette, le rival est un Tank.
- **Énergie de départ** : le moteur accepte une énergie par joueur ; absente, elle vaut 100, donc le match simple ne bouge pas.
- **Prolongation** : seul changement au déroulement d'un match, activé en finale seulement.
- **Simulation** : calcul hors du fil d'affichage, avec une graine tirée de la saison.
- **Chargement** : seuls les joueurs des deux clubs du match sont chargés, pour ne pas alourdir les téléphones.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| Un match de son équipe peut être simulé au lieu d'être joué, avec le même moteur[^4]. | R8 |
| Les deux adversaires ajoutés viennent du carnet : Vespera Nightshift et Ironport Dreadnoughts[^5]. | R10, R11 |
| Les matchs gardent leurs règles et leur équilibre validés à l'étape 2. | R12, et les matchs de référence existants ; la prolongation de R16 ne touche que la finale |
| Les noms sont originaux ; Marco les valide avant qu'ils soient acquis. | Tableau des noms proposés, à valider avec cette spec |
| Tout écran nouveau se lit et se touche sur un téléphone, debout et couché. | R20 |
| Le plan de l'arène et ses règles sont les mêmes partout ; seul l'habillage change. | R14 |
| Les images des deux vedettes sont générées par Marco ; la saison doit pouvoir se jouer sans les attendre. | R13 |
| Hors périmètre : argent, transferts, vieillissement, autres clubs, finale en 3 de 5, consigne d'équipe, entrer dans un match simulé, une vraie arène par club. | Aucune exigence n'en parle |

## Open questions from the intent
- Des armures repeintes suffisent-elles à distinguer quatre clubs vus d'en haut ? *Proposé* : oui, avec le violet et l'ocre de l'essai de couleurs ; l'ivoire est écarté. La comparaison en jeu est au concern 5.
- Quelle part de la fatigue reste au match suivant, et combien un joueur au repos récupère-t-il ? *Proposé* : R4. Un joueur moyen de New Sheffield finit à 56 et repart à 96 ; un joueur vidé à 20 repart à 60.
- Que se passe-t-il si trop de joueurs sont blessés en même temps ? *Proposé* : R6.
- Combien de points vaut une victoire ou une nulle, et comment départage-t-on une égalité ? *Proposé* : R3.
- Que voit-on si son club ne se qualifie pas pour la finale, et que se passe-t-il si la finale est nulle ? *Proposé* : R17 et R16.
- Que fait-on quand on quitte pendant un match, ou entre deux matchs ? *Proposé* : R19.
- Que deviennent l'entrée BLOOD FEUD du menu et une histoire déjà commencée ? *Proposé* : SEASON la remplace (R1) ; une histoire commencée est abandonnée, elle ne compte que deux matchs.
- Les forces Iron Grip et Overdrive font quoi, sans défaire l'équilibre ? *Proposé* : R10 et R11, réglées jusqu'à tenir R12.
- La simulation reste-t-elle rapide sur un téléphone ? Reportée, parce que seule une mesure sur les appareils le dira (concern 4).

## Areas of concern
1. **La spirale** : l'usure se paie deux fois, en défaites et en blessés.

   | Énergie au départ de New Sheffield | Victoires | Blessés par match |
   | :---- | :---- | :---- |
   | 100 | 66 % | 0,8 |
   | 85 | 47 % | 1,1 |
   | 70 | 53 % | 1,3 |
   | 55 | 38 % | 1,6 |

   Chaque ligne : 150 matchs simulés contre un Anvil reposé, marge d'environ 8 points sur les victoires. Proposition : simuler 200 saisons avant de figer R4, et viser une énergie moyenne au départ d'au moins 80. Owner : Claude mesure, Marco juge en jouant.
2. **Les noms** : 22 des 24 sont inventés ici ; Vance et Reid viennent du carnet. Proposition : Marco raye ceux qu'il n'aime pas. Owner : Marco.
3. **Simuler au niveau Rookie** : en simulé, les deux clubs jouent à pleine force. Contre Anvil, New Sheffield gagne environ 66 % du temps, contre 83 % pour une personne type à Rookie. Proposition : le garder, pour que jouer vaille mieux que simuler, et l'écrire à l'écran. Owner : Marco.
4. **La vitesse sur téléphone** : un match simulé prend 0,13 seconde sur le poste. Proposition : mesurer sur les deux téléphones dès la première tranche. Owner : Claude, puis Marco.
5. **Les couleurs en match** : l'essai s'est fait sur des images fixes. Proposition : comparer les quatre clubs en jeu avant de peindre les remplaçants. Owner : Marco.
6. **Le poids** : les 24 joueurs actuels pèsent 18 Mo, versions téléphone comprises. Proposition : repeindre à partir des mêmes fichiers quand c'est possible. Owner : Claude.

[^4]: `C:/git/projects/SpeedBall/analyse/roadmap.md:43`
[^5]: `C:/git/projects/SpeedBall/design/05-franchises-rivalries.md:10`
