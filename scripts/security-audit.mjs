import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const reportDir = path.join(root, "reports", "security-audit");
const ignoredDirs = new Set([
  "node_modules",
  ".next",
  ".git",
  ".vercel",
  ".pnpm-store",
  ".turbo",
  ".cache",
  "reports",
]);
const cacheNames = [/\.log$/i, /\.tmp$/i, /\.cache$/i, /~$/];
const textExtensions = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".json",
  ".md",
  ".css",
  ".mjs",
  ".cjs",
  ".yml",
  ".yaml",
  ".config",
]);
const configNames = new Set([
  "package-lock.json",
  "package.json",
  "next.config.ts",
  "postcss.config.js",
  "tailwind.config.ts",
  "tsconfig.json",
  ".gitignore",
]);
const allowedPublicData = [
  "João Santos",
  "Foto profissional do portfólio",
  "LinkedIn público",
  "GitHub público",
  "Credly público",
  "Workana público",
];
const allowedExternalHosts = new Set([
  "www.linkedin.com",
  "github.com",
  "www.credly.com",
  "www.workana.com",
]);

const findings = [];
const reviewedFiles = [];
const publicFiles = [];
const commandResults = [];

function normalizeRel(filePath) {
  return path.relative(root, filePath).replaceAll(path.sep, "/");
}

function addFinding({
  severity = "Informativa",
  type,
  file,
  line = null,
  risk,
  impact,
  recommendation,
  evidence = "",
}) {
  findings.push({
    severity,
    type,
    file: file ? normalizeRel(file) : null,
    line,
    risk,
    impact,
    recommendation,
    evidence: maskValue(evidence),
  });
}

function maskValue(value) {
  if (!value) return "";
  const compact = String(value).replace(/\s+/g, " ").trim();
  if (compact.length <= 8) return compact.replace(/.(?=.{2})/g, "*");
  return `${compact.slice(0, 4)}...${compact.slice(-4)}`;
}

function isIgnored(fullPath) {
  const relative = normalizeRel(fullPath);
  const parts = relative.split("/");
  if (parts.some((part) => ignoredDirs.has(part))) return true;
  return cacheNames.some((pattern) => pattern.test(path.basename(fullPath)));
}

function shouldReview(fullPath) {
  const base = path.basename(fullPath);
  const ext = path.extname(base).toLowerCase();
  const relative = normalizeRel(fullPath);
  if (isIgnored(fullPath)) return false;
  if (relative.startsWith("public/")) return true;
  if (base.startsWith(".env")) return true;
  if (configNames.has(base)) return true;
  return textExtensions.has(ext);
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!isIgnored(full)) walk(full);
      continue;
    }
    if (shouldReview(full)) reviewedFiles.push(full);
  }
}

function lineNumberAt(text, index) {
  return text.slice(0, index).split(/\r?\n/).length;
}

