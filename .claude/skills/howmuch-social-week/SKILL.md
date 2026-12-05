---
name: howmuch-social-week
description: Prépare et programme les posts HOW MUCH?! sur Instagram et TikTok (Reels de prix, carte à trous, défi du mois, bilan mensuel, réclamation de fiche) avec les vrais prix de la base, le template vidéo et Metricool. À utiliser pour « prépare la semaine », « nouveaux posts », « mets à jour les posts », « bilan du mois », « défi du mois ».
---

# HOW MUCH?! · posts Instagram et TikTok

Objectif du compte @howmuch.live : faire venir des **contributeurs** (des gens qui ajoutent des prix sur howmuch.live), pas seulement des abonnés. Chaque post finit par une action : trouver le lieu sur la carte, ajouter un prix, commenter son Bezirk.

Réponds à Hugues en français, direct et honnête.

**Règle de Hugues (5/12/2026) : rien ne part directement.** Tout post préparé entre dans Metricool en **brouillon** (`draft: true`), et la vidéo ou l'image lui est envoyée dans le chat avant. C'est Hugues qui le valide et le publie ou le programme. Ne jamais créer ni mettre à jour un post avec `draft: false`, même avec son accord sur l'idée, sauf s'il dit explicitement « programme-le ».

## Outils et accès

- **Base de données** : connecteur Lovable, `query_database`, projet `17cb4adf-2999-46ad-a0b9-a9cf74e4894a` (tables `places`, `place_prices`). Lecture seule, jamais d'écriture.
- **Template vidéo** : dépôt GitHub `Hugues000-bit/h.m.09.10.26`, dossier `template/` (Remotion 4.0.484, React 18). Ajouter le dépôt avec `add_repo` (accès push), cloner, `npm install` dans `template/`.
- **Hébergement des médias** : même dépôt, dossier `AAAA-MM/`. Les liens publics sont `https://raw.githubusercontent.com/Hugues000-bit/h.m.09.10.26/main/<chemin>`. Toujours donner un **nouveau nom de fichier** à une version refaite (suffixe `-vMMDD`), sinon le cache renvoie l'ancienne.
- **Programmation** : connecteur Metricool, marque `blogId 7319232` (Instagram howmuch.live), fuseau `Europe/Vienna`. Metricool copie les médias chez lui au moment de la programmation.
- **Rendu** : `npx remotion render src/howmuch/index.tsx <Id> out.mp4 --codec=h264 --crf=18 --browser-executable=<chromium headless_shell>`. Dans l'espace cloud : `/opt/pw-browsers/chromium_headless_shell-*/chrome-linux/headless_shell`. Couvertures : `npx remotion still ... --frame=N` avec N = 0 pour `PriceVideo`, 0 pour `GapMap` / `GapKruegerl`, 55 pour `CheapestKruegerl` / `CheapestCappuccino` / `ChallengeKruegerl`, 0 pour `QuizCappuccino`, 120 pour `Monthly`, 0 pour `AustriaMonthly`, 240 pour `ClaimBar`/`ClaimCafe`.

## Données : les règles

