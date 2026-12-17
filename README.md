# Hygiène de l'Ourcq & Fils — site vitrine

Site vitrine de l'entreprise familiale de dératisation, désinsectisation et désinfection **Hygiène de l'Ourcq & Fils** (Seine-Saint-Denis, Seine-et-Marne, Est parisien). Le thème jaune et noir et la typographie reprennent le logo de l'entreprise.

## Contenu

- Bandeau urgences et en-tête avec le logo, menu mobile
- Hero avec photo, arguments clés et appels à l'action (devis / téléphone)
- Chiffres clés, services (rats, cafards, punaises de lit, guêpes et frelons, désinfection, pigeons)
- Méthode en 4 étapes, types de clients, zone d'intervention (villes)
- Avis clients, FAQ en accordéon
- Formulaire de **devis gratuit** (Netlify Forms) et bouton d'appel flottant

## Technologies

TanStack Start (React 19), Tailwind CSS 4, Netlify Forms, Netlify Image CDN.

## Lancer en local

```bash
npm install
npm run dev
```

Pour tester l'envoi du formulaire, utilisez `netlify dev` (les aperçus Vite ne traitent pas les soumissions).

## Personnaliser

Tous les textes (téléphone, e-mail, horaires, services, villes, avis, FAQ) sont dans `src/data/site.ts`. Les images sont dans `public/img/`.
