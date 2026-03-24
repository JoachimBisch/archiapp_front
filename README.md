# ArchiApp — Partie 1 (Frontend Message Board)

Frontend web du tableau de messages. Cette partie consomme le micro-service Node.js de `archiapp_partie_2` via des appels AJAX (`fetch`).

## Fonctionnalités

- Affichage des messages depuis l'API (`/msg/getAll`)
- Envoi d'un message (pseudo + texte) vers l'API (`POST /msg/post`)
- Actualisation manuelle de la liste
- Configuration de l'URL de l'API depuis l'interface
- Persistance de l'URL API dans `localStorage`
- Mode clair / sombre

## Fichiers

- `index.html` : structure de la page
- `style.css` : styles visuels
- `script.js` : logique JavaScript (fetch, événements, rendu)

## Lancer le frontend en local

Ce frontend est statique. Vous pouvez :

1. Ouvrir directement `index.html` dans un navigateur
2. Ou utiliser un petit serveur statique (recommandé)

Ensuite, dans l'interface :

1. Renseigner l'URL du micro-service (ex: `http://localhost:8080`)
2. Cliquer sur **Enregistrer**
3. Publier et consulter les messages

## Contrat attendu côté backend

Le frontend utilise les endpoints suivants :

- `GET /msg/getAll` → tableau de messages
- `POST /msg/post` avec body JSON `{ "msg": "...", "pseudo": "..." }`

Format de message attendu :

```json
{
  "msg": "Contenu du message",
  "pseudo": "Nom utilisateur",
  "date": "2026-03-20T10:15:00.000Z"
}
```

## Notes

- En cas d'erreur API, un message d'état est affiché dans le formulaire.
- L'URL API est nettoyée automatiquement (suppression du slash final).
