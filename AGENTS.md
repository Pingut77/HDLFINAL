# Hygiène de l'Ourcq & Fils — notes pour les agents

Site vitrine d'une seule page (en français) pour une entreprise de lutte contre les nuisibles. Démarré depuis un template marketing TanStack Start ; tout le contenu de démonstration (produits, routes produits, tests) a été supprimé.

## Architecture

- `src/data/site.ts` — **source unique du contenu** : coordonnées (`site`), chiffres, services, fiches nuisibles (`pests`), raisons/expertises, étapes, villes, avis, galerie, types de problème du formulaire, config du formulaire (`devisForm`). Modifiez le contenu ici, pas dans les composants.
- `src/components/MarketingPage.tsx` — toute la page d'accueil (sections ancrées : `#services`, `#nuisibles`, `#apropos`, `#zones`, `#avis`, `#galerie`, `#contact`).
- `src/components/DevisForm.tsx` — formulaire de devis, envoi AJAX URL-encodé vers `/__forms.html` (obligatoire en SSR).
- `public/__forms.html` — enregistrement statique du formulaire Netlify `devis`. **Garder synchronisé** avec chaque champ envoyé (form-name, subject, name, phone, email, city, service, message, bot-field).
- `src/components/Icons.tsx` — icônes SVG inline (pas de librairie d'icônes).
- `src/routes/__root.tsx` — métadonnées, `lang="fr"`, polices Google (Montserrat titres, Public Sans texte).
- `src/styles.css` — thème Tailwind 4 (`@theme`) : `brand` #FFC105 (jaune du logo), `ink` (noir), `paper`; classes utilitaires `.btn-primary`, `.btn-outline`, `.eyebrow`, `.hazard`, `.form-input`.

## Conventions et décisions

- Images servies via le Netlify Image CDN (`/.netlify/images?url=/img/...&w=...&fm=webp`), helper `img()` dans MarketingPage.
- `public/img/logo.png` est le logo client détouré (fond blanc rendu transparent) : sur fond sombre, toujours le poser sur un disque blanc, sinon le texte noir disparaît.
- `hero.png` et `inspection.png` ont été générées par IA.
- Les textes, coordonnées (01 60 25 61 82 / 07 68 81 90 54, hygienedelourcq.fils@gmail.com, 12 bis rue de Lizy Mary-sur-Marne, SIRET 108 856 626 00016 — mis à jour depuis la carte de visite client), avis et photos de `public/img/galerie/` viennent du site de référence de l'entreprise hygienedelourq.netlify.app. Le logo dit « & Fils », le site de référence dit « Hygiène de l'Ourcq ».
- Ne pas lancer de build ; TypeScript reste en v6 (contrainte de l'adaptateur Netlify).
