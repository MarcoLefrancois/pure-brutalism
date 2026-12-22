# Spec: The Season, première Blood Feud
From: intent.md (Marco, accepted 2026-12-22). Status: accepted by Marco, 2026-12-22 (« Oui, j'accepte »).
Rules applied: `AGENTS.md` du projet SpeedBall (rien n'est décidé sans Marco), matrice narrative, règles de The Match.
Format: visual

## At a glance
- **Delivers** : une histoire en deux matchs, jouable depuis le menu, avec un écran entre les deux et un dénouement.
- **Sacrifices** : une seule façon de sentir la rancune sur le terrain, un rival qui te charge ; aucun crédit, aucune suite après le dénouement.
- **Key decision** : le ton de ta promo agit dès le match 2 ; la promesse, elle, se juge à la fin (*proposé*).
- **Status** : acceptée par Marco le 2026-12-22.

```mermaid
flowchart LR
  A[Match 1] --> B[Bilan : blessés, coupable]
  B --> C[Alignement : reposer ou jouer blessé]
  C --> D[Promo : ton et promesse]
  D --> E[Crowd Hype et Heat]
  E --> F[Match 2 : le rival te charge]
  F --> G[Dénouement : tenue ou brisée]
```

| Deferred or risk | Owner |
| :---- | :---- |
| Le rival peut rendre le match 2 injuste ou agaçant | Claude mesure, Marco juge en jouant |
| Les 21 noms peuvent ne pas te plaire | Marco |
| L'effet immédiat du ton n'est pas dans tes fiches | Marco |

## Requirements
Toutes les valeurs sont *proposées* et se règlent en jeu.

- **R1, entrée** : le menu offre « Blood Feud ». Le match simple reste là, identique.
- **R2, mémoire** : à la fin du match 1, le jeu retient le score, les buts de Mercer, chaque blessé et qui l'a blessé.
- **R3, gravité** : un blessé est léger (65 %) ou grave (35 %). Un grave manque le match 2.
- **R4, alignement** : pour chacun de tes blessés légers, tu choisis « Rest » ou « Play hurt ». Jouer blessé : il commence à 60 % de son énergie et son risque de blessure monte de 10 points. Les blessés de Krasnometal se reposent toujours.
- **R5, rival** : un seul homme porte la rancune, choisi dans cet ordre :
  - celui qui a blessé un des tiens (un titulaire d'abord, puis le dernier blessé) ;
  - sinon, si tu as blessé un des leurs, leur Enforcer numéro 4 vient le venger ;
  - sinon, si ta promo est Aggressive, Morozov ;
  - sinon, personne : le match 2 se joue sans Blood Feud.
- **R6, promo** : trois tons, une promesse chacun. L'écran montre l'effet du ton, puis le gain et la perte de la promesse, avant que tu choisisses.

| Ton | Effet immédiat | Promesse | Tenue | Brisée |
| :---- | :---- | :---- | :---- | :---- |
| Respectful | Heat -20 | Aucun titulaire blessé | Hype +8 | Hype -5 |
| Cocky | Hype +15 | Deux buts de Mercer | Hype +15, Heat +8 | Hype -12 |
| Aggressive | Heat +20, Blood Feud allumée | Blesser un rival | Heat +20 | Hype -10 |

- **R7, jauges** : Crowd Hype part de 50, avec +15 si tu gagnes le match 1 et +3 par but. Heat part de 40, avec +20 au premier blessé du match 1 et +10 par blessé de plus. Les deux restent entre 0 et 100 et ne se voient qu'entre les matchs et au dénouement.
- **R8, effets dans le match 2** : à 75 de Crowd Hype ou plus, tes joueurs reprennent leur souffle 15 % plus vite et tes Link-Up coûtent 15 % moins. Au-dessus de 75 de Heat, le risque de blessure monte de 5 points pour les deux clubs.
- **R9, la chasse** : dans le match 2, le rival quitte sa place pour charger le joueur que tu contrôles, même sans la balle. Une charge toutes les 14 secondes à 40 de Heat, toutes les 7 secondes à 100. Il suit les règles de tous : même vitesse, même force, même élan visible avant de frapper.
- **R10, le reconnaître** : son nom reste affiché au-dessus de lui pendant tout le match 2, et un gros plan le présente au coup d'envoi.
- **R11, dénouement** : après le match 2, un écran dit si la promesse est tenue ou brisée, montre les jauges, et affiche un titre de journal avec les vrais noms et le vrai score. Un seul bouton : retour au menu.
- **R12, noms** : les 24 joueurs ont un nom, au dos du maillot, au banc et dans les annonces.
- **R13, reprise** : quitter garde l'histoire. Le menu offre alors « Continue » ; un match quitté en cours reprend à son coup d'envoi.
- **R14, équilibre** : le match simple donne exactement les mêmes résultats qu'avant. Dans le match 2, la chasse ne change pas les chances de victoire de plus de 8 points, à chaque niveau.

| Noms proposés, n° | New Sheffield | Krasnometal |
| :---- | :---- | :---- |
| 1 | Stannard, Goalkeeper | Zatvorov, Goalkeeper |
| 2 | Garrick, Tank | Gromov, Tank |
| 3 | Thackray, Disruptor | Lisenko, Disruptor |
| 4 | Boothroyd, Enforcer | Volkov, Enforcer |
| 5 | Quill, Playmaker | Sorokin, Playmaker |
| 6 | Ludlam, Disruptor | Drozdov, Enforcer |
| 7 | Priestley, Striker | Kasatkin, Striker |
| 8 | *Mercer* (existant) | *Morozov* (existant) |
| 9 | *Ramsden* (existant) | Ryabin, Striker |
| 10 | Wragg, Striker | Zimin, Striker |
| 11 | Oakes, Disruptor | Kuvaldin, Enforcer |
| 12 | Cinder, Enforcer | Medvedko, Tank |

## Design
- **Une histoire à part du match** : un module de règles pures, `src/core/story.ts`, lit les événements d'un match terminé et produit les deux alignements et les conditions du suivant. Il ne connaît ni l'écran ni le son, donc il se teste et se simule.
- **Le match reçoit des conditions facultatives** : rival, bonus de souffle, risque ajouté, joueurs diminués. Sans elles, rien ne change (R14) : `createMatch` accepte déjà deux alignements au choix[^1].
- **La chasse prolonge un geste existant** : les Enforcers et les Tanks frappent déjà des joueurs sans ballon[^2], et la charge a déjà son élan d'avertissement[^6]. Le rival fait la même chose, avec une seule cible et une cadence.
- **Le contrepoids est naturel** : pendant qu'il te cherche, il laisse un trou dans son équipe.
- **Remplacements** : le réserviste le plus proche du blessé prend sa place, selon la règle déjà en jeu[^7]. S'il manque plus de trois hommes, les blessés les moins atteints jouent diminués.
- **Écran entre les matchs** : une seule page, trois blocs (bilan, alignement, promo), au clavier, à la souris et à la manette comme le reste. Textes en anglais.
- **Sauvegarde** : dans le navigateur, sous une clé séparée de tes réglages. Une sauvegarde illisible est ignorée et l'histoire recommence.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| Les tons, les promesses et leur mémoire suivent la matrice narrative déjà décidée[^3]. | R6 : promesses, gains et pertes repris de la matrice, sans les crédits. L'effet immédiat est ajouté (concern 1). La mémoire tient dans le dénouement, puisque l'histoire s'arrête là. |
| Un blessé léger se repose, ou joue avec un risque d'aggravation, comme dans les fiches de carrière[^4]. | R3, R4 |
| Les noms sont originaux ; Marco les valide avant qu'ils soient acquis. | R12 et le tableau des noms |
| Les matchs gardent leurs règles et leur équilibre validés à l'étape 2. | R9, R14 |
| Hors périmètre : calendrier, autres clubs, transferts, crédits, simulation des matchs, Deflect et la surveillance. | Aucune exigence n'y touche ; les gains en crédits de la matrice sont laissés de côté. |

## Open questions from the intent
- Qui est le rival quand la blessure vient d'un joueur lui-même sorti du match, ou quand c'est toi qui as blessé quelqu'un ?
  - *Proposé* (R5) : si le coupable est lui-même blessé et absent, Volkov prend la rancune à sa place ; si c'est toi qui as blessé, Volkov venge son coéquipier. Si Volkov est absent, c'est Morozov.
- Que devient la promesse de Mercer s'il est blessé avant le match 2, ou pendant ?
  - *Proposé* : avant, la promesse passe à Ramsden, et l'écran le dit avant ton choix ; s'il manque aussi, au Striker suivant. Pendant, elle est brisée si les deux buts ne sont pas déjà marqués.
- Jusqu'où le rival peut-il te chercher sans défaire l'équilibre et les trois niveaux de difficulté ?
  - *Proposé* (R9, R14) : une charge toutes les 7 à 14 secondes, et 8 points d'écart de victoire au plus. Je mesure, puis tu juges.
- Qu'est-ce que Crowd Hype et Heat changent dans le match 2, et de combien ?
  - *Proposé* : R8 et la cadence de R9. Les seuils de 75 et le risque de 5 points viennent de tes fiches[^5].
- Que se passe-t-il si on quitte entre les deux matchs ?
  - *Proposé* : R13.
- Par où entre-t-on dans cette histoire depuis le menu ?
  - *Proposé* : R1.

## Areas of concern
1. **Le ton agit deux fois.** Dans la matrice, gains et pertes tombent après le match. Appliquée telle quelle, une promo Respectful ou Cocky ne changerait rien au match 2, et l'étape n'aurait pas sa réponse. Je propose un effet immédiat du ton, en plus. Owner: Marco.
2. **Un rival agaçant.** Être chargé sans ballon peut frustrer. Proposition : l'élan visible reste, et la cadence baisse si ton essai le dit. Owner: Marco.
3. **Deux histoires sur dix sans blessé.** Selon l'IA, environ 20 % des matchs 1 finissent sans blessure ; la rancune dépend alors de ta promo. C'est ton choix de la ronde 1. Owner: Marco.
4. **Noms.** Vérifiés contre tes fiches seulement, pas sur le web. Owner: Marco.

[^1]: `src/core/match.ts:175`
[^2]: `src/core/ai.ts:154`
[^3]: `C:/git/projects/SpeedBall/analyse/narrative-matrix.md:3`
[^4]: `C:/git/projects/SpeedBall/design/02-career.md:28`
[^5]: `C:/git/projects/SpeedBall/design/08-balancing-economy.md:18`
[^6]: `src/core/ai.ts:135`
[^7]: `src/core/coach.ts:7`
