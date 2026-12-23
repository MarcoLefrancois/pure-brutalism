# Plan: The Season, crédits et vestiaire (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-22 (« Oui, code »).

## Files that change
- `src/core/purse.ts` [NEW] : recette, prix, implants, joueurs libres, achats, choix des rivaux. Aucun écran, aucun son.
- `src/core/season.ts` [MODIFY] : bourse et effectif dans la saison, liste des hommes lue de la saison, achats des rivaux à la fermeture de la journée, sauvegarde.
- `src/core/squads.ts` [MODIFY] : un homme peut porter un implant ; les sept joueurs libres.
- `src/core/match.ts` [MODIFY] : un joueur garde la mention de son implant, pour l'affichage seulement.
- `src/core/story.ts` [MODIFY] : une recrue partante, numérotée 13 et plus, n'est plus prise pour un remplaçant.
- `src/game/season.ts` [MODIFY] : reçu, annonce des achats adverses, vestiaire, icône sur la feuille d'équipe ; noms lus de l'effectif.
- `src/game/main.ts`, `src/game/style.css` [MODIFY] : enchaînement, et les trois écrans de la maquette.
- `src/game/look.ts`, `src/game/figure.ts` [MODIFY] : la lueur, réglée homme par homme.
- `src/game/sculpt.ts` [MODIFY] : qui prête son corps à chaque recrue, et une image par club.
- `tools/sculpt/guests.py` [MODIFY] : numéros 13 à 19, couleurs des quatre clubs ; `public/sculpt/*` [NEW] : treize images de recrues, en deux tailles.
- `tests/purse.test.ts` [NEW], `tests/season.test.ts`, `tests/feud.test.ts` [MODIFY] : les preuves. `tests/baseline/*` ne change pas.

## Order of work
Tout se fait sur la branche locale `locker-room`. Chaque étape se termine par les types, tous les tests, la construction et un commit local.

1. **L'argent sur papier** (R1, R3, R4, R6, R7, R8, R9, R10, R16, R17, R20) : `src/core/purse.ts` [NEW], `src/core/season.ts`, `src/core/squads.ts`, `src/core/match.ts` et `src/core/story.ts` [MODIFY]. L'effectif de la saison d'abord, sans aucun achat : tous les tests actuels doivent passer tels quels. Les achats ensuite.
2. **Peser les achats** (R18, R19) : au moins 1 000 matchs simulés par cas, mêmes graines, calculs répartis en parallèle. Régler les implants, les 6 points des recrues et la recette, jamais les prix 300, 600 et 900. Après trois réglages sans atteindre R18, arrêter et demander à Marco.
3. **Le fil complet à l'écran** (R2, R5, R11, R12, R13, R21) : reçu, annonce, vestiaire avec les trois dépenses, icône. Les recrues portent d'abord le corps fait par le code, celui qui sert déjà quand une image manque.
4. **La lueur, sur un seul homme** (R14) : `src/game/look.ts` et `src/game/figure.ts` [MODIFY]. Mercer équipé, vu en Classic et en Broadcast. *Marco juge sur image avant les cinq autres implants.* Si elle ne se voit pas, un anneau au sol la remplace et la spec est corrigée dans le même commit.
5. **L'allure des recrues** (R15) : Corrigan d'abord, dans deux couleurs, comparé à ses coéquipiers en match ; puis les six autres. Peinture en parallèle, un dossier de travail par image.
6. **La mesure finale** (R16, R18, R19, R20, R21) : graines neuves, sauvegardes abîmées, saisons complètes au clavier et aux deux formats de téléphone.
7. **Validation de Marco**, puis fusion dans `main` et mise en ligne pour ses deux téléphones. *Accord réservé à Marco.*

