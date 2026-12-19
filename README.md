# Hôtel Amazone Bénin — site vitrine

Site statique (HTML5, CSS3, JavaScript), sans étape de compilation. Réalisé par KreaNova Digital Studio.

## Pages
`index.html` (accueil) · `chambres.html` · `services.html` · `galerie.html` · `reservation.html` · `contact.html` · `mentions.html` · `confidentialite.html` · `404.html`

## Ce que vous devez renseigner avant la mise en service officielle
1. **Coordonnées** : ouvrez `assets/js/config.js` et remplacez le téléphone, l'e-mail, l'adresse, le numéro WhatsApp (chiffres seulement, avec l'indicatif) et les liens des réseaux sociaux.
   Dans `index.html`, `contact.html`, `reservation.html` et le pied de page, les valeurs affichées sont remplacées automatiquement par celles de `config.js`.
2. **Envoi direct des formulaires** (facultatif) : créez un formulaire gratuit sur formspree.io, puis collez son adresse (`https://formspree.io/f/...`) dans `serviceFormulaire`. Sans cela, le visiteur envoie sa demande par WhatsApp ou par e-mail depuis son appareil.
3. **Photos** : les images actuelles sont des illustrations. Remplacez-les par les photographies autorisées de l'hôtel, en gardant **les mêmes noms de fichiers** dans `assets/images/` (format WebP, 1200 x 800 px, moins de 300 Ko chacune ; `hero.webp` en 1600 x 900).
4. **Chambres et tarifs** : les catégories, capacités et équipements sont à valider par l'établissement. Pour afficher un tarif, remplacez « Tarif communiqué sur demande » dans `chambres.html` et `index.html`.
5. **Témoignages** : les trois avis de l'accueil sont des exemples marqués « Exemple à remplacer ». Remplacez-les par de vrais avis, avec l'accord de leurs auteurs.
6. **Mentions légales** : complétez la raison sociale, le responsable de la publication et l'adresse dans `mentions.html`.
7. **Plan Google Maps** : `recherchePlan` dans `config.js` (adresse ou nom du lieu tel qu'il apparaît dans Google Maps).

## Mise en ligne sur Cloudflare
1. Créez un dépôt GitHub public nommé `hotel-amazone` et déposez-y le contenu de ce dossier.
2. Sur dash.cloudflare.com : Workers & Pages, Create, importez le dépôt, nom du projet `hotel-amazone`. Laissez les commandes de build vides.
3. Après le déploiement, le site est sur `https://hotel-amazone.makossotaviche.workers.dev` (si le nom du projet ou du compte diffère, lancez `python outils/definir_adresse.py https://votre-adresse` pour mettre à jour le sitemap et les balises).
4. Référencement : dans Google Search Console, ajoutez le site et envoyez `/sitemap.xml`.

Les fichiers `wrangler.jsonc` et `.assetsignore` configurent le déploiement : ne les supprimez pas.

## Organisation
```
assets/css/   style.css · responsive.css · animations.css
assets/js/    config.js (réglages) · main.js · reservation.js · gallery.js
assets/images/ photos et illustrations (WebP), favicon, image de partage
assets/fonts/ Playfair Display, Poppins, Inter (auto-hébergées, licences incluses)
```

## Respect du cahier des charges (v1.0)
Pages et modules demandés : accueil, chambres, services, galerie avec visionneuse, réservation avec validation (dates, e-mail, téléphone, personnes), contact avec carte Google Maps et WhatsApp, pied de page complet, SEO (titres, descriptions, sitemap.xml, robots.txt, données structurées), responsive, formulaires protégés par un champ piège contre les envois automatiques.
Écart assumé : les icônes sont des SVG intégrés (au lieu de Font Awesome) et les polices sont auto-hébergées (au lieu de Google Fonts), pour un chargement plus rapide et sans dépendance externe.
Une demande envoyée n'est jamais une réservation confirmée : le site le rappelle à chaque étape.
