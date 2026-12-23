# Intent: The Season, crédits et vestiaire
Author: Marco. Status: accepted by Marco, 2026-12-22 (« je confirme l'intention, écris la spécification »).
Format: visual

## At a glance
- **Delivers** : entre deux matchs, une recette à lire et trois façons de la dépenser, pour les quatre clubs.
- **Sacrifices** : ni ferveur durable, ni marché de transferts, ni salaires ; tout s'efface à la fin de la saison.
- **Key decision** : le spectacle des deux clubs paie les deux clubs ; le gagnant touche une prime.
- **Status** : acceptée par Marco le 2026-12-22 ; aucun code.

```mermaid
flowchart LR
  M[Match joué ou simulé] --> R[Recette du spectacle]
  R --> V[Vestiaire]
  V --> S[Soin 300]
  V --> I[Implant 600]
  V --> H[Recrue 900]
  S --> N[Match suivant]
  I --> N
  H --> N
```

## Problem
- **Question de l'étape** : « Les décisions entre les matchs changent-elles les matchs ? »[^1]
- **Peu de choix** : entre deux matchs, on choisit seulement qui joue et qui se repose[^2].
- **Aucun remède** : 2,41 blessés par match sur 200 saisons simulées, et rien d'autre à faire qu'attendre[^3].

## Proposed outcome
- **Trois dépenses** : soigner un blessé, équiper un joueur, engager un remplaçant, avec le même argent.
- **Budget serré** : soin 300, implant 600, recrue 900, pour environ 675 par match et 600 en poche au départ ; on peut aussi garder ses crédits pour plus gros.
- **Le spectacle paie** : une note par match (buts et blessés des deux clubs, revirement, promesse tenue, prime au gagnant), remise à zéro ensuite.
- **Même calcul partout** : un match simulé rapporte autant qu'un match joué.
- **Adversaires** : les trois autres clubs dépensent selon les mêmes règles, et on apprend leurs achats avant de les affronter.
- **Soin** : il rend un blessé un match plus tôt, une seule fois par blessure.
- **Implant** : un seul par joueur, un par métier, avec un avantage et un défaut ; il luit sur le corps en match et porte une icône sur la feuille d'équipe.
- **Recrue** : un joueur libre différent s'offre avant chaque match, à prendre ou à laisser ; corps déjà sculpté, repeint, avec son nom et son numéro. Elle remplace un homme choisi, jusqu'à la fin de la saison.
- **Refus** : l'adversaire du jour peut engager le joueur libre refusé, s'il a l'argent.
- **Poids visé** : un club qui dépense bien gagne environ 10 matchs de plus sur 100 qu'un club égal qui ne dépense rien.
- **Saison neuve** : crédits, équipement et recrues s'effacent à la fin de la saison.
- **Saison déjà commencée** : elle continue, avec zéro crédit pour les quatre clubs.

## Affected users and systems
- **Joueurs** : ceux du site public, sur ordinateur et téléphone, y compris avec une saison commencée.
- **Jeu** : règles de la saison, sauvegarde, écrans entre les matchs, corps des recrues, lueur des implants.

## Constraints
- **Même moteur** : un match simulé suit les règles d'un match joué.
- **Trois absents au plus** : aucun club ne manque de plus de trois hommes[^4].
- **Téléphone** : chaque écran tient sur un petit téléphone, debout ou couché.
- **Aucun achat réel** : les crédits se gagnent en jouant, jamais avec de l'argent.
- **Hors périmètre** : transferts, salaires, commanditaires, crédits au sol, implants illégaux, carrière sur plusieurs saisons.
- **Rien d'emprunté** : aucun nom, visuel, texte ou son du jeu de 1990.

## Open questions
- Quel avantage et quel défaut porte l'implant de chaque métier ? À écrire dans la spécification, puis à mesurer.
- La lueur d'un implant se remarque-t-elle vue d'en haut ? À essayer avant de la généraliser.
- Quels montants exacts gardent environ un achat par match ? À régler par simulation.

## Detail
<!-- Ce que les puces courtes ont laissé : réponses citées en entier, mesures, notes d'entretien. Rien ne se perd ; « Aucun. » s'il n'y a rien. Les définitions des notes de bas de page viennent en fin de fichier, une par source : « [^1]: `chemin:ligne` ». -->

Ronde 1, réponses de Marco le 2026-12-22 (confiance 5 sur 5) :
- Q1 : « A — Soigner, équiper, engager un remplaçant »
- Q2 : « A — Budget libre mais serré : environ un achat par match »
- Q3 : « A — Le spectacle : la foule paie, gagner aide, une promesse tenue aussi »
- Q4 : « A — Rien : chaque saison repart à neuf »

Ronde 2, réponses de Marco le 2026-12-22 (confiance 5 sur 5) :
- Q5 : « A — Oui, mêmes règles, et on l'apprend avant de les affronter »
- Q6 : « A — Il rend un blessé un match plus tôt »
- Q7 : « A — Un implant par joueur, un implant par métier, avec un avantage et un défaut »
- Q8 : « A — Un joueur libre différent s'offre avant chaque match, à prendre ou à laisser »

Ronde 3, réponses de Marco le 2026-12-22 (confiance 4 sur 5) :
- Q9 : « A — Une note de spectacle par match, remise à zéro »
- Q10 : « A — Oui, même calcul partout »
- Q11 : « A — Des corps déjà sculptés, repeints, avec leur nom et leur numéro »
- Q12 : « A — Une lueur sur le corps en match, et une icône sur la feuille d'équipe »

À essayer : la lueur d'un implant se remarque-t-elle depuis la caméra Classic, vue d'en haut ?

Mesure du 2026-12-22, règles actuelles, 48 saisons simulées (1 248 recettes de club) : 3,49 buts et 2,32 blessés par match, les deux clubs réunis ; un moment décisif dans les 30 dernières secondes d'une mi-temps, à partir de la deuxième, dans 21 % des matchs. Recette d'essai, moyenne 675 crédits dans les deux cas :
- Tout le spectacle compte pour les deux clubs (300 + 40 par but + 50 par blessé + 100 si la fin bascule + 200 au gagnant) : gagnant 776, perdant 576 ; premier du classement 727, dernier 619.
- Chacun est payé pour ses coups (300 + 80 par but marqué + 100 par adversaire blessé + 100 + 200) : gagnant 849, perdant 502 ; premier 758, dernier 585.
La promesse tenue n'est pas comptée dans ces essais.

Ronde 4, le 2026-12-22, acceptée par délégation : « prends tes recommandations pour la ronde 4 »
- Q13 : « A — Tout le spectacle, des deux côtés ; le gagnant a une prime »
- Q14 : « A — Trois paliers : soin 300, implant 600, recrue 900 »
- Q15 : « A — Elle remplace un homme que je choisis, jusqu'à la fin de la saison »
- Q16 : « A — Elle continue, et les crédits partent de zéro pour les quatre clubs »

Les sections « Constraints » et « Open questions » sont une proposition de Claude, acceptée par Marco avec l'intention.

Ronde 5, le 2026-12-22, acceptée par délégation : « prends tes recommandations pour la ronde 5 »
- Q17 : « A — 600 crédits, de quoi acheter un implant avant le premier match »
- Q18 : « A — Non, un seul soin par blessure »
- Q19 : « A — Ton adversaire du jour peut l'engager, s'il a l'argent »
- Q20 : « A — Environ 10 de plus sur 100 matchs »

Revue de contrôle, 2026-12-22 :

| Point | État | Par quoi |
| :--- | :--- | :--- |
| Environnements | couvert | ordinateur et téléphone, site public |
| Rayon d'impact et données | couvert | saison commencée gardée (Q16) |
| Ordre et concurrence | couvert | recette, achats, achats adverses annoncés, match |
| Preuve réelle | couvert | cible de Q20 mesurée par simulation, puis essai de Marco |
| Opérations omises | reporté à la spec | ordre d'achat des trois rivaux ; joueur libre des matchs entre rivaux |
| Erreurs | reporté à la spec | sauvegarde abîmée, page fermée pendant un achat |
| Transformations de données | couvert | crédits ajoutés à une ancienne sauvegarde (Q16) |
| Valeurs exactes | couvert | 300, 600, 900 et 600 au départ, à régler par simulation |
| Interdits | couvert | section Constraints |
| Chemin nominal | couvert | lire la recette, dépenser ou garder, jouer |
| Exceptions et rejets | couvert | pas assez d'argent, un soin par blessure, un implant par joueur |
| Mode dégradé | sans objet | jeu hors serveur, sauvegarde locale |
| États d'interface | reporté à la spec | maquette du vestiaire avant tout code |
| Ajouts de Marco | aucun | champ libre vide aux rondes 3 à 5 |

[^1]: `C:/git/projects/SpeedBall/analyse/roadmap.md:11`
[^2]: `src/core/season.ts:11`
[^3]: `intent/mini-season/plan.md:44`
[^4]: `src/core/season.ts:15`
