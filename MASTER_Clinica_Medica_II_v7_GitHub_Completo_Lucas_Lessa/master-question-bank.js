(() => {
  'use strict';

  const routes = {
    'qb-bank': 'Banco de questões',
    'qb-exam': 'Simulados personalizados',
    'qb-p2': 'Questões · P2',
    'qb-p2-exam': 'Simulado · P2',
    'qb-p1': 'Questões · P1',
    'qb-p1-exam': 'Simulado · P1',
    'qb-errors': 'Revisão dos erros',
    'qb-favorites': 'Favoritos',
    'qb-stats': 'Estatísticas de desempenho',
  };
  const periods = {'qb-p1': 'P1', 'qb-p1-exam': 'P1', 'qb-p2': 'P2', 'qb-p2-exam': 'P2'};
  const historical = {'qb-p1': 'p1practice', 'qb-p1-exam': 'p1exam', 'qb-p2': 'practice', 'qb-p2-exam': 'exam'};
  const profiles = {
    fixacao: 'Fixação', estilo_fmp: 'Estilo FMP', estilo_residencia: 'Estilo residência',
    raciocinio_clinico: 'Raciocínio clínico', diagnostico_diferencial: 'Diagnóstico diferencial',
    interpretacao_exames: 'Interpretação de exames', farmacologia: 'Farmacologia',
    conduta_terapeutica: 'Conduta terapêutica',
  };
  const origins = {
    banco_cm2: 'Banco CM2 reconstruído',
    fmp_oswaldo: 'FMP / Oswaldo — prova real', sao_paulo: 'Provas de São Paulo', enamed: 'ENAMED',
    enare: 'ENARE', outras_residencias: 'Outras provas de residência', autoral_master: 'Autoral Master',
  };
  const modes = {
    practice: 'Treino comentado', timed: 'Simulado cronometrado', focus: 'Super Foco',
    due: 'Revisão espaçada', wrong: 'Revisão de questões erradas', fmp: 'Simulado estilo FMP',
    residency: 'Simulado estilo residência',
  };
  const pageSize = 12;
  const examStoragePrefix = 'master_qb_exam_v1:';
  let session;
  let ticker;
  let basket;
  let activeOwner;

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function button(text, action) {
    const element = node('button', text, 'btn');
    element.type = 'button';
    element.addEventListener('click', action);
    return element;
  }

  async function rpc(name, parameters, owner = activeOwner) {
    const auth = window.MASTER_AUTH;
    if (!auth?.user() || auth.user().id !== owner) throw new Error('Entre com sua conta para acessar o banco.');
    const {data, error} = await auth.client().rpc('master_qb_' + name, parameters);
    if (auth.user()?.id !== owner) throw new Error('A sessão da conta mudou.');
    if (error) throw new Error('Banco indisponível. Tente novamente.');
    return data;
  }

  function catalog(filters, take = pageSize, skip = 0) {
    return rpc('catalog', {filters, take, skip});
  }

  function topicForRoute(route, value) {
    if (!value) return '';
    const period = periods[route];
    const topics = period === 'P1' ? window.MASTER_P1_DATA?.topics : window.MASTER_DATA?.topics;
    return period && (topics?.some(topic => topic.id === value) || (period === 'P2' && value === 'pocus'))
      ? value : '';
  }

  function section(route, lesson, topic) {
    const element = node('section', undefined, 'card pad master-qb');
    element.dataset.qbRoute = route;
    if (lesson) {
      element.dataset.qbLesson = lesson;
      element.id = 'questoes-da-aula';
    }
    if (topicForRoute(route, topic)) element.dataset.qbTopic = topic;
    const heading = node(lesson ? 'h2' : 'h1', lesson ? 'Questões vinculadas à aula' : routes[route]);
    if (lesson) heading.tabIndex = -1;
    element.append(heading);
    return element.outerHTML;
  }

  function jumpToLesson() {
    const section = document.getElementById('questoes-da-aula');
    section?.scrollIntoView({block: 'start'});
    section?.querySelector('h2')?.focus({preventScroll: true});
  }

  function previousLink(route) {
    if (!historical[route]) return null;
    const link = node('a', 'Histórico e sessões anteriores', 'btn ghost');
    link.href = '#' + historical[route];
    return link;
  }

  function updatedLink(route) {
    const entry = Object.keys(historical).find(key => historical[key] === route);
    if (!entry) return '';
    const banner = node('div', undefined, 'card pad qb-history-notice');
    const destination = entry.endsWith('-exam') ? 'Abrir simulados' : 'Abrir banco completo';
    const link = node('a', destination + ' · ' + periods[entry], 'btn primary');
    link.href = '#' + entry;
    banner.append(node('p', 'Histórico e sessões do treino anterior'), link);
    return banner.outerHTML;
  }

  function field(form, key, title, values, initial = '', any = true) {
    const label = node('label', title);
    const input = node(values ? 'select' : 'input');
    input.name = key;
    input.setAttribute('aria-label', title);
    if (values) {
      if (any) input.append(new Option('Qualquer', ''));
      for (const [value, label] of Object.entries(values)) input.append(new Option(label, value));
    }
    input.value = initial;
    label.append(input);
    form.append(label);
    return input;
  }

  function filterSet(form) {
    const filters = Object.fromEntries(Array.from(new FormData(form)).filter(([, value]) => value));
    const mode = filters.mode;
    delete filters.mode;
    delete filters.quantity;
    if (mode === 'due') filters.status = 'due';
    if (mode === 'wrong' || mode === 'focus') filters.performance = mode;
    if (mode === 'fmp') filters.profile = 'estilo_fmp';
    if (mode === 'residency') filters.profile = 'estilo_residencia';
    return filters;
  }

  function scoreText(hits) {
    return hits + (hits === 1 ? ' acerto' : ' acertos');
  }

  function questionTitle(question) {
    return [question.period, question.subtheme || question.theme, question.difficulty,
      question.source_level, origins[question.origin], question.source_style].filter(Boolean).join(' · ');
  }

  function questionTags(question) {
    const tags = node('div', undefined, 'qb-question-tags');
    const style = question.origin === 'banco_cm2' && question.source_style?.match(/\b(USP|UNICAMP|FMP)\b/i)?.[1];
    const origin = style ? 'CM2 · Estilo ' + style.toUpperCase() : origins[question.origin];
    if (origin) tags.append(node('span', origin, 'qb-question-tag'));
    if (question.difficulty) {
      tags.append(node('span', question.difficulty, 'qb-question-tag qb-level-tag'));
    }
    return tags;
  }

  function addProvenance(parent, question, includeMetadata = false) {
    if (!includeMetadata && !question.reference && !question.source_mentions) return;
    const source = node('details', undefined, 'qb-source');
    source.append(node('summary', 'Fonte e detalhes'));
    if (includeMetadata) source.append(node('p', questionTitle(question)));
    if (question.reference) source.append(node('p', question.reference));
    if (question.source_mentions) {
      source.append(node('p', 'Provas mencionadas para o tema no PDF — ' + question.source_mentions));
    }
    parent.append(source);
  }

  function feedback(result, options, draft) {
    const block = node('div', undefined, 'qb-feedback');
    block.setAttribute('role', 'status');
    if (result.model_answer) {
      if (draft) block.append(node('strong', 'Sua resposta'), node('p', draft, 'qb-stem'));
      block.append(node('strong', 'Resposta-modelo · autocorreção'), node('p', result.model_answer));
    } else {
      block.append(node('strong', result.correct ? 'Resposta correta' : 'Resposta incorreta'));
    }
    block.append(node('p', result.comment));
    for (const [index, option] of options.entries()) {
      const explanation = result.options.find(item => item.id === option.id);
      const mark = result.answer === option.id ? ' (correta)' : '';
      if (mark || explanation?.comment) block.append(node('p',
        String.fromCharCode(65 + index) + mark + '. ' + (explanation?.comment || option.text)));
    }
    if (result.bibliography.length) block.append(node('p', 'Referências — ' + result.bibliography.join(' · ')));
    return block;
  }

  function examStorageKey(owner, key) {
    return examStoragePrefix + encodeURIComponent(owner) + ':' + encodeURIComponent(key);
  }

  function examQuestion(item) {
    const {id, stem, period, theme, subtheme, origin, difficulty, reference, source_level,
      source_style, source_mentions, discursive, revision, version} = item;
    return {id, stem, period, theme, subtheme, origin, difficulty, reference, source_level,
      source_style, source_mentions, discursive, revision, version,
      options: item.options.map(({id, text}) => ({id, text}))};
  }

  function readExam(owner, key) {
    let raw = null;
    try {
      raw = localStorage.getItem(examStorageKey(owner, key));
      const draft = JSON.parse(raw);
      if (!draft?.items?.length || draft.items.length > 100 || !Number.isFinite(draft.deadline) ||
        !Number.isInteger(draft.position) || draft.position < 0 || draft.position >= draft.items.length) return {raw};
      const items = draft.items.map(examQuestion);
      const submissions = new Map(draft.submissions);
      if (!items.every(item => typeof item.id === 'string' && typeof item.stem === 'string' &&
        typeof submissions.get(item.id) === 'string')) return {raw};
      const choices = new Map(draft.choices), drafts = new Map(draft.drafts);
      const marks = {...draft.marks};
      for (const id of new Set([...choices.keys(), ...drafts.keys()])) {
        marks[id] ||= {at:draft.updatedAt || 0, choice:choices.get(id), draft:drafts.get(id), submission:submissions.get(id)};
      }
      return {raw, value: {owner, key, saved: raw, timed: draft.timed !== false, items, submissions,
        id: draft.id, startedAt: draft.startedAt, updatedAt: draft.updatedAt, marks, clickLog: draft.clickLog || {},
        deadline: draft.deadline, position: draft.position, expired: draft.expired === true,
        choices, drafts, results: new Map(draft.results)}};
    } catch {
      return {raw};
    }
  }

  // Só IDs, ordem das alternativas e as respostas do aluno seguem para o progresso da conta.
  function summaryDraft(state, closed) {
    const {id, startedAt, updatedAt, timed, deadline, position, expired, marks} = state;
    if (closed) return {id, startedAt, updatedAt, closed: true};
    return {id, startedAt, updatedAt, timed, deadline, position, expired, marks,
      items: state.items.map(item => ({id: item.id, theme: item.theme, revision: item.revision, version: item.version, options: item.options.map(o => o.id)})),
      submissions: Array.from(state.submissions)};
  }

  function rememberMark(state, id, recordClick = false) {
    state.marks[id] = {at: Date.now(), choice: state.choices.get(id), draft: state.drafts.get(id),
      submission: state.submissions.get(id)};
    if (recordClick) {
      const event = {id:crypto.randomUUID(),qid:id,choice:state.choices.get(id),at:Date.now(),submission:state.submissions.get(id)};
      (state.clickLog??={})[event.id] = event;
      state.clickEvent = event;
    }
  }

  // Carrega enunciados do catálogo autenticado apenas quando o aparelho não os tem em cache.
  async function restoreQuestions(remote, local, owner) {
    const found = new Map((local?.items || []).map(item => [item.id, item]));
    const missing = remote.items.filter(item => !found.has(item.id));
    if (missing.length) {
      const themes = [...new Set(missing.map(item => item.theme).filter(Boolean))];
      const needed = new Set(missing.map(item => item.id));
      for (let skip = 0; needed.size; skip += 100) {
        const page = await rpc('catalog', {filters: themes.length ? {themes} : {}, take: 100, skip}, owner);
        for (const item of page.items) if (needed.delete(item.id)) found.set(item.id, examQuestion(item));
        if (!page.items.length || skip + page.items.length >= page.total) break;
      }
    }
    return remote.items.map(summary => {
      const item = found.get(summary.id);
      if (!item) throw new Error('Uma questão desta sessão está indisponível no catálogo.');
      if (['revision','version'].some(key => summary[key] != null && summary[key] !== item[key])) throw new Error('A versão desta questão foi atualizada.');
      const options = summary.options.map(id => item.options.find(option => option.id === id));
      if (options.some(option => !option) || options.length !== item.options.length) throw new Error('As alternativas desta questão foram atualizadas.');
      return {...item, options};
    });
  }

  function applyRemote(state, remote) {
    state.marks = {...remote.marks};
    state.position = remote.position;
    state.updatedAt = remote.updatedAt;
    state.expired = remote.expired;
    state.submissions = new Map(remote.submissions);
    for (const [id, mark] of Object.entries(state.marks)) {
      if (mark.choice == null) state.choices.delete(id);
      else state.choices.set(id, mark.choice);
      if (mark.draft !== undefined) state.drafts.set(id, mark.draft);
    }
  }

  function writeExam(state, remove = false, publish = true) {
    const key = examStorageKey(state.owner, state.key);
    try {
      // A stale tab must not overwrite a newer draft or restore a discarded one.
      if (localStorage.getItem(key) !== state.saved) return false;
      state.id ||= crypto.randomUUID();
      state.startedAt ||= Date.now();
      if (publish) state.updatedAt = Date.now();
      state.marks ||= {};
      if (remove) {
        localStorage.removeItem(key);
        state.saved = null;
      } else {
        const {items, deadline, position, expired, choices, drafts, submissions} = state;
        const snapshot = JSON.stringify({id: state.id, startedAt: state.startedAt, updatedAt: state.updatedAt,
          timed: state.timed, marks: state.marks, clickLog: state.clickLog || {}, results: Array.from(state.results), items, deadline, position, expired,
          choices: Array.from(choices), drafts: Array.from(drafts), submissions: Array.from(submissions)});
        localStorage.setItem(key, snapshot);
        state.saved = snapshot;
      }
      if (publish) window.MasterQuestionDrafts?.put(state.owner, state.key, summaryDraft(state, remove), state.clickEvent);
      state.clickEvent = null;
      state.storageUnavailable = false;
    } catch {
      state.storageUnavailable = true;
    }
    return true;
  }

  function player(parent, state, onExit, onReload) {
    clearInterval(ticker);
    let playerTicker;
    const holder = node('section', undefined, 'qb-player');
    parent.replaceChildren(holder);
    const status = node('span', undefined, 'qb-clock');
    const error = node('p');
    error.setAttribute('role', 'alert');
    const storageStatus = node('p');
    storageStatus.setAttribute('role', 'status');

    function showStorageStatus() {
      storageStatus.textContent = '';
      storageStatus.hidden = true;
    }

    function persist(remove = false) {
      if (!writeExam(state, remove)) {
        state.outdated = true;
        clearInterval(playerTicker);
        show();
        return false;
      }
      showStorageStatus();
      return true;
    }

    function numbers() {
      const nav = node('nav', undefined, 'qnav-dots');
      nav.setAttribute('aria-label', 'Ir para a questão');
      state.items.forEach((item, index) => {
        const result = state.results.get(item.id);
        const answered = state.choices.has(item.id);
        const grade = result?.correct === true ? 'certa' : result?.correct === false && !item.discursive ? 'errada' : answered ? 'respondida' : '';
        const dot = button(String(index + 1), () => {
          if (!state.finished) return move(index - state.position);
          const item = holder.querySelector('[data-qb-review="' + index + '"]');
          if (item.tagName === 'DETAILS') item.open = true;
          item.focus();
        });
        dot.className = 'qnav-dot ' + grade;
        if (!state.finished && index === state.position) {
          dot.classList.add('atual');
          dot.setAttribute('aria-current', 'step');
        }
        const label = {certa: 'acertou', errada: 'errou', respondida: 'respondida'}[grade] || 'em branco';
        dot.setAttribute('aria-label', 'Questão ' + (index + 1) + ', ' + label);
        nav.append(dot);
      });
      return nav;
    }

    function refreshNumbers() {holder.querySelector('.qnav-dots')?.replaceWith(numbers());}

    function show() {
      if (!holder.isConnected) return;
      const question = state.items[state.position];
      holder.replaceChildren();
      if (state.finished) {
        holder.append(node('h2', 'Resultado'), node('p', state.results.size + ' respondidas de ' + state.items.length),
          node('p', scoreText(Array.from(state.results.values()).filter(result => result.correct).length)));
        holder.append(numbers());
        for (const [index, item] of state.items.entries()) {
          const result = state.results.get(item.id);
          const detail = node(result ? 'details' : 'section');
          detail.tabIndex = -1;
          detail.dataset.qbReview = String(index);
          if (result) detail.append(node('summary', item.stem), feedback(result, item.options, state.drafts.get(item.id)));
          else detail.append(node('strong', item.stem), node('p', 'Em branco'));
          holder.append(detail);
        }
        holder.append(button('Voltar aos filtros', onExit));
        return;
      }
      if (state.outdated) {
        const heading = node('h2', 'O rascunho mudou em outra aba');
        heading.tabIndex = -1;
        holder.append(heading, button('Ver simulado atualizado', onReload));
        heading.focus();
        return;
      }
      const progress = node('div', undefined, 'qb-progress');
      progress.append(node('h2', 'Questão ' + (state.position + 1) + ' de ' + state.items.length));
      if (state.timed) {
        if (state.expired) status.textContent = state.busy ? 'Enviando simulado…' : 'Entrega pendente';
        progress.append(status);
      }
      holder.append(progress, numbers(), questionTags(question), node('p', question.stem, 'qb-stem qb-stem-primary'));
      const answers = node('div', undefined, 'qb-options');
      for (const [index, option] of question.options.entries()) {
        const choice = button(undefined, () => answer(question, option));
        choice.classList.add('qb-choice');
        choice.dataset.option = option.id;
        choice.append(node('span', String.fromCharCode(65 + index) + '.', 'qb-choice-letter'),
          node('span', option.text));
        choice.setAttribute('aria-pressed', String(state.choices.get(question.id) === option.id));
        const result = state.results.get(question.id);
        if (result?.answer === option.id) choice.classList.add('qb-correct');
        else if (result && state.choices.get(question.id) === option.id) choice.classList.add('qb-incorrect');
        const pending = !state.timed && state.choices.has(question.id);
        choice.disabled = state.busy || state.pending?.has(question.id) || !!result || state.expired ||
          (pending && state.choices.get(question.id) !== option.id);
        answers.append(choice);
      }
      if (question.discursive && !state.results.has(question.id)) {
        const draft = node('textarea');
        draft.setAttribute('aria-label', 'Sua resposta discursiva');
        draft.rows = 6;
        draft.value = state.drafts.get(question.id) || '';
        draft.disabled = state.busy || state.pending?.has(question.id) || state.expired;
        draft.addEventListener('input', () => {
          if (state.expired || (state.timed && Date.now() >= state.deadline)) return;
          state.drafts.set(question.id, draft.value);
          if (state.timed) {
            if (draft.value.trim()) state.choices.set(question.id, 'discursive');
            else state.choices.delete(question.id);
          }
          rememberMark(state, question.id);
          persist();
          refreshNumbers();
        });
        answers.append(draft);
        if (!state.timed) {
          const reveal = button('Comparar com a resposta-modelo', () => answer(question, {id: 'discursive'}));
          reveal.disabled = state.busy || state.pending?.has(question.id) || state.expired;
          answers.append(reveal);
        }
      }
      error.textContent = state.error || '';
      holder.append(answers, error);
      if (state.results.has(question.id)) holder.append(feedback(state.results.get(question.id), question.options, state.drafts.get(question.id)));
      const controls = node('div', undefined, 'qb-actions');
      if (state.position > 0) controls.append(button('Anterior', () => move(-1)));
      if (state.position + 1 < state.items.length) {
        const next = button('Próxima', () => move(1));
        controls.append(next);
      }
      const finish = button(state.timed ? 'Entregar simulado' : 'Encerrar treino', submit);
      finish.disabled = state.busy || !!state.pending?.size || (!state.timed && state.choices.size > state.results.size);
      controls.append(finish);
      if (state.timed && !state.expired) {
        controls.append(button('Descartar simulado', () => {
          if (!window.confirm('Descartar o simulado e as respostas deste rascunho?')) return;
          if (!persist(true)) return;
          if (state.storageUnavailable && state.saved !== null) {
            storageStatus.textContent = 'Não foi possível descartar o rascunho. Tente novamente.';
            storageStatus.hidden = false;
            return;
          }
          clearInterval(playerTicker);
          onExit();
        }));
      }
      holder.append(controls);
      if (state.timed) holder.append(storageStatus);
      addProvenance(holder, question, true);
    }

    function move(step) {
      state.position += step;
      if (!state.expired && !persist()) return;
      show();
      holder.querySelector('h2').tabIndex = -1;
      holder.querySelector('h2').focus();
    }

    function payload(question, choice) {
      const submission = state.submissions.get(question.id) || crypto.randomUUID();
      state.submissions.set(question.id, submission);
      return {qid: question.id, choice, submission};
    }

    function finishRequest() {
      state.busy = false;
      const render = state.render || show;
      state.render = null;
      render();
    }

    async function answer(question, option) {
      if (state.busy || state.pending?.has(question.id) || state.results.has(question.id) || state.expired || state.outdated) return;
      if (state.timed) {
        if (Date.now() >= state.deadline) {
          await submit();
          return;
        }
        state.choices.set(question.id, option.id);
        rememberMark(state, question.id, true);
        if (!persist()) return;
        refreshNumbers();
        for (const element of holder.querySelectorAll('[data-option]')) {
          element.setAttribute('aria-pressed', String(element.dataset.option === option.id));
        }
        return;
      }
      state.pending ??= new Set();
      state.pending.add(question.id);
      const retry = state.choices.get(question.id) === option.id;
      state.choices.set(question.id, option.id);
      const attempt = payload(question, option.id);
      if (!retry) {
        rememberMark(state, question.id, !question.discursive);
        if (!persist()) {state.pending.delete(question.id);return;}
      }
      state.error = '';
      show();
      try {
        const result = await rpc('record', attempt, state.owner);
        state.results.set(question.id, result);
        state.retryDelay = 0;
        // O servidor já registrou a nota. O cache local guarda o comentário para a próxima visita.
        writeExam(state, false, false);
      } catch {
        // Um clique já salvo pode ser reenviado com o mesmo identificador após falha de rede.
        clearTimeout(state.retryTimer);
        state.retryDelay = Math.min((state.retryDelay || 1000) * 2, 60_000);
        state.retryTimer = setTimeout(() => state.retryOnline?.(), state.retryDelay);
      } finally {
        state.pending.delete(question.id);
        (state.render || show)();
        if (state.results.has(question.id)) queueMicrotask(() => state.retryOnline?.());
      }
    }

    function resumePending() {
      if (!holder.isConnected || state.timed || state.finished || state.outdated || !navigator.onLine) return;
      for (const item of state.items) {
        if (state.pending?.size >= 2) break;
        const choice = state.choices.get(item.id);
        if (choice != null && !state.results.has(item.id) && !state.pending?.has(item.id)) void answer(item, {id: choice});
      }
    }

    async function submit() {
      if (state.busy || state.finished || state.outdated) return;
      clearInterval(playerTicker);
      state.expired = true;
      if (state.timed && !persist()) return;
      state.busy = true;
      state.error = '';
      show();
      try {
        const answers = state.timed ? state.items.filter(item => state.choices.has(item.id))
          .map(item => payload(item, state.choices.get(item.id))) : [];
        if (answers.length) {
          const results = await rpc('record_batch', {answers}, state.owner);
          for (const result of results) state.results.set(result.id, result);
        }
        state.finished = true;
        writeExam(state, true);
      } catch (failure) {
        state.error = failure.message + ' Use Entregar simulado para reenviar.';
      } finally {
        finishRequest();
      }
    }

    function tick() {
      if (!holder.isConnected || state.finished || state.expired || state.outdated) {
        clearInterval(playerTicker);
        return;
      }
      const seconds = Math.ceil(Math.max(0, state.deadline - Date.now()) / 1000);
      status.textContent = 'Tempo restante ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
      if (!seconds) void submit();
    }
    if (state.timed && state.expired && !state.finished && !state.busy && !state.error) {
      state.error = 'Use Entregar simulado para reenviar.';
    }
    showStorageStatus();
    state.render = show;
    state.retryOnline = resumePending;
    show();
    resumePending();
    if (state.timed && !state.expired && !state.finished && !state.outdated) {
      ticker = playerTicker = setInterval(tick, 1000);
      tick();
    }
  }

  function isTimed(mode) {
    return ['timed', 'fmp', 'residency'].includes(mode);
  }

  function createSession(items, mode, key) {
    const timed = isTimed(mode);
    const questions = items.map(examQuestion);
    return {
      items: questions.map(item => ({...item, options: seedShuffle(item.options)})),
      owner: activeOwner, key, timed, deadline: Date.now() + items.length * 120_000, position: 0,
      choices: new Map(), results: new Map(), drafts: new Map(),
      id: crypto.randomUUID(), startedAt: Date.now(), marks: {},
      submissions: new Map(items.map(item => [item.id, crypto.randomUUID()])),
    };
  }

  function catalogScreen(root, route) {
    const lesson = root.dataset.qbLesson;
    const period = periods[route];
    const entryTopic = root.dataset.qbTopic;
    const scope = lesson ? {lesson, legacy_topic: lesson.split('_')[0]} : period ? {period} : {};
    const key = [route, lesson, entryTopic].filter(Boolean).join(':');
    if (basket?.key !== key) basket = {key};
    const state = basket;
    const form = node('form', undefined, 'qb-filters');
    const pane = node('div');
    const count = node('p');
    count.setAttribute('role', 'status');
    const listing = node('div', undefined, 'qb-list');
    const initial = state.values || {};
    const selectedTopics = new Set(state.topics || (entryTopic ? [entryTopic] : []));
    const topics = node('details', undefined, 'qb-disclosure qb-topic-picker');
    const topicSummary = node('summary', 'Matérias · Todas');
    const topicList = node('div', undefined, 'qb-topic-list');
    const clearTopics = button('Usar todas as matérias', () => {
      selectedTopics.clear();
      for (const input of topicList.querySelectorAll('input')) input.checked = false;
      refreshSelection();
    });
    clearTopics.classList.add('ghost');
    topics.append(topicSummary, topicList, clearTopics);
    if (!lesson) form.append(topics);

    const essentials = node('div', undefined, 'qb-essentials');
    const examRoute = route.endsWith('-exam');
    const catalogModes = lesson ? modes : Object.fromEntries(Object.entries(modes)
      .filter(([name]) => isTimed(name) === examRoute));
    const mode = field(essentials, 'mode', 'Modalidade', catalogModes,
      initial.mode || (examRoute ? 'timed' : 'practice'), false);
    const quantity = field(essentials, 'quantity', 'Questões', null, initial.quantity || '20');
    Object.assign(quantity, {type: 'number', min: 1, max: 100, required: true});
    form.append(essentials);

    const advanced = node('details', undefined, 'qb-disclosure qb-advanced');
    const advancedFields = node('div', undefined, 'qb-advanced-grid');
    advanced.append(node('summary', 'Mais filtros'), advancedFields);
    if (!period && !lesson) field(advancedFields, 'period', 'Período', {P1: 'P1', P2: 'P2'}, initial.period);
    const subthemes = field(advancedFields, 'subtheme', 'Subtema', {}, initial.subtheme);
    field(advancedFields, 'format', 'Formato da questão', {objective: 'Objetiva', discursive: 'Discursiva'}, initial.format);
    field(advancedFields, 'origin', 'Origem', {bancos_e_provas: 'Bancos e provas', ...origins}, initial.origin);
    field(advancedFields, 'difficulty', 'Dificuldade', {N1: 'N1', N2: 'N2', N3: 'N3'}, initial.difficulty);
    const profile = field(advancedFields, 'profile', 'Perfil pedagógico', profiles, initial.profile);
    const performance = field(advancedFields, 'performance', 'Desempenho',
      {wrong: 'Erros', correct: 'Acertos'}, initial.performance || (route === 'qb-errors' ? 'wrong' : ''));
    const situation = field(advancedFields, 'status', 'Situação',
      {favorites: 'Favoritas', new: 'Não respondidas', due: 'Revisão vencida'},
      initial.status || (route === 'qb-favorites' ? 'favorites' : ''));
    const start = node('button', undefined, 'btn primary');
    start.type = 'submit';
    count.className = 'qb-count';
    const launch = node('div', undefined, 'qb-launch');
    launch.append(count, start);
    form.append(advanced, launch);
    pane.append(form);
    const previous = previousLink(route);
    if (previous) pane.append(previous);
    pane.append(listing);
    root.append(pane);
    const content = node('div');
    root.append(content);
    let offset = state.offset || 0;
    let generation = 0;
    let total = 0;

    function exit() {
      session = null;
      content.replaceChildren();
      pane.hidden = false;
      void load(generation ? undefined : initial);
    }

    function open(value) {
      session = {key, value};
      pane.hidden = true;
      player(content, value, exit, () => {
        const latest = readExam(value.owner, key).value;
        if (latest) open(latest);
        else exit();
      });
    }

    function begin(items, selectedMode) {
      const value = createSession(items, selectedMode, key);
      const saved = readExam(value.owner, key);
      if (saved.value) return open(saved.value);
      value.saved = saved.raw;
      value.outdated = !writeExam(value);
      open(value);
    }

    function listItem(item) {
      const article = node('article', undefined, 'qb-list-item');
      article.append(node('p', item.stem, 'qb-stem qb-list-stem'),
        node('p', questionTitle(item), 'qb-list-meta'));
      article.append(button('Treinar questão', () => begin([item], 'practice')));
      const favorite = button(item.favorite ? 'Remover dos favoritos' : 'Favoritar', async () => {
        favorite.disabled = true;
        try {
          await rpc('record', {qid: item.id, favorite_value: !item.favorite});
          if (root.isConnected) await load();
        } catch (failure) {
          count.textContent = failure.message;
          favorite.disabled = false;
        }
      });
      favorite.setAttribute('aria-pressed', String(item.favorite));
      article.append(favorite);
      addProvenance(article, item);
      return article;
    }

    function activeFilters() {
      const themes = Array.from(selectedTopics);
      return {...filterSet(form), ...scope, ...(themes.length ? {themes} : {})};
    }

    function topicLabel(id) {
      const topic = [...(window.MASTER_DATA?.topics || []), ...(window.MASTER_P1_DATA?.topics || [])]
        .find(item => item.id === id);
      return topic?.title || (id === 'pocus' ? 'POCUS' : id);
    }

    function updateTopicSummary() {
      const count = selectedTopics.size;
      topicSummary.textContent = count === 1 ? 'Matérias · ' + topicLabel(selectedTopics.values().next().value)
        : count > 1 ? 'Matérias · ' + count + ' selecionadas' : 'Matérias · Todas';
      clearTopics.hidden = !count;
    }

    function refreshSelection() {
      state.topics = Array.from(selectedTopics);
      updateTopicSummary();
      offset = 0;
      void load();
    }

    function renderTopics(ids) {
      topicList.replaceChildren();
      for (const id of ids.filter(Boolean).sort((a, b) => topicLabel(a).localeCompare(topicLabel(b), 'pt-BR'))) {
        const label = node('label', undefined, 'qb-topic-option');
        const input = node('input');
        input.type = 'checkbox';
        input.checked = selectedTopics.has(id);
        input.addEventListener('change', event => {
          event.stopPropagation();
          if (input.checked) selectedTopics.add(id);
          else selectedTopics.delete(id);
          refreshSelection();
        });
        label.append(input, node('span', topicLabel(id)));
        topicList.append(label);
      }
      updateTopicSummary();
    }

    function fillSubthemes(values, prior) {
      subthemes.replaceChildren(new Option('Qualquer', ''));
      for (const value of values.filter(Boolean).sort((a, b) => a.localeCompare(b, 'pt-BR'))) {
        subthemes.append(new Option(value, value));
      }
      if (values.includes(prior)) subthemes.value = prior;
    }

    async function load(saved) {
      const request = ++generation;
      profile.disabled = ['fmp', 'residency'].includes(mode.value);
      performance.disabled = ['focus', 'wrong'].includes(mode.value);
      situation.disabled = mode.value === 'due';
      start.disabled = true;
      start.textContent = isTimed(mode.value) ? 'Gerar simulado' : 'Iniciar treino';
      count.textContent = 'Consultando questões…';
      try {
        const selected = saved || Object.fromEntries(new FormData(form));
        if (!lesson && !topicList.childElementCount) {
          const available = state.availableTopics || (await catalog(scope, 0)).themes;
          if (!root.isConnected || generation !== request) return;
          state.availableTopics = available;
          renderTopics(available);
        }
        const facets = activeFilters();
        delete facets.subtheme;
        const base = await catalog(facets, selected.subtheme ? 0 : pageSize, offset);
        if (!root.isConnected || generation !== request) return;
        fillSubthemes(base.subthemes, selected.subtheme);
        const data = selected.subtheme
          ? await catalog(activeFilters(), pageSize, offset)
          : base;
        if (!root.isConnected || generation !== request) return;
        if (offset && offset >= data.total) {
          offset = 0;
          return load();
        }
        total = data.total;
        state.offset = offset;
        state.values = Object.fromEntries(Array.from(form.elements).filter(control => control.name)
          .map(control => [control.name, control.value]));
        count.textContent = total + (total === 1 ? ' questão disponível' : ' questões disponíveis') +
          (lesson ? ' para esta aula' : '');
        start.disabled = total === 0;
        listing.replaceChildren(...data.items.map(listItem));
        const controls = node('div', undefined, 'qb-actions');
        if (offset) controls.append(button('Página anterior', () => { offset -= pageSize; void load(); }));
        if (offset + pageSize < total) controls.append(button('Próxima página', () => { offset += pageSize; void load(); }));
        listing.append(controls);
      } catch (failure) {
        if (root.isConnected && generation === request) {
          listing.replaceChildren();
          count.replaceChildren(document.createTextNode(failure.message + ' '),
            button('Tentar novamente', () => load(saved)));
        }
      }
    }

    form.addEventListener('change', event => {
      if (event.target === quantity) return;
      offset = 0;
      void load();
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      start.disabled = true;
      const request = generation;
      const selectedMode = mode.value;
      try {
        const limit = Math.min(total, Number(quantity.value), selectedMode === 'focus' ? 5 : 100);
        const data = await catalog({...activeFilters(), random: true}, limit);
        if (!root.isConnected || generation !== request) return;
        if (data.items.length) begin(data.items, selectedMode);
        else await load();
      } catch (failure) {
        if (root.isConnected && generation === request) {
          count.textContent = failure.message;
          start.disabled = false;
        }
      }
    });
    let selected = session?.key === key ? session.value : null;
    if (!selected || (selected.timed && !selected.busy && !selected.finished && !selected.storageUnavailable)) {
      const latest = readExam(activeOwner, key);
      if (!selected || selected.saved !== latest.raw) selected = latest.value;
    }
    const remote = window.MasterQuestionDrafts?.get(activeOwner, key);
    if (remote && (!selected || !selected.busy && !selected.pending?.size && !selected.finished) &&
        (!selected || remote.id === selected.id || remote.startedAt >= (selected.startedAt || 0))) {
      if (remote.closed) {
        if (selected) writeExam(selected, true, false);
        selected = null;
      } else if (!selected || remote.id !== selected.id) {
        const owner = activeOwner, saved = readExam(owner, key).raw;
        void restoreQuestions(remote, selected, owner).then(items => {
          if (!root.isConnected || activeOwner !== owner) return;
          const restored = {owner,key,saved,items,id:remote.id,startedAt:remote.startedAt,
            timed:remote.timed,deadline:remote.deadline,choices:new Map(),drafts:new Map(),results:new Map()};
          applyRemote(restored,remote);
          restored.outdated = !writeExam(restored,false,false);
          open(restored);
        }).catch(failure => {
          if (!root.isConnected || activeOwner !== owner) return;
          count.textContent = failure.message;
          void load(initial);
        });
        return;
      } else if (remote.updatedAt > selected.updatedAt || JSON.stringify(remote.marks)!==JSON.stringify(selected.marks)) {
        applyRemote(selected,remote);
        selected.outdated = !writeExam(selected,false,false);
      }
    }
    if (selected) open(selected);
    else {
      if (session?.key === key) session = null;
      void load(initial);
    }
  }

  async function stats(root) {
    const status = node('p', 'Consultando desempenho…');
    status.setAttribute('role', 'status');
    root.append(status);
    try {
      const [overall, p1, p2] = await Promise.all([{}, {period: 'P1'}, {period: 'P2'}].map(filters => catalog(filters, 0)));
      if (root.isConnected) status.replaceChildren(...[overall, p1, p2].map((data, index) => {
        const title = ['Geral', 'P1', 'P2'][index];
        const percent = data.attempts ? Math.round(100 * data.hits / data.attempts) : 0;
        return node('span', title + ' — ' + data.hits + ' acertos em ' + data.attempts + ' tentativas (' + percent + '%)', 'qb-stat');
      }));
    } catch (failure) {
      if (root.isConnected) status.textContent = failure.message;
    }
  }

  function afterRender() {
    const user = window.MASTER_AUTH?.user();
    if (activeOwner !== user?.id) reset();
    activeOwner = user?.id;
    const root = document.querySelector('[data-qb-route]:not([data-qb-mounted])');
    if (!root) return;
    root.dataset.qbMounted = '';
    if (!user) {
      root.append(node('p', 'Entre com sua conta para acessar o banco.'));
      return;
    }
    if (root.dataset.qbRoute === 'qb-stats') void stats(root);
    else catalogScreen(root, root.dataset.qbRoute);
  }

  function reset() {
    clearInterval(ticker);
    session = null;
    basket = null;
    activeOwner = null;
  }
  window.addEventListener('online', () => session?.value?.retryOnline?.());
  window.addEventListener('master-auth-ended', reset);
  window.MasterQuestionBank = {routes, section, afterRender, topicForRoute, jumpToLesson, updatedLink};
})();
