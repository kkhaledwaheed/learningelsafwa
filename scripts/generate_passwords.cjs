const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Clean characters without ambiguous 0/O, 1/I
const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const passwords = new Set();

while (passwords.size < 100) {
  let code = 'SAFWA-';
  for (let i = 0; i < 5; i++) {
    code += chars[crypto.randomInt(0, chars.length)];
  }
  passwords.add(code);
}

const list = Array.from(passwords);

const tsDir = path.join(__dirname, '..', 'src', 'data');
if (!fs.existsSync(tsDir)) fs.mkdirSync(tsDir, { recursive: true });

const tsContent = `// قائمة 100 كلمة مرور / كود وصول مصرح بها
export const VALID_PASSWORDS = new Set<string>([
${list.map(p => `  "${p}",`).join('\n')}
]);

export function isValidPassword(code: string): boolean {
  if (!code) return false;
  const cleaned = code.trim().toUpperCase();
  return VALID_PASSWORDS.has(cleaned);
}
`;

fs.writeFileSync(path.join(tsDir, 'passwords.ts'), tsContent, 'utf-8');

const txtContent = `=====================================================
   الصفوة ترافيل - قائمة 100 كلمة مرور / كود دخول
=====================================================

${list.map((p, idx) => `${(idx + 1).toString().padStart(3, ' ')}. ${p}`).join('\n')}
`;

fs.writeFileSync(path.join(__dirname, '..', 'PASSWORDS.txt'), txtContent, 'utf-8');

// Also save as JSON for easy programmatic use
fs.writeFileSync(path.join(__dirname, '..', 'passwords.json'), JSON.stringify(list, null, 2), 'utf-8');

console.log('Successfully generated 100 passwords!');
