#!/usr/bin/env node
// Metodo Elipse installer: installs, updates and uninstalls the method in a project.
// No external dependencies. Messages are in Spanish; comments in English.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG = '.elipse/metodo-elipse.config.yaml';
const LOCK = '.elipse/metodo-elipse.lock';
const WORKSPACE = 'elipse.code-workspace';
const IGNORE_START = '# >>> Elipse (bloque generado, no editar)';
const IGNORE_END = '# <<< Elipse';
const HOST_NAMES = { claude: 'Claude Code', copilot: 'GitHub Copilot' };
// Only paths matching this pattern are ever written or deleted as Elipse files.
const OWNED = /^(\.elipse\/|\.claude\/skills\/elipse-|\.github\/skills\/elipse-|\.github\/agents\/elipse-)/;

class Stop extends Error {
  constructor(message, code = 1) {
    super(message);
    this.code = code;
  }
}

const say = (text = '') => console.log(text);
const hash = (data) => crypto.createHash('sha256').update(data).digest('hex');
const readText = (file) => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const repoFile = (...parts) => path.join(REPO, ...parts);

// ---------------------------------------------------------------- arguments

const HELP = `Uso, desde la carpeta del proyecto:
  node <ruta-de-Elipse>/install/install.mjs [opciones]

Sin opciones, pregunta lo que necesita.

  --host claude|copilot|both   Dónde se va a usar
  --project <nombre>           Nombre del proyecto
  --user <nombre>              Cómo te llaman los agentes
  --chat-language <idioma>     Idioma de la conversación
  --docs-language <idioma>     Idioma de los documentos
  --docs <carpeta>             Carpeta de documentación, dentro del proyecto
  --copilot-model <nombres>    Modelos de Copilot, separados por comas
  --target <carpeta>           Proyecto donde se instala (por defecto, la actual)
  --yes                        No pregunta: usa las opciones y los valores por defecto
  --overwrite                  Con --yes, reemplaza también lo cambiado a mano
  --uninstall                  Desinstala
  --help                       Muestra esta ayuda`;

function parseArgs(argv) {
  const withValue = ['host', 'project', 'user', 'chat-language', 'docs-language', 'docs', 'copilot-model', 'target'];
  const flags = ['yes', 'overwrite', 'uninstall', 'help'];
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const name = argv[i].replace(/^--/, '');
    if (argv[i].startsWith('--') && flags.includes(name)) args[name] = true;
    else if (argv[i].startsWith('--') && withValue.includes(name)) {
      if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) throw new Stop(`Falta el valor de --${name}.`);
      args[name] = argv[++i];
    } else throw new Stop(`No conozco la opción "${argv[i]}".\n\n${HELP}`);
  }
  if (args.host && !['claude', 'copilot', 'both'].includes(args.host)) {
    throw new Stop('--host acepta claude, copilot o both.');
  }
  return args;
}

const hostList = (host) => (host === 'both' ? ['claude', 'copilot'] : [host]);

// ---------------------------------------------------------------- questions

// Lines are queued so that piped answers are never lost between questions.
class Prompt {
  constructor() {
    this.rl = null;
  }
  async line(question) {
    if (!this.rl) {
      this.rl = readline.createInterface({ input: process.stdin });
      this.lines = this.rl[Symbol.asyncIterator]();
    }
    process.stdout.write(question);
    const { value, done } = await this.lines.next();
    if (done) throw new Stop('\nNo hubo respuesta. No se cambió nada.');
    return value.trim();
  }
  async text(question, fallback, shown = fallback) {
    for (;;) {
      const answer = (await this.line(`${question}${shown ? ` [${shown}]` : ''}: `)) || fallback;
      const problem = valueProblem(answer);
      if (!problem) return answer;
      say(problem);
    }
  }
  async choice(question, options) {
    say(question);
    options.forEach((option, i) => say(`  ${i + 1}. ${option}`));
    for (;;) {
      const number = Number(await this.line('> '));
      if (Number.isInteger(number) && number >= 1 && number <= options.length) return number - 1;
      say(`Escribe un número del 1 al ${options.length}.`);
    }
  }
  async confirm(question) {
    for (;;) {
      const answer = (await this.line(`${question} (s/n) `)).toLowerCase();
      if (['s', 'si', 'sí'].includes(answer)) return true;
      if (['n', 'no'].includes(answer)) return false;
      say('Responde s o n.');
    }
  }
  close() {
    this.rl?.close();
  }
}

