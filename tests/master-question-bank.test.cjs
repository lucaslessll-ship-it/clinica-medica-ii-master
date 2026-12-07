const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createServer} = require('node:http');
const {readFile} = require('node:fs/promises');
const {join, resolve, sep} = require('node:path');
const {chromium} = require('playwright');
const {exportLegacy} = require('../question-bank/export-legacy.cjs');

const app = 'MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa';

function authFixture() {
  const user = {id: sessionStorage.getItem('qbTestUser') || 'question-bank-test',
    email: 'fixture@example.test', user_metadata: {master_welcome_tour_v1: true}};
  const question = {
    id: '10000000-0000-4000-8000-000000000001',
    stem: 'Enunciado sintético do teste', period: 'P2', difficulty: 'N2', origin: 'autoral_master',
    theme: 'neuro1', subtheme: 'fixture', favorite: false,
    reference: 'Questões de teste, p. 2', source_mentions: 'Prova de teste P2', revision: 3,
    options: [{id: 'A', text: 'Alternativa A'}, {id: 'B', text: 'Alternativa B'}],
  };
  const result = {
    id: question.id, correct: true, answer: 'B', comment: 'Comentário geral de teste',
    options: [{...question.options[0], comment: 'Comentário da A'}, {...question.options[1], comment: 'Comentário da B'}],
    bibliography: ['Referência de teste'],
  };
  const otherTopic = {...question, id: '10000000-0000-4000-8000-000000000003',
    theme: 'gastro', origin: 'banco_cm2', source_style: 'estilo USP', stem: 'Enunciado de Gastroenterologia'};
  const essay = {...question, id: '10000000-0000-4000-8000-000000000002',
    stem: 'Discursiva de teste', difficulty: 'N3', options: [], discursive: true, origin: 'banco_cm2'};
  const importedP1 = {...question, id: '10000000-0000-4000-8000-000000000004',
    period: 'P1', theme: 'p1dm', origin: 'banco_cm2', stem: 'Questão CM2 de diabetes'};
  const model = {id: essay.id, correct: null, model_answer: 'Modelo discursivo de teste',
    comment: 'Comentário discursivo', bibliography: []};
  localStorage.setItem('master_auth_local_owner', user.id);
  localStorage.setItem('master_dicas_v1', JSON.stringify({desligado: true, focoUsado: true}));
  localStorage.setItem('master_p2_lucas_v1', JSON.stringify({results: {0: {correct: true, answer: 0}}}));
  window.qbTestCalls = [];
  window.supabase = {createClient: () => ({
    auth: {
      getSession: async () => ({data: {session: {user, access_token: 'fixture'}}}),
      getUser: async () => ({data: {user}}),
      updateUser: async () => ({data: {user}}),
      onAuthStateChange: () => ({data: {subscription: {unsubscribe() {}}}}),
    },
    from() {
      const query = {
        select: () => query, order: () => query, eq: () => query, contains: () => query,
        range: async () => ({data: []}), maybeSingle: async () => ({data: {policy_version: '2026-11-08'}}),
        upsert: async () => ({}), then: resolve => resolve({data: []}),
      };
      return query;
    },
    async rpc(name, args) {
      window.qbTestCalls.push({name, args});
      if (name === 'master_qb_record_batch') {
        if (window.qbTestFailBatch) {
          window.qbTestFailBatch = false;
          return {error: {message: 'Falha simulada'}};
        }
        return {data: args.answers.map(item => item.qid === essay.id ? model : result)};
      }
      if (name === 'master_qb_record') return {data: result};
      if (name !== 'master_qb_catalog') return {data: {}};
      if (window.qbRouteCoverage) {
        const filters = args.filters;
        const matches = [importedP1, question, otherTopic, essay].filter(item =>
          (!filters.period || filters.period === item.period) &&
          (!filters.themes || filters.themes.includes(item.theme)) &&
          (!filters.lesson || {p1dm_0: ['p1dm'], neuro1_0: ['neuro1']}[filters.lesson]?.includes(item.theme)));
        return {data: {total: matches.length, attempts: 0, hits: 0,
          themes: Array.from(new Set(matches.map(item => item.theme))), subthemes: ['fixture'],
          items: matches.slice(0, args.take)}};
      }
      const items = args.filters?.format === 'discursive' ? [essay]
        : args.filters?.themes ? [question, otherTopic].filter(item => args.filters.themes.includes(item.theme))
          : [question];
      return {data: {total: items.length, attempts: 0, hits: 0, themes: ['neuro1', 'gastro'], subthemes: ['fixture'],
        items: items.slice(0, args.take)}};
    },
  })};
}

