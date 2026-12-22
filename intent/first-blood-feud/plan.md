# Plan: The Season, première Blood Feud (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-22 (« Oui, code »).

## Files that change
- `src/core/story.ts` [NEW] : les règles de l'histoire (bilan, gravité, rival, promo, jauges, alignements, verdict, titre de journal). Aucun écran, aucun son.
- `src/core/squads.ts` [MODIFY] : les 21 noms ; un joueur peut porter une marque « blessé ».
- `src/core/match.ts` [MODIFY] : conditions facultatives du match (rival et cadence, souffle, coût des Link-Up, risque de blessure).
- `src/core/links.ts`, `src/core/combos.ts` [MODIFY] : le coût d'un Link-Up se lit par équipe.
- `src/core/ai.ts` [MODIFY] : la chasse du rival, et le même coût de Link-Up pour l'IA.
- `src/core/coach.ts` [MODIFY] : leur banc ne sort pas le rival parce qu'il est fatigué.
- `src/game/story.ts` [NEW] : l'écran entre les matchs, le dénouement, la sauvegarde.
- `src/game/main.ts`, `src/game/menu.ts`, `src/game/screens.ts`, `index.html`, `src/game/style.css` [MODIFY] : l'entrée du menu, l'enchaînement, le nom et le gros plan du rival.
- `tests/story.test.ts` [NEW], `tests/match.test.ts` [MODIFY] : les preuves.
- `tests/baseline.json` [NEW] : l'empreinte de 200 matchs simples, prise avant tout changement.

## Order of work
1. **L'empreinte d'abord** (R14) : jouer 200 matchs simples avec le moteur actuel et garder leur résultat exact dans `tests/baseline.json` [NEW]. Tout ce qui suit doit le reproduire.
2. **Les noms** (R12) : `squads.ts` [MODIFY], puis contrôle à l'œil sur les maillots, au banc et dans les annonces.
3. **Le fil mince, d'un bout à l'autre** (R1, R2, R5, R6, R9, R11) : menu, match 1, bilan, choix du ton, match 2 avec la chasse, verdict. Écran sobre, sans blessés absents ni jauges : cadence fixe de 10 secondes, 25 pour un Tank (mesuré : à 10 secondes, un Tank fait perdre 15 à 19 points de victoires, contre 8 permis). `story.ts` [NEW], `ai.ts` et `match.ts` [MODIFY].
4. **Premier essai de Marco** (R9) : la chasse se sent-elle, et est-elle juste ? La cadence se corrige ici, avant de construire le reste. *Geste réservé à Marco.*
5. **Les blessés** (R3, R4) : gravité, « Rest » ou « Play hurt », remplaçants, relève du rival absent, promesse passée à Ramsden.
6. **Les jauges** (R7, R8) : Crowd Hype et Heat, leurs effets, la cadence selon Heat.
7. **La mise en scène** (R10, R11) : nom au-dessus du rival, gros plan au coup d'envoi, titre de journal.
8. **La reprise** (R13) : sauvegarde, « Continue », sauvegarde illisible ignorée.
9. **La mesure finale** (R14) : 1 000 matchs par niveau, avec et sans la chasse, puis parcours complet dans le navigateur.
10. **Validation de Marco**, puis fusion dans `main` et envoi sur `MarcoLefrancois/pure-brutalism` (public). *Accord réservé à Marco.* Changé le 2026-12-22 à sa demande : « J'aimerais envoyé mon jeu sur github » ; le plan disait « aucun envoi ».

## Changes agreed on the way
- **Promesse Aggressive** (R6) : sortir le rival nommé, plutôt que n'importe quel joueur ; sans blessé au match 1, « un des leurs » reste. Mesuré : l'ancienne se tenait sans la viser dans 72 à 95 % des histoires, la nouvelle dans 27 à 45 %. Marco, 2026-12-22 : « Oui, le rival nommé ».
- **Cadence d'un Tank** (R9) : 35 à 25 secondes au lieu de 14 à 7, sinon il défait l'équilibre (R14).
- **Mesure finale** (R14) : 1 050 histoires par niveau ; victoires sans et avec la chasse : 89,9 / 87,7 %, 49,7 / 48,6 %, 9,9 / 8,2 %.
- **Validation** : « je valide la Blood Feud » (Marco, 2026-12-22).

## Risks
- **Étape la plus risquée** : la 3, parce que la chasse peut agacer ou briser l'équilibre. D'où l'essai dès l'étape 4.
- **Le hasard du moteur** : un seul tirage de plus dans le match simple change tous ses résultats. La gravité se tire donc dans l'histoire, après le match, et la chasse ne tire rien quand il n'y a pas de rival.
- **Un blessé change de nom en jeu** : son remplaçant reprend sa place, donc le bilan note le nom au moment de la blessure, pas à la fin.
- **La touche R** : dans l'histoire, elle recommence le match en cours. On peut donc rejouer un mauvais match 1 ; accepté pour cette tranche.
- **Option écartée** : donner au rival plus de vitesse ou de force. Plus simple à sentir, mais contraire à R9.
- **Option écartée** : jouer le match 2 avec toute l'équipe adverse plus agressive. Tu as choisi un homme précis.

## Proof
- R1 : navigateur, au clavier et à la souris ; la manette passe par le même code de liste, essai réel par Marco.
- R2 : `tests/story.test.ts`, un match simulé dont le bilan égale les événements comptés à part.
- R3 : test, 10 000 tirages donnent 65 % de légers à 2 points près ; un grave n'est jamais aligné.
- R4 : test, un joueur diminué commence à 60 d'énergie et porte 10 points de risque ; il y a toujours neuf joueurs, même avec cinq blessés.
- R5 : test, une ligne par cas : coupable présent, coupable absent, vengeur, vengeur absent, Aggressive, personne.
- R6 : test, chaque promesse tenue et brisée, avec les gains et les pertes du tableau de la spécification.
- R7 : test, valeurs de départ, ajouts, bornes 0 et 100.
- R8 : test, le souffle, le coût et le risque changent au seuil de 75, pas avant.
- R9 : test et mesure, intervalle réel entre deux charges à 40 et à 100 de Heat ; vitesse et force du rival inchangées ; élan présent avant chaque charge.
- R10 : navigateur, captures dans les vues Classic et Broadcast.
- R11 : navigateur, un verdict tenu et un verdict brisé.
- R12 : test, 24 noms, tous différents ; navigateur pour les maillots.
- R13 : navigateur, quitter puis revenir entre les matchs et pendant le match 2 ; test d'une sauvegarde abîmée.
- R14 : test, les 200 matchs égalent `tests/baseline.json` ; mesure de 1 000 matchs par niveau avec la personne simulée, écart de 8 points au plus.
- **Acceptation globale** : types, tests et construction réussis, aucun message d'erreur dans le navigateur, et Marco dit si ses décisions ont changé le match 2.

## Anti-rationalization table
| Excuse / Tentation de raccourci | Réalité & Garde-fou |
| :---- | :---- |
| « La chasse marche en simulation, l'essai peut attendre. » | L'IA ne s'agace pas. L'étape 4 bloque la suite. |
| « L'écart de victoire est de 10 points, c'est presque 8. » | On baisse la cadence et on remesure ; le seuil ne bouge que si Marco le dit. |
| « L'empreinte a changé, je la régénère. » | Interdit : on trouve le tirage ou la règle en trop. |
| « Le texte dit que la promesse compte, cela suffit. » | R8 et R9 doivent se mesurer dans le match. |
