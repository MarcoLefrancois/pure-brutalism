# Spec: The Season, crédits et vestiaire
From: intent.md (Marco, accepted 2026-12-22). Status: accepted by Marco, 2026-12-22 (« Oui, j'accepte »).
Rules applied: `AGENTS.md` du projet SpeedBall (rien n'est décidé sans Marco), spec de la mini-saison.
Format: visual

## At a glance
- **Delivers** : après chaque match, une recette détaillée ; avant le suivant, un vestiaire où soigner, équiper et engager.
- **Sacrifices** : les implants changent seulement des attributs ; les deux rivaux qui jouent entre eux n'ont pas de joueur libre ce jour-là (*proposé*).
- **Key decision** : un joueur libre refusé peut être en face de toi le même jour (Q19), donc chaque recrue est peinte aux couleurs de deux clubs.
- **Status** : acceptée par Marco le 2026-12-22 ; aucun code.

```mermaid
flowchart TD
  A[Bilan du match et recette] --> B[Les trois rivaux dépensent]
  B --> C[Classement : ce que l'adversaire a acheté]
  C --> D[Vestiaire : soin, implant, joueur libre]
  D --> E[Joueur libre refusé : l'adversaire décide]
  E --> F[Match joué ou simulé]
  F --> A
```

| Deferred or risk | Owner |
| :---- | :---- |
| Les achats pèsent trop, ou pas assez, sur les victoires | Claude mesure |
| La lueur se perd vue d'en haut | Claude essaie, Marco juge |
| Les sept noms de recrues peuvent ne pas te plaire | Marco |
| Deux rivaux sans joueur libre le jour où ils s'affrontent | Marco |
| Treize images de plus à peindre et à héberger | Claude |

## Requirements
Toutes les valeurs sont *proposées*, sauf celles des questions Q1 à Q20 de l'intention.

- **R1, recette** : chaque club reçoit 300, plus 40 par but et 50 par blessé des deux clubs, plus 100 si l'avantage change de main dans les 30 dernières secondes de la deuxième mi-temps ou de la prolongation. Le gagnant reçoit 200 de plus. Une promesse tenue ajoute 100.
- **R2, reçu** : le bilan du match montre chaque ligne de la recette et le total en poche.
- **R3, même calcul** : la recette est la même pour un match joué, un match simulé et un match entre rivaux.
- **R4, bourse** : chaque club commence une saison neuve avec 600. Une bourse n'est jamais négative. Tout s'efface à la fin de la saison.
- **R5, vestiaire** : un bouton LOCKER ROOM sur l'écran du classement, avant chaque match de New Sheffield, finale comprise. On peut toujours sortir sans rien acheter.
- **R6, soin, 300** : il retire un match d'absence. Un seul soin par blessure : un blessé léger rejoue au prochain match sans être diminué, un blessé grave en manque encore un.
- **R7, implant, 600** : un par homme, celui de son métier, jusqu'à la fin de la saison. Il ne se retire pas et ne se revend pas.
- **R8, joueur libre, 900** : un homme s'offre avant chaque match, tiré de la saison. Il arrive reposé, avec 10 points de plus dans les deux forces de son métier. Il prend la place d'un homme choisi, sauf le gardien ; celui qui part emporte son implant.
- **R9, refus** : si New Sheffield joue ou simule sans l'engager, l'adversaire du jour l'engage quand il a 900, à la place de son homme de champ le plus longtemps blessé, sinon le plus fatigué. Avant la finale, un refus reste sans suite.
- **R10, rivaux** : après chaque journée, chaque rival achète dans cet ordre tant qu'il a l'argent : soin d'un partant, implant de sa vedette, implant d'un autre partant. S'il a trois partants équipés, il garde son argent pour un joueur libre. *Précisé à l'étape 2, à confirmer par Marco* : il ne soigne pas un partant, sauf sa vedette, quand un remplaçant du même métier est prêt ; il équipe un métier différent à chaque fois ; il fait un premier achat avant la première journée.
- **R11, annonce** : l'écran du classement dit ce que l'adversaire du jour porte et qui il a engagé. S'il signe un joueur refusé, on l'apprend avant le coup d'envoi.
- **R12, confirmation** : un achat demande deux touchers. Le premier montre le prix, l'avantage, le défaut et ce qu'il restera ; le second achète. Un achat est définitif.
- **R13, achat impossible** : le bouton reste visible, éteint, avec la raison : argent manquant, déjà soigné, déjà équipé.
- **R14, lueur** : un homme équipé porte une lueur ambre sur la partie du corps touchée, en match, et une icône sur la feuille d'équipe. La même couleur sert aux quatre clubs. *Précisé à l'étape 4, retenu par Marco le 2026-12-22 (« Oui, continue »)* : une bande ambre sur le casque s'ajoute, parce que les épaules cachent le reste en vue Classic.
- **R15, allure des recrues** : un corps déjà sculpté, repeint, avec son nom et son numéro, de 13 à 19. *Planche des treize tenues aimée par Marco le 2026-12-22 (« j'aime la planche », dit dans une autre session et rapporté ici)*  ; noms retenus par Marco le 2026-12-23 (« Oui, garde-les ») : Corrigan, Adeyemi, Steenkamp, Quarles, Moreau, Takeda, Holloway. L'allure en match reste à confirmer par Marco.
- **R16, sauvegarde** : chaque achat s'enregistre avant d'être montré. Fermer la page ne rend ni ne retire d'argent. Recharger redonne le même joueur libre et les mêmes achats adverses.
- **R17, ancienne saison** : une saison enregistrée avant les crédits continue avec zéro crédit partout. Une sauvegarde abîmée est ignorée, comme aujourd'hui.
- **R18, poids** : sur au moins 1 000 matchs simulés par cas, avec les mêmes graines, New Sheffield gagne de 7 à 13 matchs de plus sur 100 quand il dépense selon R10 et que personne d'autre ne dépense.
- **R19, budget** : en simulation, un club fait de 0,7 à 1,3 achat par match.
- **R20, match simple** : KICK OFF, WATCH et les matchs de référence restent identiques.
- **R21, téléphone** : chaque écran nouveau se lit et se touche en 390 × 664 et en 667 × 320, au toucher, au clavier et à la manette.

### Implants proposés
Réglés à l'étape 2 : sur 2 040 matchs par cas et des saisons neuves, 10,4 victoires de plus sur 100 (marge 2,9) et 1,12 achat par club et par match.

| Métier | Implant | Avantage | Défaut |
| :---- | :---- | :---- | :---- |
| Goalkeeper | Hydraulic Reach Arms | DEF +16, THR +6 | SPD −8 |
| Tank | Titanium Core | DEF +14, POW +16 | SPD −6 |
| Enforcer | Kinetic Pauldrons | POW +18 | STA −10 |
| Disruptor | Servo-Knee Slides | ATT +20, POW +12 | STA −10 |
| Playmaker | Neural Predictor | INT +14, SPD +12 | DEF −6 |
| Striker | Reflex Boosters | SPD +10, POW +12 | DEF −8 |

### Joueurs libres proposés

| Numéro | Nom | Métier |
| :---- | :---- | :---- |
| 13 | Corrigan | Enforcer |
| 14 | Adeyemi | Striker |
| 15 | Steenkamp | Tank |
| 16 | Quarles | Disruptor |
| 17 | Moreau | Playmaker |
| 18 | Takeda | Striker |
| 19 | Holloway | Enforcer |

## Design
- **Règles à part** : un module `src/core/purse.ts`, sans écran ni son : recette, prix, achats, choix des rivaux. `src/core/season.ts` l'appelle à la fermeture de la journée.
- **Recette calculée, jamais devinée** : la feuille de match garde déjà les buts, les blessés, le moment décisif et la promesse[^1].
- **Effectif de la saison** : aujourd'hui, la liste des hommes d'un club est fixe[^2]. Elle deviendra une lecture de la saison : les douze d'origine, moins ceux qui sont partis, plus les recrues. La feuille d'équipe, la presse, le bilan et la sauvegarde liront tous cette liste. Les hommes partis restent connus, pour que les anciens résultats gardent leurs noms.
- **Implants** : des attributs modifiés au moment de former l'équipe[^3]. Le moteur du match ne change pas, sauf pour dire à l'affichage qui est équipé.
- **Lueur** : les corps portent déjà une donnée de lueur par sommet[^5] ; une zone par implant (bras, torse, épaules, genoux, visière, jambes) l'allume, sans repeindre personne.
- **Recrues** : un corps emprunté et une image à soi, comme les hommes d'Ironport et de Vespera[^6]. L'adversaire de chaque journée est connu d'avance : deux images par recrue suffisent pour les six premières, une pour la finale. Une image se télécharge seulement si l'homme est engagé dans le match à jouer.
- **Écran** : l'écran de saison actuel reçoit une vue de plus, avec les mêmes boutons et la même navigation. Maquette : `C:/git/projects/SpeedBall/analyse/locker-room-mockup.png`.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Même moteur** : un match simulé suit les règles d'un match joué. | R3 ; les implants passent par les attributs, lus par les deux |
| **Trois absents au plus** : aucun club ne manque de plus de trois hommes[^4]. | R8 et R9 remplacent un homme par un autre : le club reste à douze, la règle actuelle s'applique |
| **Téléphone** : chaque écran tient sur un petit téléphone, debout ou couché. | R21 |
| **Aucun achat réel** : les crédits se gagnent en jouant, jamais avec de l'argent. | R1 et R4 sont les seules entrées d'argent |
| **Hors périmètre** : transferts, salaires, commanditaires, crédits au sol, implants illégaux, carrière sur plusieurs saisons. | Aucune exigence n'en parle |
| **Rien d'emprunté** : aucun nom, visuel, texte ou son du jeu de 1990. | Implants tirés du carnet de Marco ; noms des recrues retenus par Marco (concern 3) |

## Open questions from the intent
- Quel avantage et quel défaut porte l'implant de chaque métier ? À écrire dans la spécification, puis à mesurer. *Proposé* : le tableau des implants, réglé jusqu'à tenir R18.
- La lueur d'un implant se remarque-t-elle vue d'en haut ? À essayer avant de la généraliser. Reportée, parce que seul un essai en match le dira (concern 2).
- Quels montants exacts gardent environ un achat par match ? À régler par simulation. *Proposé* : R1, réglée jusqu'à tenir R19. Les prix restent 300, 600 et 900.

## Areas of concern
1. **Le poids des achats** : personne ne sait encore ce que vaut un implant. Proposition : construire les règles sans écran d'abord, mesurer R18 et R19, corriger les tableaux, puis seulement dessiner. Owner : Claude mesure.
2. **La lueur vue d'en haut** : elle peut se perdre dans la lumière de l'arène ou se confondre avec l'ambre du ballon chargé. Proposition : un essai sur un seul homme, en vue Classic et Broadcast, avant les cinq autres. Si elle ne se voit pas, un anneau au sol la remplace. Owner : Claude essaie, Marco juge.
3. **Les noms des recrues** : les sept sont inventés ici. Proposition : Marco raye ceux qu'il n'aime pas. Owner : Marco. **Réglé le 2026-12-23** : « Oui, garde-les ».
4. **Les matchs entre rivaux** : « mêmes règles » (Q5) voudrait un joueur libre pour eux aussi. Il faudrait le peindre dans deux couleurs de plus, pour un homme qu'on verrait rarement. Proposition : ne pas en offrir ces jours-là ; chaque rival a sa chance les deux fois où il t'affronte. Owner : Marco.
5. **La promesse** : seul New Sheffield parle à la presse, donc lui seul peut toucher les 100 de R1. Proposition : le garder, c'est la récompense d'un risque. Owner : Marco.
6. **Le poids des images** : treize images, dans les deux tailles, ajoutent environ 6 Mo au site. Un joueur en télécharge une seule à la fois, 0,1 Mo sur téléphone. Owner : Claude.
7. **La finale** : l'adversaire n'est connu qu'au dernier jour. Peindre la septième recrue dans quatre couleurs coûterait trois images pour un seul match. Proposition : un refus reste sans suite avant la finale. Owner : Marco.

[^1]: `src/core/season.ts:23`
[^2]: `src/core/season.ts:30`
[^3]: `src/core/season.ts:87`
[^4]: `src/core/season.ts:15`
[^5]: `src/game/look.ts:14`
[^6]: `src/game/sculpt.ts:22`