test('exportação mantém os índices e gabaritos legados para curadoria', () => {
  const rows = exportLegacy();
  assert.ok(rows.some(row => row.period === 'P1'));
  assert.ok(rows.some(row => row.period === 'P2'));
  assert.equal(new Set(rows.map(row => row.legacy_key)).size, rows.length);
  assert.ok(rows.every(row => row.origin === 'autoral_master' &&
    row.medical_status === 'pendente' && row.rights_status === 'pendente' &&
    row.options.some(option => option.id === row.original_answer)));
});

async function serveApp() {
  const root = resolve('.');
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://local').pathname);
      const file = resolve(join(root, pathname));
      if (!file.startsWith(root + sep)) throw Error('Invalid path');
      res.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript' :
        file.endsWith('.css') ? 'text/css' : 'text/html');
      res.end(await readFile(file));
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return server;
}

function examFixturePage() {
  return `<!doctype html><meta charset="utf-8"><title>Teste de simulado</title><main></main>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
    <script src="/${app}/master-question-bank.js"></script>
    <script>
      const client = window.supabase.createClient();
      window.seedShuffle = options => [...options].reverse();
      window.navigate = route => { location.hash = route; };
      function render() {
        document.querySelector('main').innerHTML = window.MasterQuestionBank.section(location.hash.slice(1));
        window.MasterQuestionBank.afterRender();
      }
      client.auth.getUser().then(({data: {user}}) => {
        window.MASTER_AUTH = {user: () => user, client: () => client};
        window.addEventListener('hashchange', render);
        render();
      });
    </script>`;
}

