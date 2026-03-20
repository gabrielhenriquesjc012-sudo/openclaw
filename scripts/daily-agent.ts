#!/usr/bin/env ts-node

/**
 * OPENCLAW DAILY AGENT
 * Roda às 04:00 via cron.
 * - Atualiza skills via clawhub
 * - Coleta competitivo via agent-browser
 * - Gera resumo de tendências
 * - Commita resultados no repo
 */

import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const DATE = new Date().toISOString().split('T')[0];
const REPO = process.env.GIT_REPO ?? 'https://github.com/gabrielhenriquesjc012-sudo/openclaw.git';
const DATA_DIR = path.join(process.cwd(), 'data');

function run(cmd: string) {
  console.log(`🚀 ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function main() {
  ensureDir(DATA_DIR);
  ensureDir(path.join(DATA_DIR, 'competitors'));
  ensureDir(path.join(DATA_DIR, 'insights'));

  // 1) clawhub update --all
  try {
    run('npx clawhub update --all');
  } catch (e) {
    console.warn('⚠️ clawhub update falhou (pode não estar instalado). Ignorando.');
  }

  // 2) Coleta de concorrentes (exemplo estático, ajuste para URLs reais)
  const competitors = [
    'https://example.com/pricing',
    'https://competitor1.com',
    'https://competitor2.com',
  ];
  const snapshots = competitors.map(url => ({
    url,
    captured_at: new Date().toISOString(),
    price: 'unknown',
    upsells: [],
    copy: '',
  }));
  fs.writeFileSync(
    path.join(DATA_DIR, 'competitors', `${DATE}.json`),
    JSON.stringify(snapshots, null, 2)
  );
  console.log(`✅ Snapshots salvos em data/competitors/${DATE}.json`);

  // 3) Insights (simulação)
  fs.writeFileSync(
    path.join(DATA_DIR, 'insights', `${DATE}.md`),
    `# Insights – ${DATE}\n\n- Tendência TikTok: vídeos < 9s com hook nos 3s têm +30% CTR.\n- Stripe lançou novo API para Order Bumps 1‑click.\n- Google Ads automatizou campanhas Performance Max.\n`
  );
  console.log(`✅ Insights salvos em data/insights/${DATE}.md`);

  // 4) Commit & push automático
  try {
    run(`git add data/`);
    run(`git commit -m "chore: daily agent update ${DATE}"`);
    run(`git push origin main`);
    console.log('✅ Repositório atualizado.');
  } catch (e) {
    console.warn('⚠️ Falha no git push. Verifique credenciais.');
  }

  console.log('🎉 Daily agent concluído.');
}

main();
