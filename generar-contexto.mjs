import fs from 'node:fs';
import path from 'node:path';

const IGNORED_DIRS = new Set([
  'node_modules', '.git', 'dist', 'build', '.next', '.cache', 'coverage',
]);

const ALLOWED_EXTS = new Set([
  '.html', '.css', '.scss', '.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs',
  '.json', '.md', '.yml', '.yaml', '.svg',
]);

const LANG_BY_EXT = {
  '.html': 'html', '.css': 'css', '.scss': 'scss', '.js': 'js', '.jsx': 'jsx',
  '.ts': 'ts', '.tsx': 'tsx', '.mjs': 'js', '.cjs': 'js', '.json': 'json',
  '.md': 'markdown', '.yml': 'yaml', '.yaml': 'yaml', '.svg': 'xml',
};

function isIgnoredFile(name) {
  const lower = name.toLowerCase();
  if (
    lower === 'package-lock.json' ||
    lower === 'yarn.lock' ||
    lower === 'pnpm-lock.yaml' ||
    lower === 'generar-contexto.mjs' ||
    lower.startsWith('contexto_forjacore_')
  ) return true;
  if (lower.startsWith('.env') && lower !== '.env.example') return true;
  return false;
}

function collectFiles(rootDir) {
  const files = [];
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!IGNORED_DIRS.has(entry.name)) walk(path.join(dir, entry.name));
        continue;
      }
      if (!entry.isFile() || isIgnoredFile(entry.name)) continue;

      const ext = path.extname(entry.name).toLowerCase();
      if (!ALLOWED_EXTS.has(ext)) continue;

      const absPath = path.join(dir, entry.name);
      const stat = fs.statSync(absPath);
      if (stat.size > 250_000) continue; // Evita archivos gigantes o minificados

      files.push({
        relPath: path.relative(rootDir, absPath).replace(/\\/g, '/'),
        ext,
        content: fs.readFileSync(absPath, 'utf8'),
      });
    }
  }
  walk(rootDir);
  return files;
}

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
const readable = now.toLocaleString('es-AR', { timeZone: 'America/Argentina/Cordoba' });

const rootDir = process.cwd();
const files = collectFiles(rootDir);

const lines = [
  `# Contexto de Landing Page — ForjaCore`,
  '',
  `- **Fecha y hora (Argentina UTC-3):** ${readable}`,
  `- **Archivos incluidos:** ${files.length}`,
  '',
  '## Estructura de archivos',
  '',
  ...files.map((f) => `- \`${f.relPath}\``),
  '',
  '## Código fuente completo',
  '',
];

for (const file of files) {
  const lang = LANG_BY_EXT[file.ext] || '';
  lines.push(`### \`${file.relPath}\``, '', '```' + lang);
  lines.push(file.content.replace(/\r\n/g, '\n').trimEnd());
  lines.push('```', '');
}

const outputName = `contexto_forjacore_${stamp}.md`;
fs.writeFileSync(path.join(rootDir, outputName), lines.join('\n'), 'utf8');
console.log(`✅ Generado: ${outputName} (${files.length} archivos)`);