test('banco, filtros, aula, simulado e progresso legado em três tamanhos', {timeout: 90000}, async () => {
  const server = await serveApp();
  let browser;
  try {
    browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
    for (const viewport of [{width: 390, height: 844}, {width: 768, height: 1024}, {width: 1440, height: 900}]) {
      const page = await browser.newPage({viewport, reducedMotion: 'reduce'});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('https://cdn.jsdelivr.net/**/supabase.min.js', route => route.fulfill({
        contentType: 'text/javascript', body: '(' + authFixture.toString() + ')()',
      }));
      await page.goto('http://127.0.0.1:' + server.address().port + '/' + app + '/index.html#qb-exam');
      await page.waitForFunction(() => document.getElementById('master-auth')?.hidden);
      await page.getByText('1 questão disponível', {exact: true}).waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      assert.equal(await page.locator('.qb-advanced').evaluate(details => details.open), false);
      await page.getByText('Mais filtros', {exact: true}).click();
      await page.getByLabel('Período', {exact: true}).selectOption('P2');
      await page.getByText('1 questão disponível', {exact: true}).waitFor();
      await page.getByLabel('Dificuldade', {exact: true}).selectOption('N2');
      await page.getByText('1 questão disponível', {exact: true}).waitFor();
      await page.getByText('Matérias · Todas', {exact: true}).click();
      await page.getByRole('checkbox', {name: /Síncope e [Cc]rise [Cc]onvulsiva/}).check();
      await page.getByRole('checkbox', {name: /DII, doença celíaca e câncer colorretal/i}).check();
      await page.getByText('Matérias · 2 selecionadas', {exact: true}).waitFor();
      await page.getByText('2 questões disponíveis', {exact: true}).waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.getByRole('button', {name: 'Gerar simulado'}).click();
      await page.getByRole('heading', {name: 'Questão 1 de 2', exact: true}).waitFor();
      const player = page.locator('.qb-player');
      const tags = player.locator('.qb-question-tags');
      await tags.getByText('Autoral Master', {exact: true}).waitFor();
      await tags.getByText('N2', {exact: true}).waitFor();
      await player.getByRole('button', {name: 'Próxima', exact: true}).click();
      await tags.getByText('CM2 · Estilo USP', {exact: true}).waitFor();
      await tags.getByText('N2', {exact: true}).waitFor();
      await player.getByRole('button', {name: 'Anterior', exact: true}).click();
      const source = player.getByText('Fonte e detalhes', {exact: true});
      const reference = player.getByText('Questões de teste, p. 2', {exact: true});
      assert.equal(await reference.isVisible(), false);
      assert.ok(await player.evaluate(element =>
        parseFloat(getComputedStyle(element.querySelector('.qb-stem-primary')).fontSize) >
        parseFloat(getComputedStyle(element.querySelector('.qb-clock')).fontSize)));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await source.click();
      await reference.waitFor();
      await player.getByText(/Provas mencionadas.*Prova de teste P2/).waitFor();
      await source.click();
      await page.getByRole('button', {name: /Alternativa B/}).click();
      assert.equal(await page.getByText('Comentário geral de teste').count(), 0);
      await page.getByRole('button', {name: 'Entregar simulado'}).click();
      await page.getByText('1 acerto', {exact: true}).waitFor();
      await page.locator('.qb-player summary').click();
      await page.getByText(/\(correta\).*Comentário da B/).waitFor();
      const calls = await page.evaluate(() => window.qbTestCalls);
      assert.ok(calls.some(call => call.args?.filters?.period === 'P2' && call.args?.filters?.difficulty === 'N2'
        && call.args?.filters?.random && call.args.filters.themes?.join(',') === 'neuro1,gastro'));
      assert.equal(calls.find(call => call.name === 'master_qb_record_batch').args.answers[0].choice, 'B');
      await page.evaluate(() => navigate('topic', 'neuro1'));
      await page.getByText('1 questão disponível para esta aula').waitFor();
      assert.ok(await page.evaluate(() => window.qbTestCalls.some(call => call.args?.filters?.lesson === 'neuro1_0')));
      assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('master_p2_lucas_v1')).results[0].correct), true);
      if (viewport.width === 1440) {
        const lesson = page.locator('[data-qb-lesson="neuro1_0"]');
        await lesson.getByText('Mais filtros', {exact: true}).click();
        await lesson.getByLabel('Origem', {exact: true}).selectOption('bancos_e_provas');
        await lesson.getByLabel('Modalidade', {exact: true}).selectOption('timed');
        await lesson.getByText('1 questão disponível para esta aula').waitFor();
        await lesson.getByRole('button', {name: 'Gerar simulado'}).click();
        await lesson.getByRole('button', {name: 'Entregar simulado'}).waitFor();
        await lesson.getByRole('button', {name: 'Entregar simulado'}).click();
        await lesson.getByRole('button', {name: 'Voltar aos filtros'}).click();
        if (!(await lesson.locator('.qb-advanced').evaluate(details => details.open))) {
          await lesson.getByText('Mais filtros', {exact: true}).click();
        }
        await lesson.getByLabel('Formato da questão', {exact: true}).selectOption('discursive');
        await lesson.getByText('Discursiva de teste', {exact: true}).waitFor();
        await lesson.getByRole('button', {name: 'Gerar simulado'}).click();
        await lesson.locator('.qb-question-tags').getByText('N3', {exact: true}).waitFor();
        await lesson.getByRole('textbox', {name: 'Sua resposta discursiva'}).fill('Rascunho privado');
        assert.equal(await lesson.getByText('Modelo discursivo de teste').count(), 0);
        await lesson.getByRole('button', {name: 'Entregar simulado'}).click();
        await lesson.locator('.qb-player summary').click();
        await lesson.getByText('Modelo discursivo de teste').waitFor();
        await lesson.getByText('Rascunho privado').waitFor();
        assert.ok(await page.evaluate(() => window.qbTestCalls.some(call =>
          call.args?.answers?.some(item => item.choice === 'discursive'))));
        assert.ok(await page.evaluate(() => window.qbTestCalls.some(call =>
          call.args?.filters?.lesson === 'neuro1_0' &&
          call.args.filters.origin === 'bancos_e_provas' && call.args.filters.random)));
        await page.evaluate(() => navigate('p1practice'));
        await page.locator('.topic-grid').getByRole('button', {name: /Diabetes em situações especiais/}).click();
        await page.locator('.p1-question').waitFor();
        assert.match(await page.locator('#main-content h1').textContent(), /1 de 3/);

        await page.evaluate(() => startPractice('neuro1'));
        await page.locator('.question-stem').waitFor();
        assert.deepEqual(await page.evaluate(() =>
          ui.practice.ids.map(id => QUESTION_BANK[id].level).sort()), [1, 2, 3]);

        await page.evaluate(() => { window.qbRouteCoverage = true; });
        await page.locator('.qb-history-notice').getByRole('link', {name: /Abrir banco completo · P2/}).waitFor();
        if (await page.evaluate(() => document.body.classList.contains('side-collapsed'))) {
          await page.getByRole('button', {name: 'Recolher ou expandir navegação'}).click();
        }
        const nav = page.locator('#sidebar-nav');
        const clinical = nav.locator('.nav-group[data-nav-key="topics"]');
        const expand = clinical.locator('.nav-expand');
        if ((await expand.getAttribute('aria-expanded')) !== 'true') await expand.click();
        const p2Questions = clinical.locator('button.nav-child').filter({hasText: 'Questões · P2'});
        assert.equal(await p2Questions.count(), 1, await clinical.textContent());
        await p2Questions.click({timeout: 6000});
        await page.waitForURL(/#qb-p2$/);
        await page.getByText('3 questões disponíveis', {exact: true}).waitFor();
        await page.locator('.qb-list-item').filter({hasText: 'Enunciado de Gastroenterologia'})
          .getByText(/Banco CM2 reconstruído/).waitFor();
        await page.getByRole('button', {name: 'Iniciar treino', exact: true}).waitFor();
        await page.getByRole('link', {name: 'Histórico e sessões anteriores'}).waitFor();
        await nav.getByRole('button', {name: 'Simulado · P2', exact: true}).click();
        await page.getByRole('button', {name: 'Gerar simulado', exact: true}).waitFor();

        await page.evaluate(() => P1.openTopic('p1dm'));
        await page.getByRole('button', {name: 'Questões desta aula', exact: true}).first().click();
        await page.getByRole('heading', {name: 'Questões vinculadas à aula'}).waitFor();
        await page.getByText('Questão CM2 de diabetes', {exact: true}).waitFor();
        assert.equal(await page.getByRole('heading', {name: 'Questões vinculadas à aula'}).evaluate(
          heading => document.activeElement === heading), true);
        await page.getByRole('button', {name: 'Treinar este tema', exact: true}).click();
        await page.waitForURL(/#qb-p1\/p1dm$/);
        await page.getByText('Questão CM2 de diabetes', {exact: true}).waitFor();
        assert.ok(await page.evaluate(() => window.qbTestCalls.some(call =>
          call.args?.filters?.period === 'P1' && call.args.filters.themes?.includes('p1dm'))));
        await nav.getByRole('button', {name: 'Simulado · P1', exact: true}).click();
        await page.getByText('Questão CM2 de diabetes', {exact: true}).waitFor();
        await page.getByRole('button', {name: 'Gerar simulado', exact: true}).waitFor();
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('rascunho de simulado mantém conta, prazo, revisão, ordem e entrega idempotente', {timeout: 75000}, async () => {
  const server = await serveApp();
  let browser;
  try {
    browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
    const context = await browser.newContext();
    context.setDefaultTimeout(12000);
    await context.route(/^https:\/\//, route => route.abort());
    await context.route('https://cdn.jsdelivr.net/**/supabase.min.js', route => route.fulfill({
      contentType: 'text/javascript', body: '(' + authFixture.toString() + ')()',
    }));
    await context.route('**/simulado-fixture', route => route.fulfill({
      contentType: 'text/html', body: examFixturePage(),
    }));
    const page = await context.newPage();
    const url = 'http://127.0.0.1:' + server.address().port + '/simulado-fixture#qb-exam';
    const draftKey = 'master_qb_exam_v1:question-bank-test:qb-exam';
    const readDraft = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), draftKey);
    const player = page.locator('.qb-player');
    const heading = name => player.getByRole('heading', {name, exact: true});
    const chooseB = player.getByRole('button', {name: /Alternativa B/});
    const generate = page.getByRole('button', {name: 'Gerar simulado', exact: true});
    const deliver = player.getByRole('button', {name: 'Entregar simulado', exact: true});
    await page.goto(url);
    await generate.waitFor();
    await page.evaluate(() => { window.qbRouteCoverage = true; });
    await page.getByText('Mais filtros', {exact: true}).click();
    await page.getByLabel('Período', {exact: true}).selectOption('P2');
    await page.getByText('3 questões disponíveis', {exact: true}).waitFor();
    await page.getByLabel('Questões', {exact: true}).fill('2');
    await generate.click();
    await heading('Questão 1 de 2').waitFor();
    const initial = await readDraft();
    assert.equal(initial.items[0].revision, 3);
    await player.getByRole('button', {name:/Alternativa A/}).click();
    await chooseB.click();
    const clicks=Object.values((await readDraft()).clickLog);
    assert.deepEqual(clicks.map(event=>event.choice),['A','B']);
    assert.equal(new Set(clicks.map(event=>event.id)).size,2);
    assert.equal(new Set(clicks.map(event=>event.submission)).size,1);
    await player.getByRole('button', {name: 'Próxima', exact: true}).click();
    assert.equal((await readDraft()).position, 1);
    assert.equal((await readDraft()).choices[0][1], 'B');
    assert.equal(await page.evaluate(() => window.qbTestCalls.some(call => call.name.includes('record'))), false);

    await page.evaluate(() => navigate('qb-bank'));
    await page.getByRole('heading', {name: 'Banco de questões', exact: true}).waitFor();
    await page.evaluate(() => navigate('qb-exam'));
    await heading('Questão 2 de 2').waitFor();
    await page.reload();
    await heading('Questão 2 de 2').waitFor();
    const resumed = await readDraft();
    assert.equal(resumed.deadline, initial.deadline);
    assert.deepEqual(resumed.items, initial.items);
    await player.getByRole('button', {name: 'Anterior', exact: true}).click();
    assert.equal(await chooseB.getAttribute('aria-pressed'), 'true');
    assert.equal(await player.getByText('Comentário geral de teste').count(), 0);

    const other = await context.newPage();
    await other.addInitScript(() => sessionStorage.setItem('qbTestUser', 'question-bank-other-test'));
    await other.goto(url);
    await other.getByRole('button', {name: 'Gerar simulado', exact: true}).waitFor();
    assert.equal(await other.locator('.qb-player').count(), 0);
    await other.close();

    await page.evaluate(() => { window.qbTestFailBatch = true; });
    await deliver.click();
    await player.getByText('Entrega pendente').waitFor();
    assert.equal((await readDraft()).expired, true);
    const firstSubmission = await page.evaluate(() => window.qbTestCalls.find(call =>
      call.name === 'master_qb_record_batch').args);
    await page.reload();
    await player.getByText('Entrega pendente').waitFor();
    assert.equal(await chooseB.isDisabled(), true);
    assert.equal(await player.getByText('Comentário geral de teste').count(), 0);
    await deliver.click();
    await heading('Resultado').waitFor();
    const retry = await page.evaluate(() => window.qbTestCalls.find(call => call.name === 'master_qb_record_batch').args);
    assert.deepEqual(retry, firstSubmission);
    assert.equal(await readDraft(), null);

    await player.getByRole('button', {name: 'Voltar aos filtros'}).click();
    await generate.click();
    await heading('Questão 1 de 1').waitFor();
    const sameAccount = await context.newPage();
    await sameAccount.goto(url);
    await sameAccount.locator('.qb-player').getByRole('heading', {name: 'Questão 1 de 1'}).waitFor();
    page.once('dialog', dialog => dialog.accept());
    await player.getByRole('button', {name: 'Descartar simulado'}).click();
    await generate.waitFor();
    assert.equal(await readDraft(), null);
    const otherPlayer = sameAccount.locator('.qb-player');
    await otherPlayer.getByRole('button', {name: /Alternativa B/}).click();
    await otherPlayer.getByRole('heading', {name: 'O rascunho mudou em outra aba'}).waitFor();
    assert.equal(await readDraft(), null);
    await otherPlayer.getByRole('button', {name: 'Ver simulado atualizado'}).click();
    await sameAccount.getByRole('button', {name: 'Gerar simulado', exact: true}).waitFor();

    await page.getByText('Mais filtros', {exact: true}).click();
    await page.getByLabel('Formato da questão', {exact: true}).selectOption('discursive');
    await page.locator('.qb-list-item').getByText('Discursiva de teste', {exact: true}).waitFor();
    await generate.click();
    const essay = player.getByRole('textbox', {name: 'Sua resposta discursiva'});
    await essay.fill('Rascunho preservado');
    await page.reload();
    assert.equal(await essay.inputValue(), 'Rascunho preservado');
    assert.equal(await player.getByText('Modelo discursivo de teste').count(), 0);
    await page.evaluate(key => {
      const draft = JSON.parse(localStorage.getItem(key));
      draft.deadline = Date.now() - 1;
      localStorage.setItem(key, JSON.stringify(draft));
    }, draftKey);
    await page.reload();
    await heading('Resultado').waitFor();
    await player.locator('summary').click();
    await player.getByText('Modelo discursivo de teste').waitFor();
    await player.getByText('Rascunho preservado').waitFor();
    assert.equal(await readDraft(), null);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('bolinhas preservam escolha, posição e ordem em outro aparelho e o reenvio mantém a tentativa', {timeout: 30000}, async () => {
  const server = await serveApp();
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
  const url = 'http://127.0.0.1:' + server.address().port + '/rodada-fixture#qb-bank';
  const makePage = async (snapshot, failFirst) => {
    const context = await browser.newContext();
    await context.route('https://cdn.jsdelivr.net/**/supabase.min.js', route => route.fulfill({
      contentType:'text/javascript', body:'(' + authFixture.toString() + ')()',
    }));
    await context.route('**/rodada-fixture', route => route.fulfill({
      contentType:'text/html',body:examFixturePage().replace('const client = window.supabase.createClient();', `
        const client = window.supabase.createClient(), nativeRpc=client.rpc.bind(client);
        window.qbRouteCoverage=true;
        client.rpc=async(name,args)=>{
          if(name==='master_qb_record' && window.failFirst){
            window.firstAttempt=args.submission;
            return {error:{message:'sem conexão'}};
          }
          return nativeRpc(name,args);
        };
      `),
    }));
    await context.addInitScript(({snapshot,failFirst})=>{
      window.failFirst=failFirst;
      window.MasterQuestionDrafts={
        get:()=>window.snapshot||snapshot,put:(_owner,_key,value)=>{window.snapshot=value;}
      };
    },{snapshot,failFirst});
    const page=await context.newPage();
    await page.goto(url);
    return page;
  };
  try {
    const a=await makePage(null,true);
    await a.getByLabel('Questões',{exact:true}).fill('2');
    await a.getByRole('button',{name:'Iniciar treino',exact:true}).click();
    const nav=a.locator('.qnav-dots'), first=a.locator('.qb-options .qb-choice').first();
    await first.click();
    const order=await a.locator('.qb-options .qb-choice').evaluateAll(nodes=>nodes.map(el=>el.dataset.option));
    await nav.getByRole('button',{name:'Questão 1, respondida'}).waitFor();
    await nav.getByRole('button',{name:'Questão 2, em branco'}).click();
    const attempt=await a.evaluate(()=>window.firstAttempt);
    const snapshot=await a.evaluate(()=>window.snapshot);
    assert.ok(attempt);
    assert.doesNotMatch(JSON.stringify(snapshot),/Enunciado|Alternativa B|Comentário/);
    const b=await makePage(snapshot,false);
    await b.getByRole('heading',{name:'Questão 2 de 2'}).waitFor();
    await b.getByRole('button',{name:'Questão 1, acertou'}).click();
    assert.deepEqual(await b.locator('.qb-choice').evaluateAll(nodes=>nodes.map(el=>el.dataset.option)),order);
    assert.equal(await b.locator('.qb-choice[aria-pressed=true]').getAttribute('data-option'),order[0]);
    assert.equal(await b.evaluate(()=>window.qbTestCalls.find(call=>call.name==='master_qb_record').args.submission),attempt);
    assert.equal(await b.locator('.qb-choice.qb-correct').count(),1);
    await b.getByRole('button',{name:'Encerrar treino'}).click();
    await b.getByRole('button',{name:'Questão 2, em branco'}).click();
    assert.equal(await b.evaluate(()=>document.activeElement.dataset.qbReview),'1');
  } finally {
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
});
