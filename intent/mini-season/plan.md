# Plan: The Season, la mini-saison (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-22 (« Oui, code »).

## Files that change
- `src/core/season.ts` [NEW] : calendrier, classement, usure, blessures sur plusieurs matchs, équipe proposée, finale, bilan, sauvegarde. Aucun écran, aucun son.
- `src/core/squads.ts` [MODIFY] : Ironport, Vespera, deux nouvelles forces, énergie de départ facultative par joueur.
- `src/core/match.ts` [MODIFY] : lit cette énergie ; Iron Grip et Overdrive ; prolongation facultative.
- `src/core/story.ts` [MODIFY] : la Blood Feud reçoit le club adverse au lieu de ne connaître qu'Anvil.
- `src/game/season.ts` [NEW] : écrans du classement, de la feuille d'équipe, du match simulé et du bilan.
- `src/game/simulate.ts`, `src/game/simulate.worker.ts` [NEW] : matchs simulés hors du fil d'affichage.
- `src/game/tale.ts`, `src/game/main.ts`, `src/game/menu.ts`, `src/game/screens.ts`, `index.html`, `src/game/style.css` [MODIFY] : entrée SEASON, enchaînement, noms des clubs, touchers au téléphone.
- `src/game/stage.ts`, `src/game/crowd.ts` [MODIFY] : couleurs des quatre clubs et habillage du club qui reçoit.
- `src/game/sculpt.ts`, `src/game/figure.ts` [MODIFY] : charger les deux clubs du match seulement, habiller un joueur d'une armure repeinte.
- `tools/sculpt/guests.py` [NEW] (prévu sous le nom `repaint.py`), `src/game/houses.ts` [NEW] : l'habillage de l'arène par club, `public/sculpt/*` [NEW] : les armures repeintes, à partir de l'essai de couleurs.
- `tests/season.test.ts` [NEW], `tests/story.test.ts`, `tests/match.test.ts` [MODIFY] : les preuves. `tests/baseline/*` ne change pas.

## Order of work
Chaque étape se termine par les types, tous les tests, la construction et un commit local.

1. **La saison sur papier** (R2, R3, R4, R5, R6) : `src/core/season.ts` [NEW], les deux clubs dans `src/core/squads.ts` [MODIFY] sans leur force, énergie de départ dans `src/core/match.ts` [MODIFY]. Une saison entière se joue en test, sans écran.
2. **Mesurer l'usure** (R4) : 200 saisons simulées. Cible : énergie moyenne au départ d'au moins 80, et aucun club à moins de neuf joueurs. Si la cible est ratée, corriger les 40 et 70, et le dire à Marco.
3. **Le fil mince, d'un bout à l'autre** (R1, R2, R3, R8, R9, R19) : SEASON au menu, classement, Play ou Simulate, bilan du match, journée suivante, jusqu'au sixième match. Équipe proposée d'office, armures teintées sans sculpture. Vitesse de simulation affichée en développement.
4. **La feuille d'équipe** (R5, R6, R7, R20) : énergie, blessures, échange en deux touchers, jouer blessé.
5. **Premier essai de Marco** (R4, R7, R9) : la fatigue change-t-elle ses choix, et la simulation est-elle rapide sur ses deux téléphones ? *Geste réservé à Marco ; la mise en ligne de l'essai demande son accord.*
6. **La façon de jouer des nouveaux clubs** (R10, R11, R12) : Iron Grip et Overdrive, réglées par la mesure de tous les duels.
7. **La Blood Feud dans la saison** (R15) : `src/core/story.ts` et `src/game/tale.ts` [MODIFY], club par club, avant le match retour. BLOOD FEUD quitte le menu à cette étape seulement, quand la saison la remplace vraiment.
8. **La fin** (R16, R17, R18) : finale, prolongation, champion sans New Sheffield, bilan.
9. **L'allure** (R13, R14) : armures violettes et ocre, puis arène aux couleurs du club qui reçoit. Comparer les quatre clubs en match avant de peindre les remplaçants. Écart : les remplaçants sont peints en même temps, parce que la même commande les produit sans travail de plus ; le jugement de Marco sur les quatre clubs vient donc avant la mise en ligne.
10. **Les vedettes** (R13) : Marco génère les images de Vance et de Reid à partir de deux prompts écrits par Claude ; sculpture dès qu'elles arrivent. Cette étape n'arrête aucune autre. *Images réservées à Marco.*
11. **La mesure finale** (R9, R12, R19, R20) : duels, saisons, parcours complet au clavier et aux formats de téléphone, sauvegardes abîmées.
12. **Validation de Marco**, puis fusion dans `main` et mise en ligne. *Accord réservé à Marco.*

    Mesuré le 2026-12-22, graines neuves, 300 matchs par duel :

    | Duel | Victoires du premier | Victoires du second |
    | :---- | :---- | :---- |
    | New Sheffield, Anvil | 53,7 % | 43,3 % |
    | New Sheffield, Ironport | 64,3 % | 32,3 % |
    | New Sheffield, Vespera | 57,3 % | 42,3 % |
    | Anvil, Ironport | 53,0 % | 46,0 % |
    | Anvil, Vespera | 47,7 % | 49,7 % |
    | Ironport, Vespera | 49,0 % | 49,3 % |

    200 saisons : énergie moyenne au départ de 83 à 85 à partir de la troisième journée, 2,41 blessés par match, jamais plus de trois absents par club. Sauvegardes : 40 000 altérations, aucun plantage. Parcours complets au clavier en 390 × 664 et 667 × 320, tous les boutons dans l'écran. Écart trouvé et corrigé : la première rencontre avec un club figeait l'écran 1 s pendant la simulation (R9), parce qu'un corps provisoire était fabriqué pour chacun des 12 joueurs ; il ne l'est plus que s'il sert (`src/game/figure.ts`). Restent les deux téléphones de Marco.

## Risks
- **Étape la plus risquée** : la 7. `src/core/story.ts` cite Anvil dans le choix du rival, les équipes, les manchettes et la sauvegarde ; un oubli mettrait un joueur d'Anvil chez Ironport. Un test cherchera, dans chaque texte produit, un nom étranger au match.
- **Le hasard du moteur** : un tirage de plus dans un match simple change tous ses résultats. Énergie, forces et prolongation ne tirent rien quand elles sont absentes ; les 4 parties de référence le prouvent.
- **La spirale de fatigue** : mesurée à l'étape 2, avant tout écran.
- **Le poids sur téléphone** : les fichiers de joueurs font déjà 18 Mo, toutes versions comprises. Charger deux clubs par match, jamais quatre.
- **Rejouer un match perdu** : quitter pendant un match le fait reprendre au coup d'envoi, donc on peut fuir une défaite. Accepté pour cette tranche ; une fois le match fini, le résultat est enregistré et la touche R ne le recommence plus.
- **Option écartée** : repeindre dans le navigateur. Cela alourdirait le premier affichage des téléphones ; les fichiers repeints se préparent à l'avance.
- **Option écartée** : faire d'abord les armures. Elles ne répondent pas à la question de l'étape ; les choix entre les matchs, oui.

## Proof
- R1 : navigateur, SEASON au clavier, à la souris et au toucher ; reprise après rechargement ; KICK OFF inchangé.
- R2 : test, chaque club joue six matchs, deux contre chaque adversaire, trois à domicile.
- R3 : test, un cas par règle d'égalité, dans l'ordre.
- R4 : test des gains de 40 et 70 et du plafond ; mesure de 200 saisons.
- R5 : test, un léger manque un match ou joue à 60 d'énergie au plus, un grave en manque deux ; répartition à 65 % sur 10 000 tirages, à 2 points près.
- R6 : test, neuf joueurs avec cinq blessés, et avec le gardien blessé.
- R7 : navigateur, accepter d'un toucher, échanger en deux touchers ; test de l'équipe proposée.
- R8 : test, même graine, même résultat ; le bilan égale les événements du match.
- R9 : navigateur, l'affichage continue pendant le calcul ; temps lu par Marco sur ses deux téléphones.
- R10 : test, passe et réception changent pendant 6 secondes après un arrêt propre, pas avant ni après.
- R11 : test, 8 % de vitesse pendant 4 secondes après une interception, pas sur une passe reçue d'un coéquipier.
- R12 : mesure, 300 matchs pour chacun des six duels, en parallèle ; les matchs de référence restent identiques.
- R13 : captures des quatre clubs en match, vues Classic et Broadcast ; aucune trace de rouge chez les deux nouveaux.
- R14 : captures de l'arène aux couleurs de chaque club et de la finale.
- R15 : test, un coupable par club adverse ; aucun nom étranger au match dans les textes ; navigateur, une promesse tenue et une brisée.
- R16 : test, le prochain point termine la prolongation ; sans point, le premier du classement gagne.
- R17 : test et navigateur, saison où New Sheffield finit troisième.
- R18 : test, chaque nom et chaque chiffre du bilan viennent des matchs joués.
- R19 : test de sauvegardes abîmées ; navigateur, quitter pendant un match et entre deux matchs.
- R20 : navigateur, chaque écran nouveau en 390 × 664 et 667 × 320, tous les boutons dans l'écran.
- **Acceptation globale** : types, tests et construction réussis, aucune erreur dans le navigateur, une saison complète jouée par Marco, et sa réponse à la question « Les décisions entre les matchs changent-elles les matchs ? ».

## Anti-rationalization table
| Excuse / Tentation de raccourci | Réalité & Garde-fou |
| :---- | :---- |
| « Les matchs de référence ont changé, je les réenregistre » | Le match simple validé aurait changé. Le fichier ne se réenregistre jamais ; on corrige le code. |
| « 200 saisons, c'est long, 20 suffisent » | 20 saisons laissent trop de hasard. Répartir le calcul en parallèle, garder 200. |
| « La simulation est rapide sur le poste, donc sur téléphone » | Rien ne le prouve. La mesure se fait sur les appareils à l'étape 5. |
| « Un duel est à 74 %, c'est presque 70 » | R12 est un seuil. On règle la force du club ou on demande à Marco. |
| « J'attends les images des vedettes » | La saison doit se jouer sans elles. Armure repeinte d'abord. |
