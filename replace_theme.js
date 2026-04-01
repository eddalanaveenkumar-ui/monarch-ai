const fs = require('fs');
const path = require('path');

const replacements = [
  // Case sensitive names
  { from: /MonarchAI/g, to: 'MendAI' },
  { from: /Monarch AI/g, to: 'Mend AI' },
  { from: /Monarch\b/g, to: 'Mend' },
  { from: /monarch\b/g, to: 'mend' },
  { from: /MONARCH/g, to: 'MEND' },
  
  // Custom CSS variable naming
  { from: /--monarch-purple/g, to: '--mend-teal' },
  { from: /--monarch-gold/g, to: '--mend-cyan' },
  { from: /--monarch-amber/g, to: '--mend-blue' },
  { from: /--monarch-pink/g, to: '--mend-emerald' },
  
  // Hex Colors
  // Purple -> Teal
  { from: /#A855F7/gi, to: '#0D9488' },
  { from: /#C084FC/gi, to: '#2DD4BF' },
  { from: /#7C3AED/gi, to: '#0F766E' },
  
  // Gold -> Cyan
  { from: /#F59E0B/gi, to: '#06B6D4' },
  { from: /#FBBF24/gi, to: '#22D3EE' },
  
  // Amber -> Blue
  { from: /#D97706/gi, to: '#3B82F6' },
  
  // Pink -> Emerald
  { from: /#EC4899/gi, to: '#10B981' },
  { from: /#F472B6/gi, to: '#34D399' },
  
  // RGBA matchers
  { from: /168,\s*85,\s*247/g, to: '13, 148, 136' },
  { from: /245,\s*158,\s*11/g, to: '6, 182, 212' },
  { from: /236,\s*72,\s*153/g, to: '16, 185, 129' }
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (/\\.(js|jsx|css|html)$/.test(file)) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      for (const r of replacements) {
        content = content.replace(r.from, r.to);
      }
      if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDir(path.join(__dirname, 'src'));
console.log('Update complete!');
