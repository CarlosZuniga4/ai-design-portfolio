# AI for Interdisciplinary Design Portfolio

A seven-page static portfolio created for Carlos Zuniga's AI for Design course.

## Pages

- `index.html` - homepage and interactive face canvas
- `album.html` - “Badfish” by Sublime album-cover project
- `classroom.html` - 2030 discussion-focused classroom project
- `consigiere.html` - Consigiere research and game proposal
- `consigliere-rough-draft.html` - Consigliere Finder playable rough draft
- `consigliere-final-draft.html` - Consigliere Finder playable final draft and revision notes
- `edited-album-cover.html` - final edited album-cover project and revision process
- `games/consigliere-finder/` - deployable game files linked from the final-draft page

## Publish with GitHub Pages

1. Create a new empty repository on GitHub.
2. Push this folder to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions** as the source.
5. The included workflow will deploy the site after each push to `main`.

All site links are relative, so the portfolio works both at a user-site URL and inside a project
subdirectory such as `https://username.github.io/repository-name/`.

The deployment workflow publishes the seven portfolio pages, the playable Consigliere Finder game,
and their web assets. The original project
images and design brief remain unchanged in the repository and are not included in the deployed site.

## Local preview

Open `index.html` directly, or run any static HTTP server from the project root.
