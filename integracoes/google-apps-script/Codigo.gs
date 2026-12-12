/**
 * Formulário de contato do site da Lobo → Planilha Google + e-mail de aviso.
 *
 * Onde fica: Planilha "Contatos do site" → Extensões → Apps Script.
 * Este arquivo é a cópia versionada no repositório
 * (integracoes/google-apps-script/Codigo.gs). Ao mudar o código, cole aqui e
 * lá, e publique uma nova versão (Implantar → Gerenciar implantações → editar
 * → Versão: Nova versão). O endereço /exec continua o mesmo.
 *
 * Quem recebe os avisos: Configurações do projeto (engrenagem) → Propriedades
 * do script → EMAIL_AVISO. Para trocar o destino, basta editar esse valor;
 * não precisa publicar de novo. Sem a propriedade, usa EMAIL_PADRAO abaixo.
 */

const EMAIL_PADRAO = 'miguellobo001@gmail.com';
const NOME_ABA = 'Contatos';
const TEMPO_MINIMO_MS = 3000; // envio mais rápido que isso é tratado como robô
const FUSO = 'America/Sao_Paulo'; // horário de Brasília

const COLUNAS = [
  'Recebido em', 'Nome', 'E-mail', 'Empresa', 'Porte', 'Desafios', 'Mensagem',
  'Página de origem', 'Status', 'Observações'
];

const LIMITES = { nome: 100, email: 120, empresa: 120, porte: 60, desafios: 600, mensagem: 1000, pagina: 200 };

/** Recebe o envio do site. */
function doPost(e) {
  try {
    const dados = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Armadilhas contra robôs: respondem "ok" sem gravar, para não dar pistas.
    if (dados.site) return responder({ ok: true });
    if (!(Number(dados.tempo) >= TEMPO_MINIMO_MS)) return responder({ ok: true });

    const contato = {
      nome: texto(dados.nome, LIMITES.nome),
      email: texto(dados.email, LIMITES.email).toLowerCase(),
      empresa: texto(dados.empresa, LIMITES.empresa),
      porte: texto(dados.porte, LIMITES.porte),
      desafios: texto([].concat(dados.desafios || []).join('; '), LIMITES.desafios),
      mensagem: texto(dados.mensagem, LIMITES.mensagem),
      pagina: texto(dados.pagina, LIMITES.pagina)
    };

    if (!contato.nome || !contato.empresa || !contato.porte || !emailValido(contato.email)) {
      return responder({ ok: false, erro: 'dados_invalidos' });
    }

    gravar(contato);
    avisar(contato);
    return responder({ ok: true });
  } catch (erro) {
    console.error(erro);
    return responder({ ok: false, erro: 'interno' });
  }
}

/** Abrir o endereço /exec no navegador mostra se o serviço está no ar. */
function doGet() {
  return responder({ ok: true, servico: 'formulario-lobo' });
}

/** Rode esta função no editor (botão Executar) para autorizar e testar. */
function testarEnvio() {
  const contato = {
    nome: 'Teste do formulário', email: EMAIL_PADRAO, empresa: 'Teste', porte: '1 a 10 pessoas',
    desafios: 'Ainda não sei por onde começar', mensagem: 'Envio de teste feito pelo editor.', pagina: 'editor'
  };
  gravar(contato);
  avisar(contato);
}

function gravar(c) {
  const trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    let aba = planilha.getSheetByName(NOME_ABA);
    if (!aba) {
      aba = planilha.insertSheet(NOME_ABA);
      aba.appendRow(COLUNAS);
      aba.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
      aba.setFrozenRows(1);
    }
    const agora = Utilities.formatDate(new Date(), FUSO, 'dd/MM/yyyy HH:mm');
    aba.appendRow([agora, c.nome, c.email, c.empresa, c.porte, c.desafios, c.mensagem, c.pagina, 'Novo', '']
      .map(protegerCelula));
  } finally {
    trava.releaseLock();
  }
}

function avisar(c) {
  const destino = PropertiesService.getScriptProperties().getProperty('EMAIL_AVISO') || EMAIL_PADRAO;
  const linhas = [
    'Novo contato pelo site da Lobo.',
    '',
    'Nome: ' + c.nome,
    'E-mail: ' + c.email,
    'Empresa: ' + c.empresa,
    'Porte: ' + c.porte,
    'Desafios: ' + (c.desafios || 'Não informado'),
    '',
    'Mensagem:',
    c.mensagem || '(sem mensagem)',
    '',
    'Responda este e-mail para falar direto com ' + c.nome + '.',
    'Planilha: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
  ];
  MailApp.sendEmail({
    to: destino,
    replyTo: c.email,
    name: 'Site Lobo Analytics',
    subject: 'Novo contato pelo site — ' + c.empresa,
    body: linhas.join('\n')
  });
}

function texto(valor, limite) {
  return String(valor == null ? '' : valor).replace(/\s+\n/g, '\n').trim().slice(0, limite);
}

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/** Impede que um texto vire fórmula na planilha (ex.: "=IMPORTXML(...)"). */
function protegerCelula(valor) {
  const v = String(valor);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function responder(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON);
}