function scanTextFile(file, text) {
  const relativeFile = normalizeRel(file);
  const checks = [
    {
      type: "Possível segredo",
      regex: /\b(api[_-]?key|secret|password|passwd|token|private[_-]?key|client[_-]?secret)\b\s*[:=]\s*["']?([A-Za-z0-9._~+/=-]{8,})/gi,
      severity: "Alta",
      risk: "Possível credencial ou segredo em arquivo do projeto.",
      impact: "Pode expor acesso indevido se publicado.",
      recommendation: "Remover o valor do repositório, rotacionar a credencial e usar variável de ambiente segura.",
    },
    {
      type: "Chave privada",
      regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g,
      severity: "Bloqueador",
      risk: "Chave privada encontrada no projeto.",
      impact: "Comprometimento direto de sistemas ou contas associados.",
      recommendation: "Remover imediatamente, rotacionar a chave e investigar exposição.",
    },
    {
      type: "Authorization header",
      regex: /\bAuthorization\b\s*[:=]/g,
      severity: "Alta",
      risk: "Header de autorização encontrado em código/configuração.",
      impact: "Pode indicar token fixo ou chamada externa sensível.",
      recommendation: "Confirmar se não há segredo fixo e mover autenticação para ambiente seguro, se aplicável.",
    },
    {
      type: "Uso de process.env",
      regex: /process\.env\.[A-Z0-9_]+/g,
      severity: "Informativa",
      risk: "Uso de variável de ambiente encontrado.",
      impact: "Pode ser seguro no servidor, mas precisa ser revisado para não expor segredos no cliente.",
      recommendation: "Confirmar escopo da variável e não usar segredos com prefixo público.",
    },
    {
      type: "NEXT_PUBLIC",
      regex: /NEXT_PUBLIC_[A-Z0-9_]+/g,
      severity: "Média",
      risk: "Variável pública do Next.js encontrada.",
      impact: "Valores NEXT_PUBLIC ficam disponíveis ao navegador.",
      recommendation: "Usar apenas para dados realmente públicos.",
    },
    {
      type: "Caminho local Windows",
      regex: /[A-Za-z]:\\Users\\[^"'\s)]+/g,
      severity: "Média",
      risk: "Caminho local do Windows encontrado.",
      impact: "Pode expor nome de usuário, estrutura local ou arquivos internos.",
      recommendation: "Remover caminhos locais de arquivos versionados.",
    },
    {
      type: "IP local ou interno",
      regex: /\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}|127\.0\.0\.1|localhost)\b/g,
      severity: "Baixa",
      risk: "URL ou IP local/interno encontrado.",
      impact: "Pode indicar dependência de ambiente local ou informação interna.",
      recommendation: "Confirmar se é apenas documentação local e não dependência de produção.",
    },
    {
      type: "E-mail",
      regex: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
      severity: "Média",
      risk: "E-mail encontrado fora dos dados públicos previstos.",
      impact: "Pode expor contato pessoal ou dado de terceiro.",
      recommendation: "Remover ou confirmar autorização de publicação.",
    },
    {
      type: "Contato numérico",
      regex: /(?:\+?55\s*)?(?:\(?\d{2}\)?\s*)?(?:9\s*)?\d{4}[-\s]?\d{4}|\b55\d{11}\b/g,
      severity: "Média",
      risk: "Número de contato encontrado.",
      impact: "Um número publicado em site público fica visível a visitantes e crawlers.",
      recommendation: "Remover se não for dado público intencional.",
    },
    {
      type: "Construção dinâmica de URL",
      regex: /new URL\(|window\.location|location\.href|router\.push|router\.replace/g,
      severity: "Média",
      risk: "Possível navegação/redirecionamento dinâmico.",
      impact: "Pode permitir redirecionamento aberto se usar entrada não confiável.",
      recommendation: "Validar origem e destino antes de navegar.",
    },
    {
      type: "Execução dinâmica",
      regex: /dangerouslySetInnerHTML|eval\(|new Function\(/g,
      severity: "Alta",
      risk: "Execução ou injeção dinâmica de conteúdo.",
      impact: "Pode resultar em XSS ou execução de código não confiável.",
      recommendation: "Remover ou sanitizar rigorosamente a origem do conteúdo.",
    },
    {
      type: "Possível formulário",
      regex: /<form\b|onSubmit=/g,
      severity: "Informativa",
      risk: "Formulário encontrado.",
      impact: "Pode coletar dados do visitante.",
      recommendation: "Confirmar finalidade, consentimento e destino dos dados.",
    },
    {
      type: "Script externo",
      regex: /<script\b|https?:\/\/[^"'\s)]+/g,
      severity: "Informativa",
      risk: "URL externa ou script encontrado.",
      impact: "Links externos podem envolver privacidade ou dependências de terceiros.",
      recommendation: "Confirmar que o host externo é intencional e público.",
      allow(value) {
        try {
          const url = new URL(value.startsWith("http") ? value : "http://invalid.local");
          return allowedExternalHosts.has(url.hostname);
        } catch {
          return false;
        }
      },
    },
  ];

  for (const check of checks) {
    if (
      relativeFile === "package-lock.json" &&
      ["Script externo", "Contato numérico", "IP local ou interno"].includes(check.type)
    ) {
      continue;
    }
    if (
      relativeFile === "scripts/security-audit.mjs" &&
      ["Construção dinâmica de URL", "Script externo"].includes(check.type)
    ) {
      continue;
    }
    for (const match of text.matchAll(check.regex)) {
      const evidence = match[0];
      const lineText = text.split(/\r?\n/)[lineNumberAt(text, match.index ?? 0) - 1] ?? "";
      if (relativeFile === "scripts/security-audit.mjs" && lineText.includes("regex:")) continue;
      if (check.allow?.(evidence)) continue;
      addFinding({
        severity: check.severity,
        type: check.type,
        file,
        line: lineNumberAt(text, match.index ?? 0),
        risk: check.risk,
        impact: check.impact,
        recommendation: check.recommendation,
        evidence,
      });
    }
  }

  if (text.includes('target="_blank"') && !text.includes('rel="noopener noreferrer"')) {
    addFinding({
      severity: "Média",
      type: "target blank sem noopener",
      file,
      line: lineNumberAt(text, text.indexOf('target="_blank"')),
      risk: "Link externo em nova aba sem proteção completa.",
      impact: "Pode permitir tabnabbing.",
      recommendation: 'Adicionar rel="noopener noreferrer".',
      evidence: 'target="_blank"',
    });
  }
}

function scanFileTypes(file) {
  const ext = path.extname(file).toLowerCase();
  if ([".pem", ".key", ".p12", ".pfx"].includes(ext)) {
    addFinding({
      severity: "Bloqueador",
      type: "Arquivo de chave",
      file,
      risk: "Arquivo de chave/certificado encontrado no projeto.",
      impact: "Pode expor credenciais criptográficas.",
      recommendation: "Remover do repositório e rotacionar o material.",
      evidence: path.basename(file),
    });
  }

  if ([".xlsx", ".xls", ".csv", ".doc", ".docx", ".pdf", ".bak", ".backup"].includes(ext)) {
    addFinding({
      severity: "Média",
      type: "Arquivo potencialmente sensível",
      file,
      risk: "Documento, planilha, PDF ou backup encontrado.",
      impact: "Pode conter dados pessoais ou internos.",
      recommendation: "Confirmar necessidade pública ou remover.",
      evidence: path.basename(file),
    });
  }
}

function inspectPublicFiles() {
  const publicDir = path.join(root, "public");
  if (!existsSync(publicDir)) return;
  const publicReviewed = reviewedFiles.filter((file) => normalizeRel(file).startsWith("public/"));
  for (const file of publicReviewed) {
    publicFiles.push(normalizeRel(file));
    const rel = `/${normalizeRel(file).replace(/^public\//, "")}`;
    const used = reviewedFiles.some((other) => {
      if (other === file) return false;
      try {
        return readFileSync(other, "utf8").includes(rel);
      } catch {
        return false;
      }
    });
    if (!used) {
      addFinding({
        severity: "Baixa",
        type: "Arquivo público possivelmente não utilizado",
        file,
        risk: "Arquivo em public não foi referenciado no código revisado.",
        impact: "Pode publicar arquivo desnecessário.",
        recommendation: "Remover se não for usado pelo site.",
        evidence: rel,
      });
    }
    inspectImageMetadata(file);
  }
}

function inspectImageMetadata(file) {
  const ext = path.extname(file).toLowerCase();
  if (![".png", ".jpg", ".jpeg", ".webp"].includes(ext)) return;
  const buffer = readFileSync(file);
  const latin = buffer.toString("latin1");
  const markers = ["eXIf", "Exif", "GPS", "tEXt", "iTXt", "zTXt", "Camera", "Make", "Model"].filter((marker) =>
    latin.includes(marker),
  );
  if (markers.length) {
    addFinding({
      severity: "Média",
      type: "Metadados de imagem possíveis",
      file,
      risk: "Marcadores de metadados foram encontrados na imagem.",
      impact: "Pode expor câmera, software, data ou localização se os metadados contiverem esses dados.",
      recommendation: "Remover metadados antes da publicação se não forem necessários.",
      evidence: markers.join(", "),
    });
  }
}

function inspectNextConfig() {
  const file = path.join(root, "next.config.ts");
  if (!existsSync(file)) {
    addFinding({
      severity: "Alta",
      type: "Configuração ausente",
      file,
      risk: "next.config.ts não encontrado.",
      impact: "Headers e ajustes de segurança podem estar ausentes.",
      recommendation: "Criar configuração com headers de segurança.",
    });
    return;
  }
  const text = readFileSync(file, "utf8");
  const required = [
    ["poweredByHeader: false", "poweredByHeader desabilitado"],
    ["productionBrowserSourceMaps: false", "source maps de produção desabilitados"],
    ["X-Content-Type-Options", "X-Content-Type-Options"],
    ["nosniff", "nosniff"],
    ["X-Frame-Options", "X-Frame-Options"],
    ["DENY", "DENY"],
    ["Referrer-Policy", "Referrer-Policy"],
    ["strict-origin-when-cross-origin", "Referrer-Policy strict-origin-when-cross-origin"],
    ["Permissions-Policy", "Permissions-Policy"],
    ["camera=(), microphone=(), geolocation=()", "bloqueio de câmera, microfone e geolocalização"],
  ];
  for (const [needle, label] of required) {
    if (!text.includes(needle)) {
      addFinding({
        severity: "Média",
        type: "Header/configuração ausente",
        file,
        risk: `${label} não confirmado no next.config.ts.`,
        impact: "Reduz defesa básica em produção.",
        recommendation: "Adicionar a configuração solicitada.",
        evidence: needle,
      });
    }
  }
  if (!/Content-Security-Policy/i.test(text)) {
    addFinding({
      severity: "Baixa",
      type: "CSP ausente",
      file,
      risk: "Content Security Policy não configurada.",
      impact: "Sem CSP, há menor mitigação contra XSS caso alguma injeção seja introduzida no futuro.",
      recommendation:
        "Planejar uma CSP testada em staging. Como alternativa segura inicial, mapear scripts/estilos/imagens usados e aplicar uma política restritiva sem quebrar o site.",
      evidence: "Content-Security-Policy",
    });
  }
}

function runCommand(name, command, args) {
  try {
    const output = execFileSync(command, args, {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 120000,
    });
    commandResults.push({ name, command: `${command} ${args.join(" ")}`, ok: true, output: output.slice(0, 5000) });
  } catch (error) {
    commandResults.push({
      name,
      command: `${command} ${args.join(" ")}`,
      ok: false,
      exitCode: error.status ?? null,
      output: `${error.stdout ?? ""}${error.stderr ?? error.message ?? ""}`.slice(0, 5000),
    });
  }
}

function inspectGit() {
  runCommand("git status", "git", ["status", "--short"]);
  const status = commandResults.find((result) => result.name === "git status");
  if (status?.ok) {
    runCommand("git ls-files", "git", ["ls-files"]);
    runCommand("git check-ignore", "git", [
      "check-ignore",
      ".env",
      ".env.local",
      "node_modules",
      ".next",
      ".vercel",
      "reports/security-audit",
    ]);
  } else {
    commandResults.push({
      name: "git ls-files",
      command: "git ls-files",
      ok: false,
      exitCode: null,
      output: "Não executado porque `git status` indicou que esta pasta não é um repositório Git inicializado.",
    });
    commandResults.push({
      name: "git check-ignore",
      command: "git check-ignore .env .env.local node_modules .next .vercel reports/security-audit",
      ok: false,
      exitCode: null,
      output: "Não executado porque `git status` indicou que esta pasta não é um repositório Git inicializado.",
    });
  }
}

function inspectNpm() {
  runCommand("npm audit completo", "cmd.exe", ["/c", "npm.cmd", "audit", "--json"]);
  runCommand("npm audit produção", "cmd.exe", ["/c", "npm.cmd", "audit", "--omit=dev", "--json"]);
  runCommand("npm audit signatures", "cmd.exe", ["/c", "npm.cmd", "audit", "signatures"]);
  runCommand("npm build", "cmd.exe", ["/c", "npm.cmd", "run", "build"]);
}

function summarizeSeverities() {
  const severities = { Bloqueador: 0, Alta: 0, Média: 0, Baixa: 0, Informativa: 0 };
  for (const finding of findings) severities[finding.severity] = (severities[finding.severity] ?? 0) + 1;
  return severities;
}

function conclusion() {
  const severities = summarizeSeverities();
  const npmBuild = commandResults.find((result) => result.name === "npm build");
  const auditCommandsOk = commandResults
    .filter((result) => result.name.startsWith("npm audit"))
    .every((result) => result.ok);
  if (severities.Bloqueador > 0 || severities.Alta > 0) return "NÃO PUBLICAR ATÉ CORRIGIR";
  if (!npmBuild?.ok || !auditCommandsOk) return "APTO COM RECOMENDAÇÕES";
  if (severities.Média > 0 || severities.Baixa > 0) return "APTO COM RECOMENDAÇÕES";
  return "APTO PARA PUBLICAÇÃO";
}

function makeMarkdown(report) {
  const rows = report.findings.length
    ? report.findings
        .map(
          (finding) =>
            `| ${finding.severity} | ${finding.type} | ${finding.file ?? "-"} | ${finding.line ?? "-"} | ${finding.risk} | ${finding.recommendation} | ${finding.evidence || "-"} |`,
        )
        .join("\n")
    : "| - | - | - | - | Nenhum dado sensível não permitido encontrado. | - | - |";

  const commands = report.commandResults
    .map(
      (result) =>
        `- ${result.ok ? "OK" : "FALHOU"}: \`${result.command}\`${result.exitCode !== undefined ? ` (código ${result.exitCode})` : ""}`,
    )
    .join("\n");

  return `# Relatório de Auditoria de Segurança

Gerado em: ${report.generatedAt}

## 1. Resumo executivo

Auditoria pré-publicação local para projeto Next.js. Nenhum deploy, commit ou envio ao GitHub foi executado.

Conclusão: **${report.conclusion}**

Resumo por severidade:

- Bloqueador: ${report.severities.Bloqueador}
- Alta: ${report.severities.Alta}
- Média: ${report.severities.Média}
- Baixa: ${report.severities.Baixa}
- Informativa: ${report.severities.Informativa}

## 2. Arquivos revisados

Total: ${report.reviewedFiles.length}

${report.reviewedFiles.map((file) => `- \`${file}\``).join("\n")}

## 3. Dados públicos intencionais identificados

${report.allowedPublicData.map((item) => `- ${item}`).join("\n")}

## 4. Dados sensíveis encontrados

${rows}

## 5. Dependências e vulnerabilidades

Comandos solicitados:

${commands || "- Nenhum comando executado."}

Se \`npm.cmd\` não estiver disponível no ambiente, os resultados de auditoria npm não foram validados e devem ser executados antes da publicação.

## 6. Configurações de segurança

- \`poweredByHeader: false\`: verificado quando presente em \`next.config.ts\`.
- \`productionBrowserSourceMaps: false\`: verificado quando presente em \`next.config.ts\`.
- Headers verificados: \`X-Content-Type-Options\`, \`X-Frame-Options\`, \`Referrer-Policy\`, \`Permissions-Policy\`.
- CSP: não foi aplicada automaticamente para evitar quebrar o site; registrada como recomendação quando ausente.

## 7. Links externos e privacidade

Links públicos previstos: LinkedIn, GitHub, Credly e Workana. Links com \`target="_blank"\` devem usar \`rel="noopener noreferrer"\`.

## 8. Arquivos que não devem ir ao GitHub

- \`.env\`, \`.env.local\` e demais \`.env*\`
- \`node_modules/\`
- \`.next/\`
- \`.vercel/\`
- \`.pnpm-store/\`
- logs, caches e arquivos locais
- \`reports/security-audit/\`
- arquivos de chave como \`.pem\`, \`.key\`, \`.p12\`, \`.pfx\`
- documentos pessoais, planilhas, PDFs e backups

## 9. Pendências para publicação

${report.pendingItems.length ? report.pendingItems.map((item) => `- ${item}`).join("\n") : "- Nenhuma pendência crítica ou alta identificada pelo script local."}

## 10. Conclusão final

**${report.conclusion}**
`;
}

walk(root);

for (const file of reviewedFiles) {
  scanFileTypes(file);
  const ext = path.extname(file).toLowerCase();
  const base = path.basename(file);
  if (textExtensions.has(ext) || base.startsWith(".env") || configNames.has(base)) {
    try {
      scanTextFile(file, readFileSync(file, "utf8"));
    } catch {
      addFinding({
        severity: "Informativa",
        type: "Arquivo não lido como texto",
        file,
        risk: "Arquivo elegível não pôde ser lido como UTF-8.",
        impact: "Pode esconder conteúdo não revisado.",
        recommendation: "Revisar manualmente.",
      });
    }
  }
}

inspectPublicFiles();
inspectNextConfig();
inspectGit();
inspectNpm();

const pendingItems = [];
if (findings.some((finding) => finding.type === "CSP ausente")) {
  pendingItems.push("Definir e testar uma Content Security Policy em ambiente de homologação.");
}
if (commandResults.some((result) => result.command.includes("npm.cmd") && !result.ok)) {
  pendingItems.push("Executar com sucesso `npm.cmd audit --json`, `npm.cmd audit --omit=dev --json`, `npm.cmd audit signatures` e `npm.cmd run build` em ambiente com npm disponível.");
}
if (commandResults.some((result) => result.name.startsWith("git ") && !result.ok)) {
  pendingItems.push("Inicializar ou validar o repositório Git antes de enviar ao GitHub.");
}

const report = {
  generatedAt: new Date().toISOString(),
  root,
  reviewedFiles: reviewedFiles.map(normalizeRel).sort(),
  publicFiles: publicFiles.sort(),
  allowedPublicData,
  findings,
  severities: summarizeSeverities(),
  commandResults,
  pendingItems,
  conclusion: conclusion(),
};

mkdirSync(reportDir, { recursive: true });
writeFileSync(path.join(reportDir, "security-audit-report.json"), JSON.stringify(report, null, 2), "utf8");
writeFileSync(path.join(reportDir, "security-audit-report.md"), makeMarkdown(report), "utf8");

console.log(JSON.stringify({
  reportDir: normalizeRel(reportDir),
  reviewedFiles: report.reviewedFiles.length,
  severities: report.severities,
  conclusion: report.conclusion,
}, null, 2));
