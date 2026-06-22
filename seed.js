const pool = require('./db');

const characters = [
  { id: 'aya', name: 'Aya', role: 'Marksman', weapons: ['Pistol', 'Assault Rifle', 'Sniper Rifle'], origin: 'A disciplined gunslinger trained by her father, Aya brings precision and poise to every fight.', image: '/images/aya.png' },
  { id: 'henry', name: 'Henry Constant', role: 'Mage', weapons: ['Shuriken'], origin: 'A watchmaker frozen by grief, Henry bends time itself in a desperate attempt to undo the loss of his wife.', image: '/images/henry.png' },
  { id: 'coraline', name: 'Coraline Quincy', role: 'Mage', weapons: ['Arcana'], origin: 'Wielding the Mirror of Karma, Coraline judges the world in black and white, condemning every liar she finds.', image: '/images/coraline.png' },
  { id: 'justyna', name: 'Justyna Iskra', role: 'Mage', weapons: ['Crossbow'], origin: 'An aspiring hero of justice and Erebus agent, Justyna unleashes relentless energy blasts in her pursuit of villains.', image: '/images/justyna.png' },
  { id: 'hyejin', name: 'Hyejin', role: 'Mage', weapons: ['Bow', 'Shuriken'], origin: 'A shaman from a mountain village, Hyejin channels spirits to ensnare and burn her foes.', image: '/images/hyejin.png' },
  { id: 'irem', name: 'Irem', role: 'Fighter / Mage', weapons: ['Throw'], origin: 'A mysterious cat girl with an instinct for survival, Irem shifts between ranged and feline forms to outmaneuver her foes.', image: '/images/irem.png' },
];

const seed = async () => {
  await pool.query('DROP TABLE IF EXISTS characters');
  await pool.query(`
    CREATE TABLE characters (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      weapons TEXT[] NOT NULL,
      origin TEXT NOT NULL,
      image TEXT NOT NULL
    )
  `);
  for (const c of characters) {
    await pool.query(
      'INSERT INTO characters (id, name, role, weapons, origin, image) VALUES ($1, $2, $3, $4, $5, $6)',
      [c.id, c.name, c.role, c.weapons, c.origin, c.image]
    );
  }
  console.log('Seeded ✓');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });