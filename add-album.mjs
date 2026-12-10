import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import sharp from 'sharp';

const ALBUMS_DIR = './src/music-collection';
const COVERS_DIR = './src/assets/covers';

const rl = readline.createInterface({ input, output });
const sq = (str) => str.replace(/'/g, "''");

try {
  // 1. Prompt for front matter fields & Cover URL
  const title = (await rl.question('Title: ')).trim();
  const albumartist = (await rl.question('Album artist: ')).trim();
  const originalyear = (await rl.question('Original year: ')).trim();
  const releasetype = (await rl.question('Release type (default: LP): ')).trim() || 'LP';
  const formatsInput = (await rl.question('Formats, comma-separated (default: digital): ')).trim() || 'digital';
  const favourite = (await rl.question('Favourite (optional): ')).trim();
  const comment = (await rl.question('Comment (optional): ')).trim();
  const coverUrl = (await rl.question('Cover URL: ')).trim();

  if (!title || !albumartist || !coverUrl) {
    throw new Error('Title, Album artist, and Cover URL are all required.');
  }

  // 2. Download, resize to 600x600 JPG, and save with a unique filename
  const res = await fetch(coverUrl);
  if (!res.ok) {
    throw new Error(`Failed to download cover (${res.status})`);
  }

  const imageBuffer = Buffer.from(await res.arrayBuffer());
  const coverFilename = `${Date.now()}-${Math.floor(Math.random() * 1000)}.jpg`;

  fs.mkdirSync(COVERS_DIR, { recursive: true });
  await sharp(imageBuffer)
    .resize(600, 600, { fit: 'cover' })
    .jpeg({ quality: 90 })
    .toFile(path.join(COVERS_DIR, coverFilename));

  // 3. Format fields to match your existing YAML style
  const formatsArray = formatsInput
    .split(',')
    .map((f) => `'${sq(f.trim())}'`)
    .filter(Boolean)
    .join(', ');

  const today = new Date().toISOString().split('T')[0];

  const mdContent = `---
title: '${sq(title)}'
albumartist: '${sq(albumartist)}'
originalyear: '${sq(originalyear)}'
releasetype: '${sq(releasetype)}'
formats: [${formatsArray}]
cover: '${coverFilename}'
date: ${today}
favourite: '${sq(favourite)}'
comment: "${comment.replace(/"/g, '\\"')}"
---
`;

  // 4. Slugify title and write the .md file (without overwriting existing files)
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  fs.mkdirSync(ALBUMS_DIR, { recursive: true });
  const mdPath = path.join(ALBUMS_DIR, `${slug}.md`);
  fs.writeFileSync(mdPath, mdContent, { flag: 'wx' });

  console.log(`\nCreated: ${mdPath}`);
  console.log(`Cover saved: ${path.join(COVERS_DIR, coverFilename)} (600x600)`);
} finally {
  rl.close();
}