## Risks
- **Étape la plus risquée** : la 1. La liste fixe des douze hommes sert à la fatigue, aux blessures, à l'équipe proposée, au bilan et à la sauvegarde. Un oubli ferait jouer un homme parti, ou effacerait une saison. L'effectif change donc seul, avant l'argent.
- **Effacer une partie en cours** : `revive` jette la saison entière si une donnée manque. Une saison sans bourse doit être complétée avant d'être vérifiée. Preuve : de vraies sauvegardes d'avant les crédits, à chaque journée.
- **Un homme parti qui revient dans un texte** : anciens résultats, meilleur buteur et rancune gardent son nom ; seuls l'équipe et la presse l'oublient. S'il était le rival attendu, la Blood Feud passe à son remplaçant, comme aujourd'hui pour un blessé.
- **Le hasard du moteur** : aucun tirage de plus dans un match. Le joueur libre et les achats des rivaux tirent de la graine de la saison.
- **La lueur partagée** : deux hommes qui ont le même corps partagent aussi sa donnée de lueur. Il faut un réglage par homme, sinon équiper l'un allumerait l'autre.
- **Le poids sur téléphone** : une image de recrue se télécharge seulement si l'homme est dans le match à jouer.
- **Option écartée** : peindre les recrues dans le navigateur. Le nom et les couleurs sont dans l'image, et cela ralentirait l'entrée en match des téléphones.
- **Option écartée** : commencer par l'écran du vestiaire. Il serait beau avant qu'on sache si les achats changent quelque chose.

## Proof
- R1 : test, une feuille de match connue donne chaque ligne et le total, au gagnant, au perdant et en cas de nulle.
- R2 : test, la somme des lignes égale le total ; navigateur, le reçu après un match joué et un match simulé.
- R3 : test, la même feuille paie pareil, jouée ou simulée, avec ou sans New Sheffield.
- R4 : test, 600 au départ, jamais sous zéro sur 200 saisons, rien ne passe à la saison suivante.
- R5 : navigateur, bouton présent aux six journées et avant la finale, sortie sans achat.
- R6 : test, léger prêt et non diminué, grave absent encore un match, deuxième soin refusé.
- R7 : test, un seul par homme, celui de son métier, attributs changés de la valeur du tableau et pas ailleurs.
- R8 : test, même joueur libre après rechargement, gardien impossible à remplacer, implant perdu avec l'homme parti, club toujours à douze.
- R9 : test, l'adversaire signe avec 900 et ne signe pas avec 899 ; jamais avant la finale.
- R10 : test, l'ordre des achats sur des clubs préparés, et aucun achat sans argent.
- R11 : test, l'annonce nomme chaque achat de l'adversaire du jour et aucun d'un autre club ; navigateur, un refus suivi d'une signature.
- R12 : navigateur, deux touchers, prix et reste affichés, au toucher, au clavier et à la manette.
- R13 : navigateur, les trois raisons de refus.
- R14 : captures en match, un homme équipé à côté d'un homme qui ne l'est pas, même corps, vues Classic et Broadcast.
- R15 : planche des treize images, face et dos ; nom et numéro lisibles.
- R16 : test, recharger après chaque achat redonne la même bourse ; navigateur, fermer la page juste après un achat.
- R17 : test, des saisons enregistrées avant les crédits, à chaque journée, continuent à zéro ; 40 000 altérations sans plantage.
- R18 : mesure, écart de victoires entre 7 et 13 sur 100, au moins 1 000 matchs par cas.
- R19 : mesure, de 0,7 à 1,3 achat par club et par match, sur 200 saisons.
- R20 : les matchs de référence de `tests/baseline`, identiques.
- R21 : navigateur, chaque écran nouveau en 390 × 664 et 667 × 320, aucun bouton hors de l'écran, texte jamais coupé.
- **Acceptation globale** : types, tests et construction réussis, aucune erreur dans le navigateur, une saison complète jouée par Marco, et sa réponse à la question « Les décisions entre les matchs changent-elles les matchs ? ».

## Anti-rationalization table
| Excuse / Tentation de raccourci | Réalité & Garde-fou |
| :---- | :---- |
| « L'écart est de 5 victoires, c'est presque 7 » | R18 est un seuil. On règle les implants, ou on demande à Marco. |
| « 300 matchs suffisent pour voir l'écart » | La marge serait d'environ 8 points, presque tout l'effet cherché. Garder 1 000 matchs par cas et les mêmes graines. |
| « Personne n'a une vieille sauvegarde » | Le jeu est en ligne et les amis de Marco jouent. Tester chaque journée. |
| « La lueur se voit bien sur la fiche du joueur » | Elle se juge en match, vue d'en haut. Captures aux deux caméras. |
| « Un test actuel gêne, je l'ajuste » | L'effectif doit d'abord passer les tests actuels tels quels. |
| « Les treize images d'un coup, ça ira plus vite » | Un défaut serait peint treize fois. Corrigan d'abord. |
