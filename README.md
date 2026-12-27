# Mohamed Tayeb Zerarga · INSA Lyon

[Portfolio](https://mtzerarga300.github.io/) · [LinkedIn](https://www.linkedin.com/in/mohamed-tayeb-zerarga/) · [GitHub](https://github.com/MTzerarga300)

## Français

Élève ingénieur en télécommunications à l’INSA Lyon, je recherche un stage d’au moins trois mois dès avril 2027 ou une alternance. Basé à Lyon, je suis mobile dans toute la France.

Ce portfolio présente mon parcours à l’ENSTTIC et à l’INSA Lyon, mes stages chez Algérie Télécom et mes projets en réseaux, cloud et radio. Il comprend trois CV en français et trois en anglais. Le choix de langue et le thème sont mémorisés dans le navigateur quand le stockage local est disponible.

### Tester et modifier

1. Extraire le dossier complet et l’ouvrir dans VS Code.
2. Ouvrir `index.html` dans le navigateur ou utiliser **Open with Live Server**. Aucun paquet à installer pour le site.
3. Choisir une spécialité et une langue. Vérifier les boutons de consultation et de téléchargement. Les QR codes visent le site public et ne reflètent une modification locale qu’après publication.
4. Modifier les textes français et leurs attributs `data-en` dans `index.html`. Le menu, les messages d’envoi et les préférences sont dans `js/main.js`. Les couleurs, polices et adaptations mobiles se trouvent dans `css/style.css`.

| Spécialité | Français | English |
| --- | --- | --- |
| Réseaux et cybersécurité | [CV](cv.pdf) | [CV](cv-en.pdf) |
| Cloud et DevOps | [CV](cv-cloud-devops.pdf) | [CV](cv-cloud-devops-en.pdf) |
| Télécommunications et radio | [CV](cv-telecom-radio.pdf) | [CV](cv-telecom-radio-en.pdf) |

Conserver les noms lors du remplacement des PDF. Les QR codes correspondants sont dans `assets/` avec le même nom et l’extension PNG. Les régénérer si le domaine ou les chemins changent.

### Publication

Préparer les changements sur une branche de travail. Placer le **contenu** du dossier Portfolio à la racine du dépôt, y compris le dossier caché `.github`. Remplacer l’ancien workflow Vite par `.github/workflows/deploy.yml`. Le site ne dépend plus des sources React ni de npm. Vérifier les documents personnels avant publication, car les fichiers du dépôt public seront accessibles à tous.

Dans les paramètres Pages, sélectionner GitHub Actions. Le workflow copie les ressources publiques dans un dossier temporaire et déploie les changements envoyés sur main ou master. Vérifier ensuite le rendu, les six QR codes et la réception d’un message de test. Le formulaire utilise Formspree. L’adresse de réception se configure dans le compte Formspree, indépendamment de l’adresse affichée sur la page.

## English

I study telecommunications engineering at INSA Lyon and am looking for an internship of at least three months from April 2027 or a work-study position. Based in Lyon, I am available across France.

This bilingual portfolio covers my education, internships at Algérie Télécom and projects in networking, cloud and radio. Open `index.html` directly or use Live Server. The site uses plain HTML, CSS and JavaScript. No build step is required.

Choose a language and a specialisation to preview or download the matching PDF. The QR codes point to the public site. Keep the filenames listed above when updating documents. Edit the English text in `data-en` attributes and the navigation and feedback strings in `js/main.js`.

For deployment, copy the folder contents to the repository root, including the replacement GitHub Actions workflow. Select GitHub Actions in Pages settings. Review all public documents before pushing to main or master. Check the Formspree inbox separately after publication.

## Assets / Ressources

- INSA Lyon logo and portrait from the supplied CV. [ENSTTIC](https://www.ensttic.dz/) and [EF SET](https://www.efset.org/) logos from the respective institutions.
- Huawei and freeCodeCamp documents are displayed in their original language. The Oracle entry is text only.
- Inter, Space Grotesk and JetBrains Mono are served locally. See `licenses/` for font licences.
