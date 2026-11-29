(() => {
  'use strict';

  const CONTACTS = [
    {
      title: 'E-mail',
      subtitle: 'wagner@wagnersouza.com.br',
      icon: 'fa-solid fa-envelope',
      href: 'mailto:wagner@wagnersouza.com.br',
      colorClass: 'ic-email',
    },
    {
      title: 'GitHub',
      subtitle: 'github.com/andradeswagner',
      icon: 'fa-brands fa-github',
      href: 'https://github.com/andradeswagner',
      colorClass: 'ic-github',
    },
    {
      title: 'LinkedIn',
      subtitle: 'linkedin.com/in/andradeswagner',
      icon: 'fa-brands fa-linkedin',
      href: 'https://www.linkedin.com/in/andradeswagner/',
      colorClass: 'ic-linkedin',
    },
    {
      title: 'Instagram',
      subtitle: '@andradeswagner',
      icon: 'fa-brands fa-instagram',
      href: 'https://www.instagram.com/andradeswagner',
      colorClass: 'ic-instagram',
    },
    {
      title: 'Threads',
      subtitle: '@andradeswagner',
      icon: 'fa-brands fa-threads',
      href: 'https://www.threads.net/@andradeswagner',
      colorClass: 'ic-threads',
    },
    {
      title: "YouTube - Andrade's Tube",
      subtitle: '@andradeswagner',
      icon: 'fa-brands fa-youtube',
      href: 'https://www.youtube.com/@andradeswagner',
      colorClass: 'ic-youtube',
    },
    {
      title: 'Dicas Linux e Windows',
      subtitle: 'info.wsouza.com.br',
      icon: 'fa-solid fa-laptop-code',
      href: 'https://info.wsouza.com.br',
      colorClass: 'ic-blog',
    },
  ];

  // Dados 100% fictícios para demonstração do sistema Donas da Trama
  const TRAMA_ORDERS = [
    { id: '#1041', item: 'Bolsa Tote Linho (Exemplo)', cliente: 'Cliente Alfa', prazo: '05/12', valor: 'R$ 180,00', status: 'Em produção', badge: 'status-warn' },
    { id: '#1042', item: 'Kit Necessaire Floral (Exemplo)', cliente: 'Cliente Beta', prazo: '08/12', valor: 'R$ 115,00', status: 'Pronto', badge: 'status-ok' },
    { id: '#1043', item: 'Mochila Passeio Algodão (Exemplo)', cliente: 'Cliente Gama', prazo: '12/12', valor: 'R$ 240,00', status: 'Em produção', badge: 'status-warn' },
    { id: '#1044', item: 'Capa Caderno Bordada (Exemplo)', cliente: 'Cliente Delta', prazo: '14/12', valor: 'R$ 95,00', status: 'Pronto', badge: 'status-ok' },
  ];

  const TRAMA_STOCK = [
    { material: 'Tecido Algodão Cru (Exemplo)', qtd: '18,5 m', minimo: '10,0 m', status: 'Normal', badge: 'status-ok' },
    { material: 'Zíper Metálico 25cm (Exemplo)', qtd: '12 un', minimo: '20 un', status: 'Repor', badge: 'status-warn' },
    { material: 'Alça de Couro Sintético (Exemplo)', qtd: '24 un', minimo: '10 un', status: 'Normal', badge: 'status-ok' },
  ];

  // Dados 100% fictícios para demonstração do sistema Unidade de Aquisições
  const AQUI_PROCESSES = [
    { proc: '014/2026', objeto: 'Material de Expediente (Exemplo)', modalidade: 'Dispensa', estimado: 'R$ 18.400,00', status: 'Em cotação', badge: 'status-warn' },
    { proc: '019/2026', objeto: 'Periféricos de Informática (Exemplo)', modalidade: 'Pregão', estimado: 'R$ 42.000,00', status: 'Homologado', badge: 'status-ok' },
    { proc: '023/2026', objeto: 'Suprimentos de Impressão (Exemplo)', modalidade: 'Adesão', estimado: 'R$ 27.500,00', status: 'Em cotação', badge: 'status-warn' },
    { proc: '028/2026', objeto: 'Mobiliário Administrativo (Exemplo)', modalidade: 'Pregão', estimado: 'R$ 65.000,00', status: 'Homologado', badge: 'status-ok' },
  ];

  const AQUI_QUOTES = [
    { item: 'Teclado USB (Exemplo)', ref: 'R$ 85,00', alfa: 'R$ 72,00', beta: 'R$ 79,50', gama: 'R$ 84,00', melhor: 'Alfa' },
    { item: 'Mouse Sem Fio (Exemplo)', ref: 'R$ 68,00', alfa: 'R$ 64,00', beta: 'R$ 56,00', gama: 'R$ 61,00', melhor: 'Beta' },
    { item: 'Monitor 24" (Exemplo)', ref: 'R$ 890,00', alfa: 'R$ 830,00', beta: 'R$ 845,00', gama: 'R$ 798,00', melhor: 'Gama' },
  ];

  const AQUI_DOCS = {
    mapa: {
      titulo: 'Mapa Comparativo de Preços — Proc. 019/2026 (Exemplo)',
      linhas: [
        'Objeto: Periféricos de Informática (dados fictícios)',
        'Critério: Menor preço por item com validação de referência',
        'Economia apurada na simulação: 11,8% abaixo do valor estimado',
      ],
    },
    atestado: {
      titulo: 'Atestado de Capacidade Técnica — Modelo OOXML (Exemplo)',
      linhas: [
        'Fornecedor: Empresa Demonstrativa Ltda.',
        'Declara entrega regular dos itens previstos no empenho fictício',
        'Blocos condicionais preenchidos automaticamente via variáveis',
      ],
    },
    notificacao: {
      titulo: 'Minuta de Notificação de Prazo — Exemplo',
      linhas: [
        'Referência: Empenho 2026NE00045 (fictício)',
        'Alerta gerado automaticamente pelo painel de acompanhamento',
        'Exportação direta para Microsoft Word (.docx) pronta para assinatura',
      ],
    },
  };

  let tramaFilter = 'Todos';
  let tramaMargin = 60;
  let aquiFilter = 'Todos';
  let aquiDocType = 'mapa';

  function formatBRL(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function renderContacts() {
    const grid = document.getElementById('contactsGrid');
    if (!grid) return;

    grid.innerHTML = '';
    CONTACTS.forEach((item) => {
      const a = document.createElement('a');
      a.className = 'contact-card';
      a.href = item.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', `${item.title} (${item.subtitle})`);

      const iconWrap = document.createElement('div');
      iconWrap.className = `contact-icon ${item.colorClass}`;
      const icon = document.createElement('i');
      icon.className = item.icon;
      icon.setAttribute('aria-hidden', 'true');
      iconWrap.appendChild(icon);

      const meta = document.createElement('div');
      meta.className = 'contact-meta';

      const title = document.createElement('span');
      title.className = 'contact-title';
      title.textContent = item.title;

      const sub = document.createElement('span');
      sub.className = 'contact-sub';
      sub.textContent = item.subtitle;

      meta.appendChild(title);
      meta.appendChild(sub);
      a.appendChild(iconWrap);
      a.appendChild(meta);
      grid.appendChild(a);
    });
  }

  function renderTramaDemo(tab) {
    const body = document.getElementById('demo-trama-body');
    if (!body) return;

    if (tab === 'encomendas') {
      const filtered = TRAMA_ORDERS.filter((o) => tramaFilter === 'Todos' || o.status === tramaFilter);
      body.innerHTML = `
        <div class="demo-kpis">
          <div class="kpi-box">
            <span class="kpi-title">Pedidos (Exemplo)</span>
            <span class="kpi-value">4 ativos</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Em produção</span>
            <span class="kpi-value">2 itens</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Prontos</span>
            <span class="kpi-value">2 itens</span>
          </div>
        </div>
        <div class="demo-filter" role="group" aria-label="Filtrar encomendas fictícias">
          ${['Todos', 'Em produção', 'Pronto'].map((st) => `
            <button type="button" class="filter-pill ${tramaFilter === st ? 'active' : ''}" data-trama-filter="${st}">${st}</button>
          `).join('')}
        </div>
        <div class="demo-table-wrap">
          <table class="demo-table">
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Peça (Fictícia)</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((o) => `
                <tr>
                  <td>${o.id}</td>
                  <td>${o.item}<br><small style="color:#94a3b8">${o.cliente} · Entrega ${o.prazo}</small></td>
                  <td>${o.valor}</td>
                  <td><span class="status-pill ${o.badge}">${o.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      body.querySelectorAll('[data-trama-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          tramaFilter = btn.getAttribute('data-trama-filter');
          renderTramaDemo('encomendas');
        });
      });
      return;
    }

    if (tab === 'ficha') {
      const materiais = 42.5;
      const maoDeObra = 35.0;
      const custoBase = materiais + maoDeObra;
      const precoSugerido = custoBase * (1 + tramaMargin / 100);

      body.innerHTML = `
        <div class="calc-controls">
          <label for="tramaMarginRange">Margem simulada: <strong id="tramaMarginVal">${tramaMargin}%</strong></label>
          <input id="tramaMarginRange" type="range" min="30" max="120" step="5" value="${tramaMargin}">
        </div>
        <div class="calc-grid">
          <div class="calc-row">
            <span>Tecido e aviamentos (Exemplo)</span>
            <span>${formatBRL(materiais)}</span>
          </div>
          <div class="calc-row">
            <span>Tempo de produção estimado (2h)</span>
            <span>${formatBRL(maoDeObra)}</span>
          </div>
          <div class="calc-row">
            <span>Custo total base</span>
            <span>${formatBRL(custoBase)}</span>
          </div>
          <div class="calc-row total">
            <span>Preço de venda sugerido</span>
            <span id="tramaTotalPrice">${formatBRL(precoSugerido)}</span>
          </div>
        </div>
      `;

      const range = document.getElementById('tramaMarginRange');
      range.addEventListener('input', (e) => {
        tramaMargin = Number(e.target.value);
        document.getElementById('tramaMarginVal').textContent = `${tramaMargin}%`;
        const updated = custoBase * (1 + tramaMargin / 100);
        document.getElementById('tramaTotalPrice').textContent = formatBRL(updated);
      });
      return;
    }

    if (tab === 'estoque') {
      body.innerHTML = `
        <div class="demo-kpis">
          <div class="kpi-box">
            <span class="kpi-title">Entradas (Simulado)</span>
            <span class="kpi-value">R$ 2.450,00</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Saídas (Simulado)</span>
            <span class="kpi-value">R$ 890,00</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Notas emitidas</span>
            <span class="kpi-value">12 NF-e</span>
          </div>
        </div>
        <div class="demo-table-wrap">
          <table class="demo-table">
            <thead>
              <tr>
                <th>Insumo (Fictício)</th>
                <th>Saldo</th>
                <th>Mínimo</th>
                <th>Situação</th>
              </tr>
            </thead>
            <tbody>
              ${TRAMA_STOCK.map((s) => `
                <tr>
                  <td>${s.material}</td>
                  <td>${s.qtd}</td>
                  <td>${s.minimo}</td>
                  <td><span class="status-pill ${s.badge}">${s.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  function renderAquisicoesDemo(tab) {
    const body = document.getElementById('demo-aquisicoes-body');
    if (!body) return;

    if (tab === 'processos') {
      const filtered = AQUI_PROCESSES.filter((p) => aquiFilter === 'Todos' || p.status === aquiFilter);
      body.innerHTML = `
        <div class="demo-kpis">
          <div class="kpi-box">
            <span class="kpi-title">Processos (Exemplo)</span>
            <span class="kpi-value">4 registros</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Economia média</span>
            <span class="kpi-value">12,4%</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Saldo PCA</span>
            <span class="kpi-value">68% livre</span>
          </div>
        </div>
        <div class="demo-filter" role="group" aria-label="Filtrar processos fictícios">
          ${['Todos', 'Em cotação', 'Homologado'].map((st) => `
            <button type="button" class="filter-pill ${aquiFilter === st ? 'active' : ''}" data-aqui-filter="${st}">${st}</button>
          `).join('')}
        </div>
        <div class="demo-table-wrap">
          <table class="demo-table">
            <thead>
              <tr>
                <th>Processo</th>
                <th>Objeto (Fictício)</th>
                <th>Estimado</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((p) => `
                <tr>
                  <td>${p.proc}</td>
                  <td>${p.objeto}<br><small style="color:#94a3b8">${p.modalidade}</small></td>
                  <td>${p.estimado}</td>
                  <td><span class="status-pill ${p.badge}">${p.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      body.querySelectorAll('[data-aqui-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          aquiFilter = btn.getAttribute('data-aqui-filter');
          renderAquisicoesDemo('processos');
        });
      });
      return;
    }

    if (tab === 'mapa') {
      body.innerHTML = `
        <div class="demo-table-wrap">
          <table class="demo-table">
            <thead>
              <tr>
                <th>Item (Fictício)</th>
                <th>Referência</th>
                <th>Alfa</th>
                <th>Beta</th>
                <th>Gama</th>
                <th>Vencedor</th>
              </tr>
            </thead>
            <tbody>
              ${AQUI_QUOTES.map((q) => `
                <tr>
                  <td>${q.item}</td>
                  <td>${q.ref}</td>
                  <td>${q.alfa}</td>
                  <td>${q.beta}</td>
                  <td>${q.gama}</td>
                  <td><span class="status-pill status-ok">${q.melhor}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <p style="margin:12px 0 0;font-size:12px;color:#94a3b8">
          O mapa comparativo destaca automaticamente a menor proposta válida e calcula a economia frente ao preço de referência.
        </p>
      `;
      return;
    }

    if (tab === 'documentos') {
      const doc = AQUI_DOCS[aquiDocType];
      body.innerHTML = `
        <div style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;">
            <span>Execução simulada de empenho ativo (Exemplo)</span>
            <strong>64% utilizado</strong>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width:64%"></div>
          </div>
        </div>
        <div class="demo-filter" role="group" aria-label="Selecionar modelo de documento">
          <button type="button" class="filter-pill ${aquiDocType === 'mapa' ? 'active' : ''}" data-aqui-doc="mapa">Mapa Comparativo</button>
          <button type="button" class="filter-pill ${aquiDocType === 'atestado' ? 'active' : ''}" data-aqui-doc="atestado">Atestado</button>
          <button type="button" class="filter-pill ${aquiDocType === 'notificacao' ? 'active' : ''}" data-aqui-doc="notificacao">Notificação</button>
        </div>
        <div class="doc-preview">
          <h4><i class="fa-regular fa-file-word" style="color:#38bdf8;margin-right:6px" aria-hidden="true"></i>${doc.titulo}</h4>
          <ul style="margin:0;padding-left:18px;display:grid;gap:4px;">
            ${doc.linhas.map((l) => `<li>${l}</li>`).join('')}
          </ul>
        </div>
      `;

      body.querySelectorAll('[data-aqui-doc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          aquiDocType = btn.getAttribute('data-aqui-doc');
          renderAquisicoesDemo('documentos');
        });
      });
    }
  }

  function renderBlogDemo(tab) {
    const body = document.getElementById('demo-blog-body');
    if (!body) return;

    if (tab === 'visao') {
      body.innerHTML = `
        <div class="demo-kpis">
          <div class="kpi-box">
            <span class="kpi-title">Publicações</span>
            <span class="kpi-value">132 posts</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Gerador</span>
            <span class="kpi-value">Hugo (Mainroad)</span>
          </div>
          <div class="kpi-box">
            <span class="kpi-title">Status</span>
            <span class="kpi-value">Online</span>
          </div>
        </div>
        <div class="demo-table-wrap">
          <table class="demo-table">
            <thead>
              <tr>
                <th>Seção</th>
                <th>Foco do conteúdo</th>
                <th>Acesso</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Artigos</strong></td>
                <td>Análises, lançamentos e ciclos de vida de sistemas</td>
                <td><a href="https://info.wsouza.com.br/categories/artigos" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td>
              </tr>
              <tr>
                <td><strong>Dicas</strong></td>
                <td>Atalhos, utilitários e soluções rápidas do dia a dia</td>
                <td><a href="https://info.wsouza.com.br/categories/dicas" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td>
              </tr>
              <tr>
                <td><strong>Educacional</strong></td>
                <td>Softwares livres e distribuições voltadas ao ensino</td>
                <td><a href="https://info.wsouza.com.br/categories/educacional" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td>
              </tr>
              <tr>
                <td><strong>Tutoriais</strong></td>
                <td>Guias passo a passo de instalação e manutenção</td>
                <td><a href="https://info.wsouza.com.br/categories/tutoriais" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (tab === 'temas') {
      body.innerHTML = `
        <div class="calc-grid">
          <div class="calc-row">
            <span><strong>Linux (Debian, Ubuntu, Fedora)</strong><br><small style="color:#94a3b8">Instalação, GRUB, temas, ciclo de vida e pacotes</small></span>
            <span class="status-pill status-ok">Ativo</span>
          </div>
          <div class="calc-row">
            <span><strong>Windows &amp; Ferramentas</strong><br><small style="color:#94a3b8">Atualizações, manutenção, backup e utilitários</small></span>
            <span class="status-pill status-ok">Ativo</span>
          </div>
          <div class="calc-row">
            <span><strong>Android &amp; Aplicativos</strong><br><small style="color:#94a3b8">Recursos móveis, navegadores e produtividade</small></span>
            <span class="status-pill status-info">Guias</span>
          </div>
        </div>
      `;
    }
  }

  function setupDemoTabs() {
    document.querySelectorAll('.demo-window').forEach((win) => {
      const demoName = win.getAttribute('data-demo');
      const tabs = win.querySelectorAll('.demo-tab');
      tabs.forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          tabs.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          tabBtn.classList.add('active');
          tabBtn.setAttribute('aria-selected', 'true');

          const target = tabBtn.getAttribute('data-tab');
          if (demoName === 'trama') renderTramaDemo(target);
          if (demoName === 'aquisicoes') renderAquisicoesDemo(target);
          if (demoName === 'blog') renderBlogDemo(target);
        });
      });
    });

    renderTramaDemo('encomendas');
    renderAquisicoesDemo('processos');
    renderBlogDemo('visao');
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function setupCopyEmail() {
    const btn = document.getElementById('copyEmailBtn');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const email = 'wagner@wagnersouza.com.br';
      try {
        await navigator.clipboard.writeText(email);
        showToast('E-mail copiado: wagner@wagnersouza.com.br');
      } catch {
        showToast('E-mail: wagner@wagnersouza.com.br');
      }
    });
  }

  renderContacts();
  setupDemoTabs();
  setupCopyEmail();
})();
