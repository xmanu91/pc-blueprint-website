# Modifier le portfolio

Les cartes du carrousel et leurs pages de détail sont définies dans [`portfolio.json`](./portfolio.json). Ajoute, supprime ou modifie une entrée dans ce tableau pour mettre à jour le site.

Chaque entrée contient :

- `slug` : identifiant unique utilisé dans l'adresse `/portfolio/<slug>` ; garde-le en minuscules, sans espace ni accent.
- `number` : numéro affiché sur la carte ; il doit être unique.
- `image` : chemin de l'image dans le dossier `public`, par exemple `/PC1.png`.
- `imageAlt`, `title`, `formula`, `projectTitle`, `description` : contenu du haut de la page.
- `solutionTitle` et `steps` : titre et étapes de la réalisation. Chaque étape a un `title` et une `description`.
- `configurationTitle` et `components` : titre et composants. Chaque composant a un `name` et une `value`.

Exemple pour ajouter un composant :

```json
{ "name": "Processeur", "value": "AMD Ryzen 7 7800X3D" }
```

Pour une image, copie le fichier dans `public`, puis indique son chemin avec un `/` initial. Respecte la syntaxe JSON : guillemets doubles, virgules entre les champs et aucun commentaire.
