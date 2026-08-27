import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();
const targetDir = path.join(rootDir, 'public', 'assets', 'images');

// Ensure target directories exist
const subDirs = ['', 'hero', 'itn', 'heritage', 'gallery'];
subDirs.forEach(dir => {
  const fullPath = path.join(targetDir, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// Copy workspace root profile images
const rootProfiles = [
  { src: 'WhatsApp Image 2026-08-25 at 9.33.03 PM.jpeg', dest: 'profile_1.jpg' },
  { src: 'WhatsApp Image 2026-08-25 at 9.33.03 PM (1).jpeg', dest: 'profile_2.jpg' },
  { src: 'WhatsApp Image 2026-08-25 at 9.33.04 PM.jpeg', dest: 'profile_3.jpg' },
  { src: 'WhatsApp Image 2026-08-25 at 9.39.53 PM.jpeg', dest: 'profile_4.jpg' }
];

rootProfiles.forEach(img => {
  const srcPath = path.join(rootDir, img.src);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(targetDir, 'hero', img.dest));
    fs.copyFileSync(srcPath, path.join(targetDir, 'gallery', img.dest));
    console.log(`Copied ${img.src} to hero and gallery as ${img.dest}`);
  } else {
    console.log(`Source file ${img.src} not found in root.`);
  }
});

// Copy dancing images (heritage)
const dancingDir = path.join(rootDir, 'dancing');
if (fs.existsSync(dancingDir)) {
  const files = fs.readdirSync(dancingDir).filter(f => f.toLowerCase().endsWith('.jpeg') || f.toLowerCase().endsWith('.jpg'));
  files.forEach((file, index) => {
    const srcPath = path.join(dancingDir, file);
    const destName = `heritage_${index + 1}.jpg`;
    fs.copyFileSync(srcPath, path.join(targetDir, 'heritage', destName));
    fs.copyFileSync(srcPath, path.join(targetDir, 'gallery', destName));
    console.log(`Copied dancing/${file} as ${destName}`);
  });
}

// Copy ITN images
const itnDir = path.join(rootDir, '2nd runners up ITN');
if (fs.existsSync(itnDir)) {
  const files = fs.readdirSync(itnDir).filter(f => f.toLowerCase().endsWith('.jpeg') || f.toLowerCase().endsWith('.jpg'));
  files.forEach((file, index) => {
    const srcPath = path.join(itnDir, file);
    const destName = `itn_${index + 1}.jpg`;
    fs.copyFileSync(srcPath, path.join(targetDir, 'itn', destName));
    fs.copyFileSync(srcPath, path.join(targetDir, 'gallery', destName));
    console.log(`Copied ITN/${file} as ${destName}`);
  });
}

console.log('Image organization completed!');