// Values end up inside double-quoted YAML and Markdown headings.
const valueProblem = (value) => (/["\\\r\n]/.test(value) ? 'No puede llevar comillas dobles ni barras invertidas.' : '');

function checkDocsFolder(folder) {
  const clean = folder.replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/+$/, '');
  if (!clean || path.isAbsolute(clean) || /^[a-z]:/i.test(clean) || clean.split('/').includes('..')) {
    throw new Stop('La carpeta de documentación debe estar dentro del proyecto, por ejemplo "docs".');
  }
  return clean;
}

// ---------------------------------------------------------------- configuration and lock

function readConfig(text) {
  const config = {};
  for (const line of text.split('\n')) {
    const match = line.match(/^([a-z_]+):\s*(?:"([^"]*)"|'([^']*)'|([^#]*?))\s*(?:#.*)?$/);
    if (match) config[match[1]] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return config;
}

function buildConfig(values) {
  let text = readText(repoFile('metodo-elipse.config.yaml'));
  for (const [key, value] of Object.entries(values)) {
    const line = new RegExp(`^${key}:.*$`, 'm');
    if (!line.test(text)) throw new Error(`La plantilla de configuración no tiene "${key}".`);
    text = text.replace(line, () => `${key}: "${value}"`);
  }
  return text;
}

function docsFolder(config) {
  const value = config.output_folder || '{project-root}/docs';
  return checkDocsFolder(value.replace(/^\{project-root\}\/?/, ''));
}

function readLock(target) {
  const file = path.join(target, LOCK);
  if (!fs.existsSync(file)) return null;
  try {
    const lock = JSON.parse(readText(file));
    if (!lock.version || !Array.isArray(lock.hosts) || typeof lock.files !== 'object') throw new Error();
    if (!lock.hosts.length || !lock.hosts.every((h) => HOST_NAMES[h])) throw new Error();
    for (const name of Object.keys(lock.files)) {
      if (!OWNED.test(name) || name.split('/').includes('..')) throw new Error();
    }
    return lock;
  } catch {
    throw new Stop(`El registro ${LOCK} está dañado. Bórralo y vuelve a ejecutar el instalador.`);
  }
}

// ---------------------------------------------------------------- what gets installed

function walk(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === '__pycache__' || entry.name === '.DS_Store') return [];
    const full = path.join(folder, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const fill = (template, values) =>
  Object.entries(values).reduce((text, [key, value]) => text.replaceAll(`{{${key}}}`, () => value), template);

function field(text, pattern, where) {
  const match = text.match(pattern);
  if (!match) throw new Error(`No se pudo leer ${where}.`);
  return match[1].trim();
}

// Returns a Map of project-relative path -> content for every file Elipse owns.
function buildFiles(hosts, config) {
  const files = new Map();
  const put = (name, content) => files.set(name, Buffer.isBuffer(content) ? content : Buffer.from(content));

  for (const file of walk(repoFile('core'))) {
    put(`.elipse/${path.relative(repoFile('core'), file).replaceAll('\\', '/')}`, fs.readFileSync(file));
  }
  for (const file of walk(repoFile('skills'))) {
    put(`.elipse/skills/${path.relative(repoFile('skills'), file).replaceAll('\\', '/')}`, fs.readFileSync(file));
  }

  const agents = fs.readdirSync(repoFile('core/agents')).filter((f) => f.endsWith('.md')).map((f) => ({
    nombre: f.slice(0, -3),
    rol: field(readText(repoFile('core/agents', f)), /^## Rol\n+(.+)$/m, `el rol de ${f}`).replaceAll('"', "'"),
  }));
  const folders = (dir) => fs.readdirSync(repoFile(dir), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  const flows = folders('core/workflows').map((nombre) => ({
    nombre,
    descripcion: field(readText(repoFile('core/workflows', nombre, 'workflow.md')), /^description: (.+)$/m, `la descripción de ${nombre}`).replaceAll('"', "'"),
  }));
  // The original description line is kept as is, including its own quotes.
  const skills = folders('skills').map((nombre) => ({
    nombre,
    descripcion: field(readText(repoFile('skills', nombre, 'SKILL.md')), /^description: (.+)$/m, `la descripción de ${nombre}`),
  }));

  const flowTemplate = readText(repoFile('adapters/shared/workflow.template.md'));
  const skillTemplate = readText(repoFile('adapters/shared/skill.template.md'));

  for (const host of hosts) {
    const base = host === 'claude' ? '.claude' : '.github';
    for (const flow of flows) put(`${base}/skills/elipse-${flow.nombre}/SKILL.md`, fill(flowTemplate, flow));
    for (const skill of skills) put(`${base}/skills/elipse-${skill.nombre}/SKILL.md`, fill(skillTemplate, skill));
    if (host === 'claude') {
      const template = readText(repoFile('adapters/claude-code/agent.template.md'));
      for (const agent of agents) put(`.claude/skills/elipse-${agent.nombre}/SKILL.md`, fill(template, agent));
    } else {
      let template = readText(repoFile('adapters/copilot/agent.template.md'));
      const models = (config.copilot_model || '').split(',').map((m) => m.trim()).filter(Boolean);
      if (!models.length) template = template.replace(/^model: .*\n/m, '');
      const modelos = `[${[...models, 'Auto (copilot)'].map((m) => JSON.stringify(m)).join(', ')}]`;
      for (const agent of agents) put(`.github/agents/elipse-${agent.nombre}.agent.md`, fill(template, { ...agent, modelos }));
    }
  }
  return files;
}

// ---------------------------------------------------------------- project files

function writeFile(target, name, content) {
  const file = path.join(target, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function removeFile(target, name) {
  fs.rmSync(path.join(target, name), { force: true });
  // Remove folders left empty, never the project itself.
  let folder = path.dirname(name);
  while (folder !== '.' && folder !== '') {
    const full = path.join(target, folder);
    if (!fs.existsSync(full)) { folder = path.dirname(folder); continue; }
    if (fs.readdirSync(full).length) break;
    fs.rmdirSync(full);
    folder = path.dirname(folder);
  }
}

// Files that would lose content the installer did not write.
function findConflicts(target, lock, next) {
  const names = new Set([...Object.keys(lock?.files ?? {}), ...next.keys()]);
  return [...names].filter((name) => {
    const file = path.join(target, name);
    if (!fs.existsSync(file)) return false;
    const current = hash(fs.readFileSync(file));
    if (next.has(name) && current === hash(next.get(name))) return false;
    return current !== lock?.files[name];
  }).sort();
}

function updateIgnore(target, hosts) {
  const file = path.join(target, '.gitignore');
  const existed = fs.existsSync(file);
  const raw = existed ? fs.readFileSync(file, 'utf8') : '';
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const start = raw.indexOf(IGNORE_START);
  const end = raw.indexOf(IGNORE_END, start);
  let rest = raw;
  if (start !== -1 && end !== -1) {
    rest = raw.slice(0, start).replace(/(\r?\n)+$/, eol) + raw.slice(end + IGNORE_END.length).replace(/^\r?\n/, '');
    if (!raw.slice(0, start).trim()) rest = rest.replace(/^(\r?\n)+/, '');
  }
  if (!hosts) {
    if (start === -1 || end === -1) return;
    if (rest.trim()) fs.writeFileSync(file, rest);
    else fs.rmSync(file);
    return;
  }
  const block = [IGNORE_START, '/.elipse/', `/${WORKSPACE}`];
  if (hosts.includes('claude')) block.push('/.claude/skills/elipse-*/');
  if (hosts.includes('copilot')) block.push('/.github/agents/elipse-*.agent.md', '/.github/skills/elipse-*/');
  block.push(IGNORE_END);
  const before = rest.trim() ? rest.replace(/(\r?\n)*$/, eol + eol) : '';
  const text = before + block.join(eol) + eol;
  if (text !== raw) fs.writeFileSync(file, text);
}

// What the VS Code workspace hides: only Elipse files, never the configuration or the user's skills.
const HIDDEN = /^(\.elipse\/|\.claude\/skills\/elipse-\*$|\.github\/(skills|agents)\/elipse-\*$)/;

function hiddenPaths(files, hosts) {
  const folders = [...files.keys()].filter((n) => n.startsWith('.elipse/')).map((n) => n.split('/').slice(0, 2).join('/'));
  const hidden = [...new Set(folders)].sort();
  hidden.push(LOCK);
  if (hosts.includes('claude')) hidden.push('.claude/skills/elipse-*');
  if (hosts.includes('copilot')) hidden.push('.github/agents/elipse-*', '.github/skills/elipse-*');
  return hidden;
}

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

// Returns null when the file cannot be edited safely (comments, invalid JSON, unexpected shape).
function readWorkspace(file) {
  try {
    const data = JSON.parse(readText(file));
    const settings = data?.settings ?? {};
    const valid = isObject(data) && isObject(settings) && isObject(settings['files.exclude'] ?? {});
    return valid ? data : null;
  } catch {
    return null;
  }
}

// Other tools and the user also write here, so only Elipse entries change. Pass null to remove them.
function updateWorkspace(target, hidden) {
  const file = path.join(target, WORKSPACE);
  const exists = fs.existsSync(file);
  if (!exists && !hidden) return { created: false };
  const data = exists ? readWorkspace(file) : { folders: [{ path: '.' }] };
  if (!data) return { created: false, unreadable: true };
  const before = JSON.stringify(data);

  data.settings ??= {};
  const exclude = (data.settings['files.exclude'] ??= {});
  for (const name of Object.keys(exclude)) {
    const ownChoice = hidden && name === CONFIG;
    if (HIDDEN.test(name) && !hidden?.includes(name) && !ownChoice) delete exclude[name];
  }
  // An entry the user set to false stays that way.
  for (const name of hidden ?? []) if (!(name in exclude)) exclude[name] = true;

  if (!hidden) {
    if (!Object.keys(exclude).length) delete data.settings['files.exclude'];
    if (!Object.keys(data.settings).length) delete data.settings;
    if (JSON.stringify(data) === JSON.stringify({ folders: [{ path: '.' }] })) {
      fs.rmSync(file);
      return { created: false };
    }
  }
  if (!exists || JSON.stringify(data) !== before) fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
  return { created: !exists, kept: !hidden };
}

// Creates the files that belong to the user, only when missing. Returns advice for those that exist.
function createProjectFiles(target, hosts, docs, project) {
  const created = [];
  const advice = [];
  const agents = fill(readText(repoFile('adapters/shared/agents-md.template.md')), { nombre_proyecto: project, docs });
  if (!fs.existsSync(path.join(target, 'AGENTS.md'))) {
    writeFile(target, 'AGENTS.md', agents);
    created.push('AGENTS.md');
  } else if (!readText(path.join(target, 'AGENTS.md')).includes('elipse-po')) {
    const useful = agents.slice(agents.indexOf('## Dónde está'), agents.indexOf('## Reglas propias')).trim();
    advice.push(`Ya tenías AGENTS.md y no se tocó. Conviene agregarle esto:\n\n${useful}`);
  }
  if (hosts.includes('claude')) {
    if (!fs.existsSync(path.join(target, 'CLAUDE.md'))) {
      writeFile(target, 'CLAUDE.md', readText(repoFile('adapters/claude-code/claude-md.template.md')));
      created.push('CLAUDE.md');
    } else if (!readText(path.join(target, 'CLAUDE.md')).includes('@AGENTS.md')) {
      advice.push('Ya tenías CLAUDE.md y no se tocó. Conviene agregarle esta línea, para que lea AGENTS.md:\n\n@AGENTS.md');
    }
  }
  const index = `${docs}/index.md`;
  if (!fs.existsSync(path.join(target, index))) {
    const text = readText(repoFile('core/templates/index.template.md')).replace(/<!--[\s\S]*?-->\n?/g, '').replace(/\n{3,}/g, '\n\n').trimStart();
    writeFile(target, index, fill(text, { nombre_proyecto: project }));
    created.push(index);
  } else if (!readText(path.join(target, index)).includes('**Sigue:**')) {
    advice.push(`Ya tenías ${index} y no se tocó, pero no es el índice de Elipse. Los flujos lo necesitan:\nmuévelo a otro nombre y vuelve a ejecutar el instalador, o elige otra carpeta con --docs.`);
  }
  return { created, advice };
}

// ---------------------------------------------------------------- checks

const run = (command, args, options = {}) => spawnSync(command, args, { encoding: 'utf8', timeout: 20000, windowsHide: true, ...options });

function ignoredFolders(target, hosts) {
  const folders = { claude: '.claude/skills', copilot: '.github/skills' };
  return hosts.map((h) => folders[h]).filter((folder) => run('git', ['check-ignore', '-q', `${folder}/mi-skill/SKILL.md`], { cwd: target }).status === 0);
}

function missingPrograms() {
  const windows = process.platform === 'win32';
  const onPath = (name) => run(windows ? 'where' : 'which', [name]).status === 0;
  const missing = [];
  const office = [
    path.join(process.env.ProgramFiles ?? '', 'LibreOffice/program/soffice.exe'),
    '/Applications/LibreOffice.app/Contents/MacOS/soffice',
  ];
  if (!onPath('soffice') && !office.some((file) => fs.existsSync(file))) missing.push('LibreOffice');
  if (!onPath('pandoc')) missing.push('Pandoc');
  if (!onPath('pdftoppm')) missing.push('Poppler');

  const modules = {
    pypdf: 'pypdf', pdfplumber: 'pdfplumber', reportlab: 'reportlab', pdf2image: 'pdf2image', PIL: 'Pillow', pptx: 'python-pptx',
    lxml: 'lxml', defusedxml: 'defusedxml', openpyxl: 'openpyxl', pandas: 'pandas', markitdown: 'markitdown',
  };
  const code = `import importlib.util as u; print("ok:" + ",".join(m for m in "${Object.keys(modules).join(' ')}".split() if u.find_spec(m) is None))`;
  let answer = null;
  for (const python of ['python3', 'python', 'py']) {
    const result = run(python, ['-I', '-c', code]);
    if (result.status === 0 && result.stdout.includes('ok:')) { answer = result.stdout.split('ok:')[1].trim(); break; }
  }
  if (answer === null) missing.push('Python');
  else if (answer) missing.push(`de Python: ${answer.split(',').map((m) => modules[m]).join(', ')}`);

  const npm = run('npm root -g', [], { shell: true });
  const root = npm.status === 0 ? npm.stdout.trim() : '';
  const packages = ['docx', 'pptxgenjs'].filter((name) => !root || !fs.existsSync(path.join(root, name)));
  if (packages.length) missing.push(`de Node: ${packages.join(', ')}`);
  return missing;
}

// ---------------------------------------------------------------- actions

async function confirmConflicts(conflicts, args, prompt, action) {
  if (!conflicts.length) return;
  say(`\nEstos archivos de Elipse tienen cambios que el instalador no hizo y se perderían al ${action}:`);
  conflicts.forEach((name) => say(`  ${name}`));
  say('Los cambios al método se hacen en el repositorio de Elipse.');
  if (args.yes) {
    if (!args.overwrite) throw new Stop('No se cambió nada. Para continuar de todas formas, agrega --overwrite.', 2);
    return;
  }
  if (!(await prompt.confirm('¿Continuar y perder esos cambios?'))) throw new Stop('No se cambió nada.', 0);
}

function apply(target, lock, next, hosts, version) {
  let written = 0;
  for (const [name, content] of next) {
    const file = path.join(target, name);
    if (fs.existsSync(file) && fs.readFileSync(file).equals(content)) continue;
    writeFile(target, name, content);
    written++;
  }
  const obsolete = Object.keys(lock?.files ?? {}).filter((name) => !next.has(name));
  obsolete.forEach((name) => removeFile(target, name));
  updateIgnore(target, hosts);
  const workspace = updateWorkspace(target, hiddenPaths(next, hosts));
  // The lock goes last: if something fails before, running again completes the job.
  const files = Object.fromEntries([...next].map(([name, content]) => [name, hash(content)]).sort());
  writeFile(target, LOCK, `${JSON.stringify({ version, date: new Date().toISOString(), hosts, files }, null, 2)}\n`);
  return { written, removed: obsolete.length, workspace };
}

// Runs last and only in a real terminal: reusing the window closes it.
async function offerWorkspace(target, args, prompt, workspace) {
  if (!workspace.created) return;
  const hasCode = run(process.platform === 'win32' ? 'where' : 'which', ['code']).status === 0;
  if (args.yes || !process.stdin.isTTY || !hasCode) return say(`\nEn VS Code, abre el proyecto con ${WORKSPACE}.`);
  if (await prompt.confirm(`\n¿Abrir ${WORKSPACE} en VS Code ahora? Si estás en su terminal, se cierra.`)) {
    const result = run(`code -r ${WORKSPACE}`, [], { cwd: target, shell: true });
    if (result.status !== 0) say(`No se pudo abrir. Hazlo desde VS Code, con File > Open Workspace from File.`);
  }
}

function finish(target, hosts, advice, workspace) {
  if (workspace.unreadable) advice.push(`No se pudo leer ${WORKSPACE} (¿tiene comentarios?) y no se tocó. Si lo borras y actualizas Elipse, se crea de nuevo.`);
  for (const folder of ignoredFolders(target, hosts)) {
    advice.push(`Git ignora ${folder}/ completo: los skills que crees para el proyecto no se guardarían en el repositorio. Revisa tu .gitignore.`);
  }
  advice.forEach((text) => say(`\n${text}`));
  const missing = missingPrograms();
  if (missing.length) {
    say('\nFaltan programas que usan los skills de documentos (Word, PDF, PowerPoint y Excel):');
    missing.forEach((name) => say(`  ${name}`));
    say('Elipse funciona sin ellos. La guía install/install.md dice para qué sirve cada uno.');
  }
}

const startHint = (hosts) => {
  const lines = [];
  if (hosts.includes('claude')) lines.push('En Claude Code, escribe /elipse-po.');
  if (hosts.includes('copilot')) lines.push('En Copilot, elige elipse-po en el selector de agentes.');
  return lines.join('\n');
};

async function install(target, args, prompt, version) {
  const ask = !args.yes;
  // A previous interrupted run may have left the configuration behind.
  const configFile = path.join(target, CONFIG);
  const previous = fs.existsSync(configFile) ? readConfig(readText(configFile)) : readConfig(readText(repoFile('metodo-elipse.config.yaml')));

  let host = args.host;
  if (!host) {
    if (!ask) throw new Stop('Con --yes hay que indicar --host claude, copilot o both.');
    host = ['claude', 'copilot', 'both'][await prompt.choice('\n¿Dónde lo vas a usar?', ['Claude Code', 'GitHub Copilot', 'Los dos'])];
  }
  const hosts = hostList(host);
  const value = async (name, question, fallback, shown) => {
    const given = args[name];
    if (given === undefined) return ask ? prompt.text(question, fallback, shown) : fallback;
    if (valueProblem(given)) throw new Stop(`--${name}: ${valueProblem(given)}`);
    return given;
  };
  const project = await value('project', 'Nombre del proyecto', path.basename(target));
  const config = {
    user_name: await value('user', '¿Cómo quieres que te llamen los agentes?', previous.user_name ?? ''),
    communication_language: await value('chat-language', 'Idioma de la conversación', previous.communication_language || 'Español'),
    document_output_language: await value('docs-language', 'Idioma de los documentos', previous.document_output_language || 'Español'),
    output_folder: `{project-root}/${args.docs ? checkDocsFolder(args.docs) : docsFolder(previous)}`,
    copilot_model: previous.copilot_model ?? '',
  };
  if (hosts.includes('copilot') || args['copilot-model'] !== undefined) {
    config.copilot_model = await value('copilot-model', 'Modelo en Copilot', config.copilot_model, config.copilot_model || 'el elegido en el chat');
  }

  const docs = docsFolder(config);
  const next = buildFiles(hosts, config);
  const count = (prefix) => new Set([...next.keys()].filter((n) => n.startsWith(prefix)).map((n) => n.split('/')[2])).size;
  const own = ['AGENTS.md', ...(hosts.includes('claude') ? ['CLAUDE.md'] : []), `${docs}/index.md`];
  const isNew = (name) => !fs.existsSync(path.join(target, name));
  say('\nSe va a crear:');
  say('  .elipse/            el método y los skills');
  if (hosts.includes('claude')) say(`  .claude/skills/     ${count('.claude/skills/')} entradas elipse-*`);
  if (hosts.includes('copilot')) say(`  .github/            ${count('.github/agents/')} agentes y ${count('.github/skills/')} skills elipse-*`);
  if (own.some(isNew)) say(`  ${own.filter(isNew).join(', ')}`);
  say('  .gitignore          un bloque de Elipse');
  if (isNew(WORKSPACE)) say(`  ${WORKSPACE}, para abrir el proyecto en VS Code sin ver los archivos del método`);
  if (!own.every(isNew)) say(`Ya existen y no se tocan: ${own.filter((n) => !isNew(n)).join(', ')}`);

  await confirmConflicts(findConflicts(target, null, next), args, prompt, 'instalar');
  if (ask && !(await prompt.confirm('¿Continuar?'))) throw new Stop('No se cambió nada.', 0);

  writeFile(target, CONFIG, buildConfig(config));
  const { advice } = createProjectFiles(target, hosts, docs, project);
  const { workspace } = apply(target, null, next, hosts, version);
  say(`\nListo: Elipse ${version} quedó instalado.`);
  finish(target, hosts, advice, workspace);
  say(`\n${startHint(hosts)}`);
  await offerWorkspace(target, args, prompt, workspace);
}

async function update(target, args, prompt, version, lock, hosts) {
  const configFile = path.join(target, CONFIG);
  if (!fs.existsSync(configFile)) {
    writeFile(target, CONFIG, readText(repoFile('metodo-elipse.config.yaml')));
    say('Faltaba la configuración: se creó con los valores por defecto.');
  }
  const config = readConfig(readText(configFile));
  const next = buildFiles(hosts, config);
  await confirmConflicts(findConflicts(target, lock, next), args, prompt, 'actualizar');

  const advice = [];
  const expected = Object.keys(readConfig(readText(repoFile('metodo-elipse.config.yaml'))));
  const absent = expected.filter((key) => !(key in config));
  if (absent.length) advice.push(`Tu configuración no tiene: ${absent.join(', ')}. Se usan los valores por defecto.`);
  // A host added now may need its own project file.
  if (hosts.some((h) => !lock.hosts.includes(h))) {
    advice.push(...createProjectFiles(target, hosts, docsFolder(config), path.basename(target)).advice);
  }
  const { written, removed, workspace } = apply(target, lock, next, hosts, version);
  say(`\nListo: Elipse ${version}, para ${hosts.map((h) => HOST_NAMES[h]).join(' y ')}. ${written} archivos escritos y ${removed} quitados.`);
  finish(target, hosts, advice, workspace);
  await offerWorkspace(target, args, prompt, workspace);
}

async function uninstall(target, args, prompt, lock) {
  const known = new Set([...Object.keys(lock.files), CONFIG, LOCK]);
  const extra = walk(path.join(target, '.elipse')).map((f) => path.relative(target, f).replaceAll('\\', '/')).filter((n) => !known.has(n));
  await confirmConflicts([...new Set([...findConflicts(target, lock, new Map()), ...extra])].sort(), args, prompt, 'desinstalar');
  say('\nSe va a borrar .elipse/, con su configuración, las entradas elipse-* de los anfitriones y lo de Elipse en el workspace.');
  say('No se tocan tu documentación, tus skills, AGENTS.md ni CLAUDE.md.');
  if (!args.yes && !(await prompt.confirm('¿Desinstalar?'))) throw new Stop('No se cambió nada.', 0);
  const outside = Object.keys(lock.files).filter((name) => !name.startsWith('.elipse/'));
  outside.forEach((name) => removeFile(target, name));
  updateIgnore(target, null);
  const workspace = updateWorkspace(target, null);
  fs.rmSync(path.join(target, '.elipse'), { recursive: true, force: true });
  say('\nListo: Elipse se desinstaló. AGENTS.md todavía lo menciona; ajústalo si no vas a volver a usarlo.');
  if (workspace.kept || workspace.unreadable) say(`${WORKSPACE} se conserva porque tiene ajustes que no son de Elipse. Git ya no lo ignora.`);
}

// ---------------------------------------------------------------- main

async function main(prompt) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return say(HELP);
  const { version } = JSON.parse(readText(repoFile('package.json')));

  const wanted = path.resolve(args.target ?? process.cwd());
  if (!fs.existsSync(wanted) || !fs.statSync(wanted).isDirectory()) throw new Stop(`No existe la carpeta ${wanted}.`);
  const target = fs.realpathSync.native(wanted);
  const relative = path.relative(fs.realpathSync.native(REPO), target);
  if (!relative || (!relative.startsWith('..') && !path.isAbsolute(relative))) {
    throw new Stop('Esta es la carpeta del propio Elipse. Ejecuta el instalador desde la carpeta de tu proyecto.');
  }

  const lock = readLock(target);
  if (!lock) {
    if (args.uninstall) throw new Stop('Elipse no está instalado en esta carpeta.');
    say(`Elipse ${version}, en ${target}`);
    return install(target, args, prompt, version);
  }

  say(`Elipse ${lock.version} está instalado en ${target}, para ${lock.hosts.map((h) => HOST_NAMES[h]).join(' y ')}. Versión disponible: ${version}`);
  if (args.uninstall) return uninstall(target, args, prompt, lock);
  if (args.host || args.yes) return update(target, args, prompt, version, lock, args.host ? hostList(args.host) : lock.hosts);

  const action = await prompt.choice('', ['Actualizar', 'Cambiar los anfitriones', 'Desinstalar', 'Salir']);
  if (action === 0) return update(target, args, prompt, version, lock, lock.hosts);
  if (action === 1) {
    const host = ['claude', 'copilot', 'both'][await prompt.choice('\n¿Dónde lo vas a usar?', ['Claude Code', 'GitHub Copilot', 'Los dos'])];
    return update(target, args, prompt, version, lock, hostList(host));
  }
  if (action === 2) return uninstall(target, args, prompt, lock);
}

const prompt = new Prompt();
try {
  await main(prompt);
} catch (error) {
  if (error instanceof Stop) {
    console.error(error.message);
    process.exitCode = error.code;
  } else {
    console.error(`\nAlgo falló: ${error.message}\nLo hecho hasta aquí se conserva. Corrige el problema y vuelve a ejecutar el instalador para completarlo.`);
    process.exitCode = 1;
  }
} finally {
  prompt.close();
}
