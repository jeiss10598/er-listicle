const express = require('express');
const characters = require('./data/characters.js');

const app = express();
const PORT = 3000;

// Serve static files from the public/ folder
app.use(express.static('public'));

// Home route — lists all characters
app.get('/', (req, res) => {
  const characterCards = characters.map(c => `
    <article>
      <header><h3><a href="/characters/${c.id}">${c.name}</a></h3></header>
      <img src="${c.image}" alt="${c.name}" style="max-width: 200px;">
      <p><strong>Role:</strong> ${c.role}</p>
      <p><strong>Weapons:</strong> ${c.weapons.join(', ')}</p>
      <p>${c.origin}</p>
    </article>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Eternal Return Characters</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">
      </head>
      <body>
        <main class="container">
          <hgroup>
            <h1>Eternal Return Characters</h1>
            <p>A guide to test subjects on Lumia Island.</p>
          </hgroup>
          ${characterCards}
        </main>
      </body>
    </html>
  `);
});

// Detail route — one page per character
app.get('/characters/:id', (req, res) => {
  const character = characters.find(c => c.id === req.params.id);

  if (!character) {
    return res.status(404).send(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>Not Found</title>
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">
        </head>
        <body>
          <main class="container">
            <h1>Character not found</h1>
            <p>That test subject isn't on Lumia Island.</p>
            <a href="/" role="button">← Back to all characters</a>
          </main>
        </body>
      </html>
    `);
  }

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>${character.name} — Eternal Return</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">
      </head>
      <body>
        <main class="container">
          <a href="/">← Back to all characters</a>
          <h1>${character.name}</h1>
          <img src="${character.image}" alt="${character.name}" style="max-width: 300px;">
          <p><strong>Role:</strong> ${character.role}</p>
          <p><strong>Weapons:</strong> ${character.weapons.join(', ')}</p>
          <p><strong>Origin:</strong> ${character.origin}</p>
        </main>
      </body>
    </html>
  `);
});

// 404 catch-all — handles any URL that didn't match the routes above
// MUST be the last route before app.listen
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>404 — Page Not Found</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">
      </head>
      <body>
        <main class="container">
          <h1>404 — Page Not Found</h1>
          <p>That page doesn't exist on Lumia Island.</p>
          <a href="/" role="button">← Back to home</a>
        </main>
      </body>
    </html>
  `);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});