- Un seul prix par lieu : le plus récent (`distinct on (place_id, product, variant) order by created_at desc`), `status='active'` sur le prix et le lieu, ville Vienne.
- Une seule taille comparable par vidéo : Krügerl = `beer/draft_large`, Seidl = `beer/draft_small`, Döner = `kebab/sandwich`, Weißer Spritzer = `spritzer/weisser`, Aperol = `spritzer/aperol`, Cappuccino = `coffee/cappuccino`, Burger = `burger/craft`, Pizza = `pizza/whole`.
- Bezirk : code postal de l'adresse (`\m1(0[1-9]|1\d|2[0-3])0\M`), sinon position GPS dans les contours officiels (`template/data/vienna-districts.geo.json`, data.wien.gv.at, CC BY 4.0 : toujours citer la source).
- **Au moins 12 lieux** par Reel. En dessous, choisir un autre produit ou une zone plus large.
- **Pas de moyenne ni de médiane** dans les posts (choix de Hugues). Seulement des prix réels : le moins cher, le plus cher, l'écart en %, le nombre de lieux. Le template a `showMedian: false`.
- **Le lieu le plus cher n'est jamais nommé**, seulement son code postal. Le moins cher n'est pas nommé non plus dans la vidéo : la réponse est sur howmuch.live (« Where's the 4,50 € one? »).
- **Éviter un produit dont le prix le plus cher est celui de Limon** (le lieu de travail de Hugues).
- **Signaler avant de programmer** : un prix minimum ou maximum isolé (très loin des suivants), plus vieux que 6 mois, ou probablement d'une autre taille. Un Reel dont l'accroche repose sur un prix douteux part en **brouillon** (`draft: true`) tant que Hugues ne l'a pas vérifié.

## Format et calendrier

- **3 Reels par semaine** : lundi 12 h 00, mercredi 12 h 30, vendredi 12 h 30.
- **Pas de stories** (choix de Hugues, 22/10 : trop de travail à la main). Ne pas en programmer, ne pas en proposer.
- **Thème** : séries de 4 Reels sombres puis 4 clairs (`theme: "light"` dans la copie, couleurs du mode jour de l'app). Garder le compte d'un mois sur l'autre en regardant les posts déjà programmés.
  - **Contrôle obligatoire avant chaque vidéo** (oubli de mi-novembre à début décembre 2026, la grille est devenue toute noire) : regarder le thème des 4 derniers posts publiés **et** programmés sur chaque réseau (Instagram, TikTok, Facebook), et choisir le thème qui suit la série. Le dire à Hugues en une ligne quand on lui envoie la vidéo (« 2e clair sur 4 »). Un élément sombre qui remplit l'écran (carte, panneau) compte comme sombre pour la grille : en série claire, le garder petit ou clair.
  - Point de départ : au 5/12/2026, les 4 posts suivants sont **clairs**.
- **Rotation des sujets** (règle du 5/12/2026, après trois posts cappuccino d'affilée et des vues en baisse) : jamais le même produit à moins de 3 semaines sur un même réseau ; **pas de cappuccino ni de Melange avant janvier 2027** (sauf la mise à jour du défi si la barre bouge) ; alterner les formats (vidéo de données, puis carrousel ou autre format, jamais trois fois le même gabarit de suite).
- **Langue** : anglais en grand, allemand en petit dessous (`hookDe`, `dataDe`, `pctDe`, `stampDe`, `ctaDe`). Les mots viennois (Krügerl, Bezirk, G'spritzter) ne se traduisent pas.
- **Varier les produits** : pas deux Reels du même produit dans la même semaine si on peut l'éviter.
- Formats disponibles dans le template :
  - `PriceVideo` (11 s, rythme du 5/11) : image 0 = le prix **le plus cher** en rose + « ?,?? € » jaune « CHEAPEST? GUESS ↓ » + la ligne `clash` (« for a Krügerl in the 15th. ») ; à 1,4 s le moins cher tombe en vert ; puis les points, le %, le tampon, « Where's the {min} one? » avec une ligne d'envoi (`ctaSub` « 📩 Send this to your … » + `ctaDe`) ; les 9 dernières images reviennent à l'image 0 (boucle parfaite). Couverture = image 0. Copies dans `copy-week.ts` (chaque copie : `clash`, `clashDe`, `ctaSub`, `ctaDe`), données dans `data-week.ts`, compositions dans `index.tsx`.
  - Règles tirées des stats et des études virales : la décision se fait en ~1,7 s, viser plus de 60 % de gens après 3 s ; temps de visionnage et envois en message privé pèsent le plus (un envoi vaut 3 à 5 likes) ; les revisionnages comptent (d'où la boucle) ; son original (nos effets sonores).
  - **Deux styles d'accroche (`hookStyle` dans la copie), à alterner** pour ne pas lasser :
    - `"guess"` (par défaut) : le plus cher en rose + « ?,?? € » ; légende « X € at the priciest. Guess the cheapest before it drops 👇 » (ne jamais donner le moins cher dans la 1re ligne).
    - `"proof"` : le moins cher en vert (CHEAPEST) d'abord, `clash` du type « The cheapest Döner in Vienna. » / « It still exists in Vienna. », et on fait deviner le plus cher. Légende « Döner in Vienna from 3,90 €. Now guess the priciest before it drops 👇 » / DE « ab 3,90 €. Rate mal, was der teuerste kostet ». Toujours sans nommer aucun lieu. À utiliser quand le prix bas est surprenant (Döner, Burger, Schnitzel, G'spritzter en oct. 2026).
    - Règle : pas deux Reels du même style d'affilée sur un même réseau.
- **Rythme (Hugues, 5/11 : « un peu trop rapide »)** : chaque écran reste au moins 1 s + 0,3 s par mot anglais (l'allemand double la lecture). Durées : prix 11 s, cartes et grille 11 à 11,5 s, quiz 11 s, réclamation de fiche 12,5 s, bilan mensuel ~16 s. Ralentir en allongeant les tenues d'écran, jamais les animations. Stats au 4/11 : temps de visionnage Instagram 2,5 à 5,5 s, 17 à 47 % au-delà de 3 s ; les cartes font le mieux (35 à 42 %), l'accroche « proof » du Döner le moins bien (17 %) : garder « guess » par défaut et « proof » au plus 1 post sur 4.
- **Décisions de l'audit du 10/11** (Hugues : « on fait tout ») :
  - **Un seul appel à l'action par post** : « comment your Bezirk » sur les cartes et classements, le mot-clé ManyChat sur les faits Instagram (COFFEE, BEER…), une question simple sur TikTok. Plus de « save + send + comment + site » dans la même légende.
  - **Test allemand d'abord sur TikTok, du 17 au 21/11** : allemand en grand, anglais en petit (`ReceiptHotChocolateDe`, `QuizSchnitzelDe` avec `lang: "de"`, `ReceiptSchnitzelDe`). À comparer le 24/11 avec la semaine du 10 au 14/11 en anglais (vues, likes, partages). La règle « anglais en grand » reste valable partout ailleurs tant que le test n'est pas tranché.
  - **Nouveaux formats** : ticket de caisse (`ReceiptFact.tsx`, faits surprenants de `claude/howmuch-faits-surprenants.md`) et classement S/A/B/C des Bezirke (`TierList.tsx`). Pas plus d'une carte par semaine et par réseau.
  - **Hors vidéos** : un post par semaine dans un groupe Facebook de Bezirk ou sur r/wien (fait à la main par Hugues, textes fournis), liens de bio avec `utm_source=tiktok|instagram&utm_medium=bio`, et une vraie image (photo de menu floutée) au début des vidéos dès que Hugues en envoie.
- **Zone sûre (TikTok, Reels, Facebook)** : les composants gardent leur mise en page (texte entre y 220 et 1420, x 80 à 900, blocs `left: 80, right: 180`, cartes `MAP_S = 0.89` / `MAP_Y = 760`, grille `TILE = 131, GX = 80, GY = 600`), mais **depuis le 25/11/2026 chaque composition passe par `reframe()` (`src/howmuch/Reframe.tsx`)** : l'image entière est réduite à 88 % et centrée un peu plus bas (y ≈ 270 à 1500, x ≈ 135 à 945), sur un fond plein cadre aux bords fondus. Raison (retour de Hugues) : sur les iPhone récents les apps rognent environ 90 px de chaque côté, la barre du haut cachait l'en-tête et le contenu paraissait décalé en haut à gauche. Toute nouvelle composition s'enregistre avec `component={reframe(X)}`. Avant chaque rendu, vérifier une image fixe. Versions recadrées : fichiers `-v1125` et suivants.
  - `GapMap` (11,5 s, clair, rythme du 5/11) : carte complète dès l'image 0 (vert = 6 lieux et plus, jaune = 1 à 5 avec le nombre, rose = 0) + « Is your Bezirk on the map? » ; puis les Bezirke à 0, puis ceux à moins de 6, « Be the first in your Bezirk », fin « Add one price · Comment your Bezirk ». Couverture = image 0. Recalculer les comptes dans `gapmap-data.ts`.
  - `CheapestKruegerl` / `CheapestCappuccino` (`CheapestMap.tsx`, 11 s) : grille des 23 Bezirke (placée à peu près comme la ville), le prix le plus bas par Bezirk, « ? » rose sans données ; #1 mis en avant (Bezirk nommé, jamais le lieu) ; fin « Save this 📌 · howmuch.live · Your Bezirk is a ? Add one price ». Fait pour être enregistré et envoyé (la carte à trous a eu des enregistrements sur TikTok). Données : requête dernier prix par lieu pour un produit+variante, groupée par code postal ou GPS, dans `data/cheapest/AAAA-MM-JJ.json`, puis `python3 -I scripts/cheapest_data.py <json>`. Couverture image 55. Version café pour TikTok (pas d'alcool).
  - `Monthly` : le bilan du mois (voir plus bas).
  - `ClaimBar` / `ClaimCafe` : la réclamation de fiche pour les commerçants (voir plus bas).
  - `GapKruegerl` (`GapMap` avec `mode: "kruegerl"`, 11,5 s, sombre) : carte des Bezirke selon le nombre de lieux avec un prix de Krügerl (rose = 0, jaune = 1 ou 2, vert = 3 et plus, l'objectif bonus du défi). Accroche « N Bezirke. No Krügerl price. » / « Kein einziger Krügerl-Preis. », puis « Is yours one of them? », les Bezirke à un seul lieu, « Let's fill it by 30 Nov. », fin « Snap the menu · howmuch.live · Comment BEER ». Données : set `KRUEGERL` de `cheapest-data.ts`.
  - `ChallengeKruegerl` (`CheapestMap` avec `challenge: true`) : la grille du défi, « X/23 Bezirke have a Krügerl price », #1, « Who takes Simmering? » (le Bezirk manquant mis en avant : Simmering s'il manque, sinon le premier), fin « Snap the menu. Comment BEER ». Quand les 23 sont remplis, le 3e bloc devient « The map is full. Danke! ».
  - `QuizCappuccino` (`PriceQuiz.tsx`, 11 s) : question + 3 réponses dès l'image 0, compte à rebours 3-2-1 (1 s par chiffre), réponse en vert, puis « Cheapest? X € » et « Where's the X € one? ». Fait pour les commentaires (A, B ou C). Props : `question`, `options`, `answer`, `cheapest`, `n`. Aucun lieu nommé.
  - **Carrousel « comment marche l'app »** (`template/carousel/make_app_carousel.py`, 6 diapos, Instagram 1080x1350 et TikTok photo 1080x1920) : vraies découpes d'une capture de howmuch.live (carte, filtres de catégorie, « Latest additions », bouton « Add a price »), jamais d'interface inventée. Capture : `get_project` du connecteur Lovable renvoie une capture ordinateur 1920x1080 (le site et l'aperçu sont bloqués depuis l'espace cloud). Ne pas utiliser la liste de gauche (points rouges « cher » à côté de noms de lieux) ni la barre « Typical prices » (= une moyenne). Version TikTok sans les filtres alcool. Publié le 25/10 : à épingler en haut du profil.
- Idées de formats suivants pour faire contribuer : « Know a cheaper one? Add it and take #1 », « Still true? » (un prix daté, à confirmer ou corriger), un tuto de 10 s pour ajouter un prix (à épingler), et plus tard le merci aux contributeurs.

## Légende (modèle)

```
<Produit> in <lieu>: <min> or <max>? <phrase courte> <emoji>

<n> places compared. Want the 3 cheapest? 💬 Comment <MOTCLÉ> and we DM you the list.
📩 Send this to <la personne précise à qui l'envoyer>.

🇦🇹 <Le même message, court, en allemand>. Kommentier <MOTCLÉ>, wir schicken dir den Link per DM <emoji>

#wien #<bezirk ou produit> #<produit> #vienna #howmuch
```

5 hashtags au maximum. Premier commentaire : `💬 Comment <MOTCLÉ> → we DM you the list / Kommentier <MOTCLÉ> → Link per DM`.

## Commentaire → message privé (ManyChat, réglé par Hugues)

Chaque Reel Instagram demande de commenter un mot-clé ; ManyChat répond en public (« Sent you a DM 📩 », 3 variantes) et envoie le lien en message privé avec un bouton. Je ne peux pas me connecter à ManyChat : pour un nouveau mot-clé, donner à Hugues le mot-clé, le texte du message et le lien.

| Mot-clé | Lien (bouton du message) |
|---|---|
| COFFEE | `https://www.howmuch.live/coffee/vienna?v=cappuccino&utm_source=instagram&utm_medium=dm` |
| BEER | `https://www.howmuch.live/beer/vienna?v=draft_large&utm_source=instagram&utm_medium=dm` |
| BURGER | `https://www.howmuch.live/burger/vienna?v=craft&utm_source=instagram&utm_medium=dm` |
| SPRITZER | `https://www.howmuch.live/spritzer/vienna?v=weisser&utm_source=instagram&utm_medium=dm` |
| DONER | `https://www.howmuch.live/kebab/vienna?v=sandwich&utm_source=instagram&utm_medium=dm` |
| carte à trous, bilan | n'importe quel commentaire sur ce Reel précis (à régler après la publication) → `https://www.howmuch.live/?utm_source=instagram&utm_medium=dm` |

Page d'un produit : `https://www.howmuch.live/<item>/vienna?v=<variante>` (top 3 des moins chers, par Bezirk, bouton « ajouter un prix »). Ne pas utiliser un mot-clé qui n'existe pas encore dans ManyChat sans prévenir Hugues : sinon les commentaires restent sans réponse.

## Déroulé

1. Lire les posts déjà programmés dans Metricool (`getScheduledPosts`) pour connaître les créneaux libres et le thème (sombre ou clair) en cours.
2. Interroger la base, choisir les produits et les zones selon les règles ci-dessus, et lister les prix à vérifier.
3. Écrire les données et les copies, rendre les vidéos, puis **regarder des images clés** (accroche, points, %, fin) pour vérifier les débordements de texte et les chevauchements.
4. Envoyer sur GitHub (nouveaux noms de fichiers), vérifier que chaque lien répond 200.
5. Programmer dans Metricool (`instagramData.type = "REEL"`, `videoThumbnailUrl` = la couverture), ou mettre à jour les posts existants (`updateScheduledPost` avec le contenu complet).
6. Répondre à Hugues avec un tableau date / post / statut, puis les prix à vérifier et les mots-clés ManyChat à créer, en une ou deux lignes.

Quand Hugues dit qu'il a modifié la base : refaire l'étape 2 pour tous les posts à venir, ne refaire que les vidéos dont les chiffres ont changé, et les remplacer dans Metricool sans changer les dates.

## Défi du mois : Krügerl, novembre 2026

Plan complet dans le document du projet `claude/howmuch-defi-krugerl-novembre.md` : le lire avant de préparer une semaine de novembre.

**Le principe.** Remplir les 23 Bezirke avec au moins un prix de Krügerl (`beer/draft_large`) entre le lundi 2 et le dimanche 29 novembre 2026. Au 23 octobre, 11 Bezirke ont un prix. Il manque les 5, 10, 11, 12, 13, 14, 18, 19, 20, 21, 22 et 23. Le but est de faire **contribuer** les gens.

**Accroche du défi :** « In 12 Wiener Bezirken weiß niemand, was ein Krügerl kostet. » La partie « 12 » est à recalculer chaque semaine.

**Argument pour participer :** « Du sitzt eh im Lokal? Foto von der Karte, die App liest die Preise. 20 Sekunden. »

**Calendrier Instagram, sur les créneaux habituels** (programmé le 23/10)

| Date | Post | Format | État |
|---|---|---|---|
| Lun. 2 nov. 12 h | Bilan d'octobre + ligne « November: Krügerl-Challenge – 12 Bezirke fehlen. Kommentier BEER. » | `Monthly` | brouillon, à refaire le 1er |
| **Mer. 4 nov. 12 h 30** | **Lancement du défi.** Hugues met de la pub sur ce Reel (environ 4 €/jour pendant 7 jours, Vienne, 18-35 ans, objectif visites du site). | `GapKruegerl` | programmé ; recompter le 2 ou 3 nov. et refaire la vidéo si un Bezirk a changé |
| Ven. 6 nov. 12 h 30 | Réclamation de fiche (déplacé du 4 nov.) | `ClaimBar` | programmé |
| Lun. 9, 16 et 23 nov. 12 h | Avancement : « X/23 Bezirke », nouveaux, manquants, « Who takes <Bezirk>? » | `ChallengeKruegerl` | brouillons avec la vidéo du 23/10 : recalculer et refaire chaque lundi matin |
| Lun. 30 nov. 12 h | Résultat final : le Krügerl le moins cher par Bezirk | `CheapestKruegerl` (ou carrousel nommé si Hugues valide l'exception) | brouillon |

- Les autres créneaux (mercredi et vendredi) gardent les Reels habituels.
- Ajouter une dernière ligne à leur légende : « 🍺 Krügerl-Challenge: X/23 Bezirke · Kommentier BEER ».
- Ne pas faire deux Reels Krügerl la même semaine, en plus du post d'avancement.

**Mot-clé ManyChat :** `BEER`, qui existe déjà et envoie vers la page Krügerl. Aucun nouveau mot-clé à créer.

**TikTok, toujours sans alcool**
- `CheapestCappuccino` une fois au début du mois (sam. 31 oct. 19 h, brouillon) et une fois à la fin (sam. 28 nov., brouillon).
- Quiz : **il n'y a aucun prix de Melange dans la base** (vérifié le 23/10). Le quiz se fait donc sur le cappuccino (`QuizCappuccino`, 107 lieux, 3,00 € à 7,50 €), jeu. 5 nov. 12 h 30, en brouillon tant que le 3,00 € de Neubau n'est pas vérifié.
- Le reste du calendrier TikTok ne change pas.

**Règles, inchangées pendant le défi**
- Pas de moyenne ni de médiane.
- Le lieu le plus cher n'est jamais nommé.
- Le lieu le moins cher n'est pas nommé dans les vidéos : la réponse est sur howmuch.live.
- Le Krügerl respecte la règle Limon : Limon n'a pas de prix de Krügerl.
- **Exception possible, seulement si Hugues la valide :** au bilan du 30 novembre, un carrousel qui nomme et identifie le lieu le moins cher de chaque Bezirk. Sans son accord, publier la grille finale sans les noms.

**Données de la semaine** (requête « dernier prix par lieu » sur `beer/draft_large`, groupée par code postal sinon GPS → `data/cheapest/AAAA-MM-JJ.json` → `python3 -I scripts/cheapest_data.py` → rendre `ChallengeKruegerl` et, pour le lancement, `GapKruegerl` avec la `date` du jour)
- Bezirk : code postal, sinon position GPS dans les contours. Environ 30 adresses n'ont pas de code postal (par exemple The Look Bar, 1010).
- Signaler les prix de plus de 6 mois dans les Bezirke à un seul lieu (2e, 3e et 4e : prix de mars et avril).
- Donner chaque lundi à Hugues : le compte X/23, les Bezirke nouveaux, ceux qui manquent, le nombre de prix ajoutés pendant le défi et le nombre de contributeurs autres que l'admin.

## Facebook (page reliée à Metricool, à partir de novembre 2026)

- **Republication des posts Instagram et TikTok, avec environ 2 semaines de décalage**, 3 par semaine : mardi, jeudi et samedi à 18 h (le carrousel de présentation a ouvert le dimanche 1er novembre).
- `providers: [{"network":"facebook"}]`, `facebookData.type = "REEL"` pour une vidéo, `"POST"` pour un carrousel d'images. Couverture avec `videoThumbnailUrl`.
- Toujours la **version la plus récente** de la vidéo (accroche v3) ; refaire avec le template une vidéo publiée avec une ancienne accroche (`fb-*-vMMDD.mp4` dans `AAAA-MM/`).
- Légende : pas de ManyChat ni de « link in bio » sur Facebook. Les liens sont cliquables : mettre directement la page produit avec `utm_source=facebook&utm_medium=social` (« 👉 https://www.howmuch.live/beer/vienna?v=draft_large&utm_source=facebook&utm_medium=social »). Première ligne qui ne donne pas le prix le moins cher, ligne en allemand, 3 hashtags.
- L'alcool est permis sur Facebook (comme Instagram). Pendant le défi de novembre, ajouter une ligne Krügerl-Challenge aux posts bière.
- Programmé le 25/10 pour novembre : carrousel app (1/11), Cappuccino (3/11), Krügerl Neubau (5/11), carte à trous (7/11), Burger (10/11), Krügerl Fünfhaus (12/11), Schnitzel (14/11), G'spritzter (17/11), Latte (19/11), Döner (21/11), Cheapest Krügerl (24/11). Ensuite : continuer avec les posts Instagram/TikTok publiés 2 semaines plus tôt.
- Ajouté le 25/10 (mêmes contenus qu'Instagram/TikTok, sans décalage quand c'est lié au défi) : bilan d'octobre (lun. 2/11 18 h, brouillon), lancement du défi (mer. 4/11 18 h), avancement (lun. 9, 16, 23/11 18 h, brouillons), post commerçants (jeu. 26/11), quiz cappuccino (sam. 28/11, brouillon), résultat (lun. 30/11, brouillon). Chaque brouillon Instagram du défi a son jumeau Facebook : les mettre à jour ensemble.
- Pas repris sur Facebook : « What does a day in Vienna cost? » (8/10, il affiche des prix « typiques », donc des moyennes), le post commerçants version café (doublon), la grille cappuccino (prix de 3,00 € non vérifié).

## TikTok (compte howmuch.live, relié à Metricool)

- **Aucun produit avec alcool sur TikTok** (contrainte de Hugues) : pas de bière, Spritzer, vin, cocktail. Seulement café, nourriture, boissons sans alcool, et la carte à trous.
- **3 vidéos par semaine : mardi, jeudi et samedi**, en décalé avec Instagram. 12 h 30 par défaut ; test à 19 h en cours depuis la semaine du 26/10 (Döner 27/10, carte cappuccino 31/10) : comparer les vues avant de généraliser. Hugues répond aux commentaires dans l'heure.
- Mêmes vidéos que les Reels quand le produit est sans alcool, sinon des vidéos dédiées (fichiers `tt-*`).
- `providers: [{"network":"tiktok"}]`, et **`tiktokData.title` est obligatoire** (la question courte, par exemple « Schnitzel in Vienna: 10,90 € or 39,90 €? »). `isAigc: false`, `privacyOption: "PUBLIC_TO_EVERYONE"`.
- Légende comme une recherche : le mot-clé au début (« schnitzel prices in vienna: … »), puis « where's the X one? → howmuch.live », une ligne en allemand et 5 hashtags au plus. Pas de « link in bio » (lien de profil limité sur TikTok) ni de mot-clé ManyChat (Instagram seulement).
- **Carrousel photo TikTok : images en JPEG ou WebP uniquement** (TikTok refuse le PNG : « The 'image/png' type is not allowed »). Instagram et Facebook acceptent le PNG.
- Pour les grandes fourchettes de prix (plus de 12 €), le template regroupe les prix par tranches de 1 à 2 € pour que les points restent lisibles.

## Bilan mensuel (composition `Monthly`, `MonthlyMap.tsx`)

Publié le 1er lundi du mois (Instagram 12 h) et le mardi suivant (TikTok 12 h 30 : pas d'alcool à l'écran, OK). Mardi/jeudi/samedi restent les jours TikTok habituels. Programmer les deux en **brouillon** pendant le mois, puis refaire chiffres et vidéo le 1er et les sortir du brouillon.
Contenu : Bezirke actifs du mois (+prix, +lieux), top 5 avec barres, hausses et baisses au même lieu, prix confirmés par les commerçants, Bezirke encore à 0, « Next update: <date> ». Légende : les totaux, les 3 Bezirke les plus actifs, les Bezirke à 0, « Comment your Bezirk ».
1. Rafraîchir les comptes cumulés par Bezirk dans `gapmap-data.ts` (requête « lieux avec prix », code postal sinon GPS).
2. Requête du mois (remplacer les dates) :
   ```sql
   with v as (select p.id, p.created_at, coalesce(substring(address from '\m1(0[1-9]|1\d|2[0-3])0\M'), round(lat::numeric,5)||','||round(lng::numeric,5)) loc
     from places p where lat between 48.11 and 48.33 and lng between 16.17 and 16.59 and status='active'
     and exists (select 1 from place_prices x where x.place_id=p.id and x.status='active'))
   select v.loc, count(distinct v.id) filter (where v.created_at >= 'DEBUT' and v.created_at < 'FIN') new_places,
     count(pp.id) filter (where pp.created_at >= 'DEBUT' and pp.created_at < 'FIN') prices
   from v left join place_prices pp on pp.place_id=v.id and pp.status='active' group by 1
   ```
   `place_prices.created_at` = date du prix (les imports sont antidatés), pas la date de saisie.
3. Prix confirmés par les commerçants : `count(*) where submitted_as_owner and created_at` dans le mois. Hausses et baisses : comparer seulement le **même lieu + produit + variante** (`lag(price) over (partition by place_id, product, coalesce(variant,'') order by created_at)`). Jamais de moyenne de la ville : elle bouge selon les lieux ajoutés, pas selon les vrais prix.
4. Écrire `template/data/monthly/AAAA-MM.json` (voir 2026-10.json), lancer `python3 -I scripts/monthly_data.py data/monthly/AAAA-MM.json`, rendre `Monthly` (couverture frame 120). Les blocs « hausses/baisses » et « confirmés par les commerçants » n'apparaissent que s'il y a des données.

## Bilan Autriche (composition `AustriaMonthly`, `AustriaMonthly.tsx`, prêt le 5/11/2026)

Remplace ou complète le `Monthly` de Vienne quand une autre ville bouge (Graz : relevés de Sophia). Premier usage prévu : **lun. 7 décembre 2026** (bilan de novembre). Environ 14 s (rythme du 5/11), sombre, boucle parfaite.
Déroulé : image 0 = carte de l'Autriche, villes allumées + accroche ; la caméra plonge dans Vienne (lieux en points, verts = nouveaux ou prix ajoutés dans le mois) ; puis dans chaque autre ville avec **au moins 10 nouveaux prix** (« NEW · GRAZ » si tous ses lieux sont nouveaux) ; les villes plus petites passent dans un bloc « Also new · Auch neu » sans zoom ; fin « Is yours next? · howmuch.live · Next update ». Accroche automatique : « Not just Vienna anymore. » s'il y a au moins une autre ville zoomée, sinon « What changed on the map? ».
1. Requête du mois (remplacer les dates) :
   ```sql
   with r as (select round(p.lat::numeric,4) lat, round(p.lng::numeric,4) lng,
    (p.created_at >= timestamptz 'AAAA-MM-01 00:00 Europe/Vienna' and p.created_at < timestamptz 'FIN 00:00 Europe/Vienna')::int np,
    count(pp.id) filter (where pp.created_at >= timestamptz 'AAAA-MM-01 00:00 Europe/Vienna' and pp.created_at < timestamptz 'FIN 00:00 Europe/Vienna') pr
   from places p join place_prices pp on pp.place_id=p.id and pp.status='active'
   where p.status='active' and p.lat between 46.3 and 49.1 and p.lng between 9.4 and 17.2 group by p.id)
   select count(*) n, string_agg(lat||','||lng||','||np||','||pr, ';') s from r
   ```
2. Coller `s` dans `points` de `template/data/austria/AAAA-MM.json` (modèle : `2026-11.json`, données partielles du 1er au 5/11), avec `month_*` et `next_*`.
3. `python3 -I scripts/austria_data.py data/austria/AAAA-MM.json` : chaque lieu va à la ville la plus proche dans son rayon (liste `CITIES` du script : ajouter une ville au besoin). Le script affiche le total, les nouveaux prix et les nouveaux lieux par ville : les vérifier.
4. Rendre `AustriaMonthly` (couverture = image 0), vérifier les images 0, ~100 (Vienne), chaque zoom de ville et la fin.
- `--demo` ajoute de **faux** points autour de Graz et Linz pour tester la mise en page : la vidéo porte alors « DEMO · FAKE DATA ». Ne jamais publier, et relancer le script sans `--demo` avant de pousser.
- Sources à l'écran : Natural Earth (contour, domaine public), data.wien.gv.at (CC BY 4.0). Aucun produit à l'écran : la vidéo passe aussi sur TikTok.
- Règles inchangées : aucun lieu nommé, pas de moyenne, une ville ne zoome qu'avec de vraies données (pas de « Linz : +1 »).

## Réclamation de fiche (compositions `ClaimBar` / `ClaimCafe`, `ClaimCard.tsx`)

Carte générique « Your bar / Your café » (jamais un vrai commerce). Lien : `howmuch.live/business` (on cherche son lieu, on le réclame gratuitement : infos, confirmation des prix avec badge, vues). Instagram : version bar ; TikTok : version café (pas d'alcool). À reprendre environ une fois par mois, en changeant le Bezirk et le produit dans les props.
Légende Instagram : « Bar owners in Vienna: your prices are probably already on the map », ce qu'on gagne (✓ infos, ✓ prix confirmés avec badge, ✓ vues), « → howmuch.live/business or DM us CLAIM », « Know a bar owner? Tag them 👇 », puis l'allemand. Ne jamais dire combien de fiches sont déjà réclamées tant que le chiffre est très bas.

## Formats longs à forte rétention (décidés le 10/11/2026)

Six formats retenus avec Hugues. Objectif : 20 à 35 s, un changement visuel toutes les 3 à 5 s, voix + sous-titres mot à mot. Test : formats 1 et 2 pendant deux semaines face aux formats actuels (comparer vues, part de vidéo regardée, commentaires).

| # | Format | Composition | Fichier | État |
|---|---|---|---|---|
| 1 | « Plus ou moins ? » : 5 manches, score en commentaire | `HigherLower1` | `HigherLower.tsx` | prêt (33 s, voix) |
| 2 | Plongée sur la carte : du plus cher au moins cher, compteur qui descend | `DiveCappuccino` | `MapDive.tsx` + `ViennaMap.tsx` | prêt (27 s, voix) |
| 3 | Même dîner, deux tickets (Schnitzel + Krügerl) | `DinnerSchnitzel` | `DinnerReceipts.tsx` | prêt (12 s), Instagram/Facebook seulement |
| 4 | Une rue, tous les prix | (props de `MapDive`) | `MapDive.tsx` | gabarit prêt, attend 8 à 10 prix par rue |
| 5 | L'app en vrai (explique HOW MUCH?!) | à faire | | attend un enregistrement d'écran de 15 s |
| 6 | La carte qui se remplit | `MapFill` | `MapFill.tsx` | prêt (15 s), prévu pour le résultat du défi (30/11) |

**Voix et sous-titres** (`Voice.tsx`, `scripts/voice.py`) : les phrases sont dans `template/data/voice/<jeu>.json` (`say` = ce que la voix lit, chiffres en toutes lettres ; `show` = le sous-titre). `PIPER_VOICES=<dossier des modèles> python3 scripts/voice.py higherlower mapdive` écrit les sons dans `public/howmuch/voice/<jeu>/` et les durées dans `voice-data.ts`. La durée de la vidéo suit la voix (`calculateMetadata`). Voix actuelle : synthèse piper `en-us-ryan-medium` (modèles hors dépôt, `pip install piper-tts`, modèles sur la release GitHub rhasspy/piper). Sans `voice` dans les props, la vidéo tourne en muet sur des durées fixes. Toujours rediriger la sortie du script vers un fichier ou la laisser entière : un `| head` l'arrête avant l'écriture des durées.

**Carte avec caméra** (`ViennaMap.tsx`, `places-data.ts`) : un point par lieu ayant un prix actif, dans l'ordre du premier prix. Mise à jour :
```sql
with pl as (select p.id, p.lat, p.lng, (select min(created_at)::date from place_prices x where x.place_id=p.id and x.status='active') d
  from places p where p.status='active' and p.city ilike 'vienna%' and p.lat between 48.1 and 48.35 and p.lng between 16.15 and 16.6),
ok as (select * from pl where d is not null)
select (select string_agg(round((lng-16.18)*25000)::int||','||round((48.325-lat)*37515)::int, ';' order by d, id) from ok) pts,
 (select json_agg(t order by m) from (select to_char(d,'YYYY-MM') m, count(*) n from ok group by 1) t) months, (select count(*) from ok) n
```
Coller dans `template/data/places/AAAA-MM-JJ.json` (modèle : `2026-11-10.json`, ni noms ni prix), puis `python3 scripts/places_data.py data/places/AAAA-MM-JJ.json`.

**Règles propres à ces formats**
- « Plus ou moins ? » : uniquement des extrêmes vérifiés le jour même (prix le plus bas / le plus haut, dernier prix par lieu), jamais de moyenne ; sans alcool pour passer aussi sur TikTok ; alterner les bonnes réponses ; une seule demande à la fin (le score en commentaire).
- Plongée : points de passage = vrais lieux (lat, lng, prix, Bezirk), du plus cher au moins cher ; le dernier arrêt est une zone « ? » décalée, jamais le point exact ; seul le Bezirk est écrit.
- Deux tickets : même commande dans le même lieu des deux côtés ; Bezirk seulement.
- Vérifier les images : 0 (couverture), une question, une révélation, un arrêt de carte avec un nom de Bezirk long (15.), la fin.

**Programmé le 11/11** (accord de Hugues ; voix de synthèse, donc `isAiGenerated` / `isAigc` à `true`) : « Plus ou moins ? » Instagram sam. 14/11 12 h 30 et TikTok dim. 15/11 19 h (posts en plus, hors créneaux habituels) ; plongée cappuccino TikTok mar. 24/11 19 h et Instagram mer. 25/11 12 h 30 (mot-clé COFFEE). Revérifier 7,50 € et 2,30 € la veille. Créneaux encore libres : TikTok jeu. 26/11, Instagram ven. 27/11 (épisodes 2 à faire). Facebook, en brouillon avec 2 semaines de décalage (chiffres et vidéo à remettre à jour avant) : « Plus ou moins ? » mar. 1/12 18 h, plongée cappuccino jeu. 10/12 18 h.

**Cap donné par Hugues le 11/11** : peu de contenus mais de qualité, et chacun doit soit renvoyer vers howmuch.live, soit rendre curieux, soit lancer un défi qui se joue sur le site. Avant de construire une vidéo, écrire en une phrase ce qui manque au spectateur à la fin et qu'il ne trouve que sur le site.

**Idées proposées le 11/11 pour attiser la curiosité et amener du monde sur le site** (chiffres vérifiés ce jour-là, à revérifier avant usage) :
- « À 100 pas » : deux lieux à moins de 150 m, même produit, gros écart (Schnitzel 20,40 / 39,90 € à 142 m dans le 1er ; cappuccino 4,30 / 7,50 € à 87 m ; burger 10,70 / 15,80 € à 40 m ; latte 4,20 / 6,20 € à 29 m). Moteur `MapDive`.
- « Encore sous 5 € ? » : un compte, pas une moyenne (28 lieux sur 118 pour un Krügerl, 12 sur 28 pour un Döner, 97 sur 120 pour un cappuccino).
- Produit identique partout : canette d'energy drink 250 ml, 3,20 à 7,00 € (41 lieux) ; frites 3,50 à 10 € (46 lieux).
- « Ton Bezirk en 10 secondes » : une vidéo par Bezirk (prix les plus bas par produit).
- « Arnaque ou correct ? » : un prix, le public vote, puis son rang parmi les lieux comparés.
- La journée la moins chère / la plus chère (somme de vrais prix extrêmes, ticket de caisse).
- Jeu « Plus ou moins » jouable sur le site (prompt Lovable à écrire) : la vidéo devient la bande-annonce.
- Réponses en vidéo aux commentaires (quand il y en aura assez). Historique des prix : pas faisable (une dizaine de prix suivis dans le temps seulement).

**« Encore sous X € ? » (`UnderX.tsx`, composition `UnderDoener`, 16 s, fait le 11/11)** : un point par lieu sur un axe de prix (prix exact, pas de moyenne), un balayage du plus cher au moins cher colore les points (rose = au-dessus, jaune = pile le seuil, vert = strictement en dessous), puis « Only N of M », les Bezirke concernés, l'âge des prix (« Last checked in spring. Still true? ») et la fin « Which N? They're on the map ». Le compte et les Bezirke se calculent sur le **dernier prix par lieu** ; « sous 5 € » veut dire strictement moins de 5,00 € (Döner au 11/11 : 7 sur 28, plus 5 lieux à 5,00 € pile ; les 7 sont dans les 15e, 16e et 20e et datent de mars-avril 2026). Toujours regarder la date des prix sous le seuil et la dire dans la vidéo quand ils ont plus de 3 mois : ça devient l'appel à vérifier sur la carte. Requête : `select price, Bezirk, created_at::date` du dernier prix actif par lieu pour le produit, triée par prix ; coller les prix dans `prices`.

**Voix sur tous les formats (demande de Hugues, 11/11 : « avec la voix ça rend bien, plus intéressant »)** : toute nouvelle vidéo sort avec une voix, et les vidéos déjà programmées sont refaites avec voix au fur et à mesure, dans l'ordre des dates.
- Formats courts existants (prix, classement, grille, ticket, « encore sous ») : `withVoice(Composant, "<jeu>")` dans `index.tsx`, sans toucher au gabarit. Les phrases de `data/voice/<jeu>.json` portent leur image de départ (`at`) calée sur les temps du gabarit et la durée de la vidéo (`frames`) ; `scripts/voice.py` signale tout chevauchement (`!! OVERLAP`, `!! TOO LONG`), à corriger en décalant `at` ou en raccourcissant la phrase. Les effets sonores baissent de moitié sous la voix (`sfx-gain.ts`). Pas de sous-titres en plus : le texte à l'écran en tient lieu.
- Formats longs (`HigherLower`, `MapDive`) : la durée suit la voix et les sous-titres mot à mot sont affichés.
- Écriture des phrases : 3 à 4 phrases courtes par vidéo de 11 s, chiffres en toutes lettres, pas de mots allemands lus par la voix anglaise (« district » pour Bezirk, « half litre of beer » pour Krügerl, « doner kebab »). Une phrase ne nomme jamais un lieu.
- Dans Metricool : `isAiGenerated: true` (Instagram) et `isAigc: true` (TikTok) sur les posts avec voix de synthèse.
- Exceptions : les trois TikTok du test en allemand (17 au 21/11) restent sans voix pour ne pas fausser la comparaison ; les brouillons reçoivent la voix quand on met leurs chiffres à jour.
- Faits le 11/11 (fichiers `-voix-v1111`) : classement espresso (TikTok 12/11), classement Krügerl (Instagram 13/11), grille Schnitzel (TikTok 14/11, Instagram 20/11), « encore sous 5 € » Döner et « encore sous 2,50 € » espresso (pas encore programmés). Faits aussi le 11/11 et remplacés dans Metricool : Reels de prix Facebook Fünfhaus (12/11), Schnitzel (14/11, 53 lieux) et latte (19/11, 75 lieux, dès 2,30 €, « Triple the price »), fait chocolat chaud (Instagram 18/11), post commerçants (Facebook 26/11), quiz cappuccino (Facebook 28/11, 2,30 € / 120 lieux). Temps des gabarits pour caler les phrases : prix (331 images) accroche 0, révélation 42, points 90, pourcentage 178, fin 256 ; ticket 14 / 48 / 105 / 150 / 195 / 255 ; grille 8 / 75 / 150 / 240 ; classement 30 / 72 / 114 / 160 / 210 / 255 ; réclamation 0 / 75 / 195 / 285 ; quiz 0 / 60 / 150 / 210 / 260. Reste : la grille Krügerl (Facebook 24/11) et les brouillons du défi, à refaire avec voix quand leurs chiffres seront mis à jour. Les jeux de données `SCHNITZEL` et `LATTE` de `data-week.ts` n'ont plus de noms de lieux (`schnitzel-0`…) : faire pareil pour tout jeu remis à jour, le dépôt est public.

**Compteurs évolutifs « encore sous X € » (accord de Hugues, 11/11)** : seuils fixes dans `template/data/under/history.json` (Döner 5 €, espresso 2,50 €, cappuccino 4 €, Schnitzel 15 €, Krügerl 5 € pour Instagram/Facebook). Un relevé daté (comptes seulement) à chaque vidéo publiée et à chaque bilan mensuel ; la vidéo suivante affiche le relevé précédent avec la prop `before` de `UnderX` (« ↺ 11 Nov: 7/28 »). La veille de 8 h 42 recalcule les compteurs chaque matin et signale ceux qui bougent, en séparant « nouveaux lieux » et « prix qui ont changé » ; elle ne modifie rien. Un compteur qui bouge = un post « flash » à proposer à Hugues ; sinon un point par mois. Programmés : Döner TikTok jeu. 26/11 19 h, espresso Instagram ven. 27/11 12 h 30. Requête d'un compteur :
```sql
with latest as (select distinct on (pp.place_id) pp.price pr, pp.created_at::date d, coalesce(substring(p.address from '\m1(0[1-9]|1\d|2[0-3])0\M'),'?') bz
  from place_prices pp join places p on p.id=pp.place_id
  where pp.status='active' and p.status='active' and p.city ilike 'vienna%' and pp.product='kebab' and coalesce(pp.variant,'')='sandwich'
  order by pp.place_id, pp.created_at desc)
select count(*) n, count(*) filter (where pr<5) under, count(*) filter (where pr=5) exact, count(*) filter (where pr<5 and d>=current_date-90) fresh90,
  string_agg(distinct bz, ',') filter (where pr<5) bezirke, string_agg(pr::float::text, ',' order by pr) prices from latest
```

**Présentation de l'app (`AppExplainer.tsx`, composition `AppExplainer`, ~25 s, voix + sous-titres, fait le 11/11)** : six étapes (« What things really cost in Vienna », « Every dot = a real price », « Green = cheap. Red = expensive », « Pick what you want », « Price missing? Add it », « Free. In your browser ») puis howmuch.live. Uniquement de vraies découpes de l'app dans `template/public/howmuch/app/` (puces de catégories, légende, bouton « Add a price », tirées de la capture ordinateur 1920x1080 du 10/11) et la carte café aux noms floutés ; jamais la liste des lieux ni la barre « Typical prices ». Version sûre pour TikTok (pas de puces alcool ni cigarettes). Les découpes sont agrandies 3 à 4 fois, donc un peu floues : une version 2 avec un enregistrement d'écran du téléphone de Hugues (20 s : ouvrir la carte, filtrer Coffee, toucher un lieu, ouvrir « Add a price » sans valider) sera plus nette et plus vraie. Fichier `presentation-app-voix-v1111.mp4`, pas programmé.

**« Pourquoi cette carte existe » (`WhyMap.tsx`, composition `WhyMap`, 17 s, voix + sous-titres, fait le 11/11)** : deux vrais prix du même produit dans le même Bezirk (cappuccino 2,30 € et 7,50 € dans le 1er), le nom du lieu remplacé par une barre floutée et un « ? », puis « So we put every price on a map » avec les points qui apparaissent et le compteur de lieux (`places-data.ts`), fin « Is your café on it? ». Revérifier les deux prix avant de publier. Fichier `pourquoi-cette-carte-voix-v1111.mp4`, pas programmé.
**« Ajoute un prix en 3 gestes » (à faire)** : tuto de 12 s à épingler. Bloqué tant qu'il n'y a pas de vraies images du parcours d'ajout : soit un enregistrement d'écran du téléphone de Hugues (ouvrir howmuch.live, toucher « Add a price », choisir un lieu, taper un prix, s'arrêter avant de valider), soit Chrome ouvert sur son ordinateur. Les captures du 10/11 sont trop petites et montrent le compte admin.

**Film motion design « concept » (`MotionIntro.tsx`, composition `MotionIntro`, 21 s, voix, test du 17/11)** : sans capture d'écran, tout en formes et typographie animée calée sur la voix. Six scènes reliées par un fondu en cercle : la question (tasse dessinée, étiquette qui se balance avec des chiffres qui défilent), la balance 2,30 € / 7,50 €, le ticket « SURPRISE! », les vrais points de la carte qui tombent, les compteurs (260+ lieux, 1.600+ prix), les trois gestes (trouver, comparer, ajouter), puis le logo. Accents de couleur dans le texte : `*mot*` = vert, `~mot~` = rose. Fichier `motion-concept-v1117.mp4`, pas programmé. Revérifier les deux prix et les deux compteurs avant publication.

**Film motion design « gérants » (`MotionBusiness.tsx`, composition `MotionBusiness`, 29 s, voix, fait le 17/11)** : pour les patrons de cafés et bars. Six scènes : « Your café or bar is already on the map » (devanture dessinée, épingle), « Your guests added the prices. Still right? » (étiquettes « ?,?? € »), « Claim your page. Free. Forever. » (carte qu'on revendique et liste qui se coche), « Soon: Pro » (trois cartes : vos prix face au quartier, ce qui bouge autour, votre happy hour sur la carte), « The ranking? Never for sale » (cadenas), « Pro beta: invite only » (pass bêta, « Request access »), fin howmuch.live/business. Sous-titre allemand sous chaque titre. Les fonctions citées sont celles de la page /business (« Free, forever » et « Pro — invite-only beta »). Ne jamais annoncer de prix du Pro tant que les tarifs ne sont pas publics (Gewerbe), ni de chiffre de vues. Tout est illustratif (« ?,?? € », « Your café »). Fichier `motion-gerants-v1117.mp4`, pas programmé. Cible : Facebook et Instagram en priorité, et lien à envoyer en message privé aux gérants avec le message du doc du défi.

**Lancement du défi Melange de décembre (`MelangeChallenge.tsx`, composition `MelangeChallenge`, 23 s, sans voix, allemand en grand et anglais en petit, fait le 30/11)** : le défi est déjà réglé dans l'app (`app_settings.challenges`, slug `melange-2026-12`, `coffee/cappuccino` affiché « Cappuccino / Melange », objectif 60 % de prix à jour = ajoutés ou confirmés dans les 90 derniers jours, du 1er au 31/12). Scènes : la question (tasse, étiquette « ?,?? € »), 121 points dont 40 allumés (« Nur 40 Preise sind aktuell »), la barre « Heute 33 % · Ziel 60 % », le geste (photo de la carte, l'app lit les prix, sans prix inventés), « Ohne Konto. Gratis. Bis 31. Dezember », fin howmuch.live/challenge. Les chiffres sont des props (`total`, `fresh`, `target`, `date`) : refaire la vidéo chaque semaine avec le nouveau pourcentage. Requête : dernier prix `coffee/cappuccino` par lieu à Vienne, part avec `greatest(created_at, confirmed_at) >= now() - 90 jours`. Pourquoi ce format (point du 30/11) : les posts sont vus (~750 vues TikTok, ~150 Instagram) mais n'amènent presque personne à agir (33 visites venues des réseaux en 30 jours, 7 prix extérieurs) : un seul geste minuscule sans compte, un chiffre qui avance chaque semaine, et des demandes directes (groupes Facebook de Bezirk, r/wien, entourage) en plus des posts.

## Série « Preis-Labor » (lancée le 5/12/2026, Hugues : « j'adore l'idée »)

Un prix connu, ramené à une unité ou une comparaison inattendue, mesuré comme une expérience. Composants : `ProLiter.tsx` (Versuch 01) et `PreisLabor.tsx` (`Labor90`, `LaborSeidl`), sans voix, allemand en grand et anglais en petit, étiquette « PREIS-LABOR · VERSUCH NN » en haut à gauche.
- **Déroulé fixe** : FRAGE → MESSUNG → ERGEBNIS → FAZIT (points d'étape roses au-dessus du titre), un instrument par épisode (verre doseur, loupe, balance, chronomètre, mètre ruban), et la ligne « Methode: … » toujours visible en bas.
- **Règles** : ne mesurer que des quantités connues (canette 250 ml, verre de vin 150 ml selon l'app) ou annoncées à l'écran (espresso ~30 ml, Seidl 0,3 l / Krügerl 0,5 l car l'app range les pressions par tranches) ; pas de moyenne ni de médiane (extrêmes, comptes, rapports d'extrêmes, comparaisons au même lieu) ; comparer un lieu avec lui-même quand c'est possible (prix saisis le même jour) ; aucun lieu nommé.
- **Rythme** : au plus un épisode par semaine et par réseau, jamais trois posts Labor de suite. Le thème suit la règle des 4 sombres / 4 clairs (Versuch 01 clair, 02 et 03 sombres).
- Épisodes faits le 5/12 (brouillons) :
  - 01 « Was kostet ein Liter? » : eau du robinet 0,3 cent/l (Stadt Wien, sans la taxe d'assainissement), energy drink jusqu'à 28 €/l (ab 12,80), espresso jusqu'à ~157 €/l (ab 60). TikTok 17/12, Instagram 18/12. Fichier `pro-liter-v1205b.mp4`.
  - 02 « Wie enden Wiener Preise? » : centimes de chaque dernier prix par lieu et produit (1 656) ; ,90 = 412 (un sur quatre), ,50 = 376, ,99 = 3 et ,95 = 3. Instagram 21/12, TikTok 22/12. Recompter avant publication (props `counts`, `total`).
  - 03 « Seidl oder Krügerl » : 106 lieux avec les deux prix saisis le même jour ; Seidl plus cher au litre dans les 106 (+3 % à +54 %, plus de 20 % dans 101). Exemple 3,90 € / 4,90 € (7 lieux). Instagram 28/12, Facebook 29/12 ; jamais sur TikTok (bière).
- Idées suivantes : « Der bestbezahlte Spaziergang » (€ gagnés par heure de marche jusqu'au lieu moins cher le plus proche, distances GPS ; exemple espresso 4,30 € → 1,90 € à 185 m, à revérifier), « Vergleichs-Index » (rapport plus cher / moins cher par produit, 12 lieux minimum sur 6 mois : latte 3,4×, Schnitzel 3,1×, Krügerl 1,7×, Seidl 1,5×), « Pro Liter » version bar (Krügerl 8,60–14,80 €/l, vin au verre 14–44 €/l), et plus tard l'indice des prix de Statistik Austria.
