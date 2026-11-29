(() => {
  'use strict';

  const CONTACTS = [
    { title: 'E-mail (wagner@wagnersouza.com.br)', icon: 'fa-solid fa-envelope', href: 'mailto:wagner@wagnersouza.com.br', colorClass: 'ic-email' },
    { title: 'GitHub', icon: 'fa-brands fa-github', href: 'https://github.com/andradeswagner', colorClass: 'ic-github' },
    { title: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/andradeswagner/', colorClass: 'ic-linkedin' },
    { title: 'Instagram', icon: 'fa-brands fa-instagram', href: 'https://www.instagram.com/andradeswagner', colorClass: 'ic-instagram' },
    { title: 'Threads', icon: 'fa-brands fa-threads', href: 'https://www.threads.net/@andradeswagner', colorClass: 'ic-threads' },
    { title: "YouTube - Andrade's Tube", icon: 'fa-brands fa-youtube', href: 'https://www.youtube.com/@andradeswagner', colorClass: 'ic-youtube' },
    { title: 'Dicas Linux e Windows', icon: 'fa-solid fa-laptop-code', href: 'https://info.wsouza.com.br', colorClass: 'ic-blog' },
  ];

  // Telas ilustrativas com dados 100% fictícios
  const TRAMA_SCREENS = [
    {
      pill: 'Encomendas',
      title: 'Painel de Encomendas & Produção',
      sub: 'Ateliê Donas da Trama · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--trama">
            <div class="trama-brand">
              <span class="trama-brand-icon"><i class="fa-solid fa-scissors"></i></span>
              <span>Ateliê Donas da Trama</span>
            </div>
            <div class="trama-menu">
              <a href="#" class="active" onclick="return false;">Encomendas</a>
              <a href="#" onclick="return false;">Ficha Técnica</a>
              <a href="#" onclick="return false;">Estoque</a>
              <a href="#" onclick="return false;">Financeiro</a>
              <a href="#" onclick="return false;">Mobile</a>
            </div>
          </div>
          <div class="trama-main">
            <div class="sanpea-header-flex">
              <div class="sanpea-header-title trama-header-title">
                <i class="fa-solid fa-boxes-packing"></i>
                <span>Gestão de Encomendas Sob Medida</span>
              </div>
              <div class="sanpea-toolbar">
                <span class="sanpea-btn-header sanpea-btn-azul"><i class="fas fa-plus"></i> Nova Encomenda</span>
                <span class="sanpea-btn-header sanpea-btn-verde"><i class="fas fa-file-invoice"></i> Gerar NF-e</span>
              </div>
            </div>

            <div class="sanpea-dash-grid" style="margin-bottom:14px;">
              <div class="sanpea-card">
                <div class="sanpea-card-header trama-card-header"><i class="fa-solid fa-clock"></i> Em Produção</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-kpi-row">
                    <div><div class="sanpea-big-num">6</div><div class="sanpea-sub-label">Peças na bancada</div></div>
                    <div><div class="sanpea-val-destaque">R$ 1.840</div><div class="sanpea-sub-label">Valor previsto</div></div>
                  </div>
                </div>
              </div>

              <div class="sanpea-card">
                <div class="sanpea-card-header trama-card-header"><i class="fa-solid fa-circle-check"></i> Prontos para Entrega</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-kpi-row">
                    <div><div class="sanpea-big-num">4</div><div class="sanpea-sub-label">Aguardando retirada</div></div>
                    <div><div class="sanpea-val-destaque">R$ 960</div><div class="sanpea-sub-label">Recebimento</div></div>
                  </div>
                </div>
              </div>

              <div class="sanpea-card">
                <div class="sanpea-card-header trama-card-header"><i class="fa-solid fa-calendar-check"></i> Faturamento Mês</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-kpi-row">
                    <div><div class="sanpea-big-num">R$ 6.850</div><div class="sanpea-sub-label">Meta mensal: 82%</div></div>
                  </div>
                  <div class="sanpea-bi-bar">
                    <div style="background:#417690;width:82%"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="sanpea-planilha-card">
              <table class="sanpea-grid-table">
                <thead>
                  <tr>
                    <th style="width:10%">PEDIDO</th>
                    <th style="width:30%">PEÇA / DETALHAMENTO (FICTÍCIO)</th>
                    <th style="width:20%">CLIENTE</th>
                    <th style="width:12%">ENTREGA</th>
                    <th style="width:14%">VALOR</th>
                    <th style="width:14%">SITUAÇÃO</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>#1041</strong></td>
                    <td style="text-align:left;padding-left:10px;">Bolsa Tote em Linho Cru com Alça de Couro</td>
                    <td>Mariana Alves (Exemplo)</td>
                    <td>05/12/2026</td>
                    <td>R$ 180,00</td>
                    <td><span class="mock-pill mock-pill--warn">Em costura</span></td>
                  </tr>
                  <tr>
                    <td><strong>#1042</strong></td>
                    <td style="text-align:left;padding-left:10px;">Kit 3 Necessaires em Tecido Floral Estampado</td>
                    <td>Camila Rocha (Exemplo)</td>
                    <td>08/12/2026</td>
                    <td>R$ 115,00</td>
                    <td><span class="mock-pill mock-pill--ok">Pronto</span></td>
                  </tr>
                  <tr>
                    <td><strong>#1043</strong></td>
                    <td style="text-align:left;padding-left:10px;">Mochila Infantil Personalizada com Bordado</td>
                    <td>Fernanda Lima (Exemplo)</td>
                    <td>12/12/2026</td>
                    <td>R$ 240,00</td>
                    <td><span class="mock-pill mock-pill--warn">Corte</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `,
    },
    {
      pill: 'Ficha Técnica',
      title: 'Ficha Técnica e Composição de Custos',
      sub: 'Ateliê Donas da Trama · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--trama">
            <div class="trama-brand">
              <span class="trama-brand-icon"><i class="fa-solid fa-scissors"></i></span>
              <span>Ateliê Donas da Trama</span>
            </div>
            <div class="trama-menu">
              <a href="#" onclick="return false;">Encomendas</a>
              <a href="#" class="active" onclick="return false;">Ficha Técnica</a>
              <a href="#" onclick="return false;">Estoque</a>
              <a href="#" onclick="return false;">Financeiro</a>
            </div>
          </div>
          <div class="trama-main">
            <div class="sanpea-header-flex">
              <div class="sanpea-header-title trama-header-title">
                <i class="fa-solid fa-calculator"></i>
                <span>Ficha Técnica: Bolsa Tote Linho (Modelo Exemplo)</span>
              </div>
              <div class="sanpea-toolbar">
                <span class="sanpea-btn-header sanpea-btn-azul"><i class="fas fa-save"></i> Salvar Ficha</span>
                <span class="sanpea-btn-header sanpea-btn-verde"><i class="fas fa-tag"></i> Atualizar Preço</span>
              </div>
            </div>

            <div class="sanpea-dash-grid" style="margin-bottom:14px;">
              <div class="sanpea-card">
                <div class="sanpea-card-header trama-card-header"><i class="fa-solid fa-scroll"></i> Custo de Insumos</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-big-num">R$ 42,50</div>
                  <div class="sanpea-sub-label">Tecidos, zíper, alças e aviamentos</div>
                </div>
              </div>
              <div class="sanpea-card">
                <div class="sanpea-card-header trama-card-header"><i class="fa-solid fa-user-clock"></i> Mão de Obra (2h)</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-big-num">R$ 35,00</div>
                  <div class="sanpea-sub-label">Hora técnica calculada</div>
                </div>
              </div>
              <div class="sanpea-card">
                <div class="sanpea-card-header trama-card-header"><i class="fa-solid fa-coins"></i> Preço Sugerido (60%)</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-val-destaque" style="font-size:22px;">R$ 124,00</div>
                  <div class="sanpea-sub-label">Margem líquida estimada: R$ 46,50</div>
                </div>
              </div>
            </div>

            <div class="sanpea-planilha-card">
              <table class="sanpea-grid-table">
                <thead>
                  <tr>
                    <th style="width:35%">INSUMO / COMPONENTE</th>
                    <th style="width:15%">CONSUMO</th>
                    <th style="width:20%">VALOR UNITÁRIO</th>
                    <th style="width:15%">SUBTOTAL</th>
                    <th style="width:15%">PARTICIPAÇÃO</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="text-align:left;padding-left:10px;">Tecido Linho Cru Importado</td>
                    <td>0,80 m</td>
                    <td>R$ 35,00 / m</td>
                    <td>R$ 28,00</td>
                    <td><strong>65,9%</strong></td>
                  </tr>
                  <tr>
                    <td style="text-align:left;padding-left:10px;">Alça de Couro Ecológico 30mm</td>
                    <td>1 par</td>
                    <td>R$ 9,50 / par</td>
                    <td>R$ 9,50</td>
                    <td><strong>22,3%</strong></td>
                  </tr>
                  <tr>
                    <td style="text-align:left;padding-left:10px;">Zíper de Metal Dourado 35cm + Cursor</td>
                    <td>1 un</td>
                    <td>R$ 5,00 / un</td>
                    <td>R$ 5,00</td>
                    <td><strong>11,8%</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `,
    },
    {
      pill: 'Estoque & Fiscal',
      title: 'Controle de Estoque e Emissão Fiscal',
      sub: 'Ateliê Donas da Trama · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--trama">
            <div class="trama-brand">
              <span class="trama-brand-icon"><i class="fa-solid fa-scissors"></i></span>
              <span>Ateliê Donas da Trama</span>
            </div>
            <div class="trama-menu">
              <a href="#" onclick="return false;">Encomendas</a>
              <a href="#" onclick="return false;">Ficha Técnica</a>
              <a href="#" class="active" onclick="return false;">Estoque</a>
              <a href="#" onclick="return false;">Notas Fiscais</a>
            </div>
          </div>
          <div class="trama-main">
            <div class="sanpea-header-flex">
              <div class="sanpea-header-title trama-header-title">
                <i class="fa-solid fa-warehouse"></i>
                <span>Inventário de Matérias-Primas e NF-e</span>
              </div>
              <div class="sanpea-toolbar">
                <span class="sanpea-btn-header sanpea-btn-azul"><i class="fas fa-barcode"></i> Entrada de Nota</span>
                <span class="sanpea-btn-header sanpea-btn-verde"><i class="fas fa-check"></i> Balanço</span>
              </div>
            </div>

            <div class="sanpea-planilha-card">
              <table class="sanpea-grid-table">
                <thead>
                  <tr>
                    <th style="width:12%">CÓDIGO</th>
                    <th style="width:32%">MATÉRIA-PRIMA / DESCRIÇÃO</th>
                    <th style="width:14%">SALDO ATUAL</th>
                    <th style="width:14%">MÍNIMO</th>
                    <th style="width:14%">LOCALIZAÇÃO</th>
                    <th style="width:14%">SITUAÇÃO</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>MAT-008</strong></td>
                    <td style="text-align:left;padding-left:10px;">Tecido Algodão Cru 100%</td>
                    <td>18,5 metros</td>
                    <td>10,0 metros</td>
                    <td>Prateleira A1</td>
                    <td><span class="mock-pill mock-pill--ok">Estoque Normal</span></td>
                  </tr>
                  <tr style="background:#fffbeb;">
                    <td><strong>MAT-022</strong></td>
                    <td style="text-align:left;padding-left:10px;">Zíper Metálico Destacável 25cm</td>
                    <td>12 unidades</td>
                    <td>20 unidades</td>
                    <td>Gaveta B3</td>
                    <td><span class="mock-pill mock-pill--warn">Abaixo do Mínimo</span></td>
                  </tr>
                  <tr>
                    <td><strong>MAT-045</strong></td>
                    <td style="text-align:left;padding-left:10px;">Alça Sintética Trançada Caramelo</td>
                    <td>24 metros</td>
                    <td>10 metros</td>
                    <td>Prateleira C2</td>
                    <td><span class="mock-pill mock-pill--ok">Estoque Normal</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `,
    },
    {
      pill: 'App Mobile',
      title: 'Aplicativo Mobile Android',
      sub: 'Ateliê Donas da Trama · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--trama">
            <div class="trama-brand">
              <span class="trama-brand-icon"><i class="fa-solid fa-mobile-screen"></i></span>
              <span>Donas da Trama Mobile (Android)</span>
            </div>
          </div>
          <div class="trama-main">
            <div class="mock-phone-container">
              <div class="mock-phone">
                <div class="mock-phone-screen">
                  <div class="mock-nav--trama" style="padding:10px 14px;font-size:12px;">
                    <span>Donas Mobile</span>
                    <span><i class="fa-solid fa-bell"></i></span>
                  </div>
                  <div style="padding:16px;">
                    <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:10px;border:1px solid #cbd5e1;">
                      <span style="font-size:11px;color:#64748b;display:block;">Próxima Entrega</span>
                      <strong style="font-size:14px;color:#0f172a;display:block;margin:3px 0;">#1041 · Bolsa Linho Cru</strong>
                      <span class="mock-pill mock-pill--warn">Em Produção</span>
                    </div>

                    <div style="background:#fff;border-radius:10px;padding:12px;border:1px solid #cbd5e1;">
                      <span style="font-size:11px;color:#64748b;display:block;">Sincronização</span>
                      <strong style="font-size:13px;color:#166534;display:flex;align-items:center;gap:6px;">
                        <i class="fas fa-check-circle"></i> SQLite / Neon Online
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `,
    },
  ];

  const AQUI_SCREENS = [
    {
      pill: 'Painel Geral',
      title: 'Painel Geral Executivo (Dashboard BI)',
      sub: 'Unidade de Aquisições dos Armazéns · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--sanpea">
            <div class="sanpea-brand">
              <span class="sanpea-brand-icon"><i class="fa-solid fa-cart-shopping"></i></span>
              <span>Unidade de Aquisições dos Armazéns</span>
            </div>
            <div class="sanpea-menu">
              <a href="#" class="active" onclick="return false;">Início</a>
              <a href="#" onclick="return false;">Compras</a>
              <a href="#" onclick="return false;">Chamamentos</a>
              <a href="#" onclick="return false;">Fornecedores</a>
              <a href="#" onclick="return false;">Gestão</a>
              <a href="#" onclick="return false;">Relatórios</a>
            </div>
            <div class="sanpea-user">
              <span>Olá, <strong>Wagner</strong></span>
              <i class="fa-solid fa-id-badge"></i>
            </div>
          </div>
          <div class="sanpea-main">
            <div class="sanpea-header-flex">
              <div class="sanpea-header-title">
                <i class="fa-solid fa-chart-line"></i>
                <span>Painel Geral Executivo — Exercício 2026</span>
              </div>
              <div class="sanpea-toolbar">
                <span class="sanpea-btn-header sanpea-btn-cinza"><i class="fa-regular fa-clock"></i> 12:45</span>
                <span class="sanpea-btn-header sanpea-btn-azul"><i class="fa-solid fa-rotate"></i></span>
              </div>
            </div>

            <div class="sanpea-radar-section">
              <div class="sanpea-radar-title">
                <i class="fa-solid fa-bullhorn"></i>
                <span>Sessões Públicas e Pregões Imediatos (Exemplo)</span>
              </div>
              <div class="sanpea-radar-kpis">
                <span class="sanpea-radar-pill">Agendados: <strong>3</strong></span>
                <span class="sanpea-radar-pill">Estimado: <strong>R$ 485.000</strong></span>
              </div>
            </div>

            <div class="sanpea-dash-grid">
              <div class="sanpea-card">
                <div class="sanpea-card-header"><i class="fa-solid fa-list-check"></i> 1. Processos de Aquisição</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-kpi-row">
                    <div><div class="sanpea-big-num">8</div><div class="sanpea-sub-label">Pregões em andamento</div></div>
                    <div><div class="sanpea-val-destaque">19</div><div class="sanpea-sub-label">Concluídos no ano</div></div>
                  </div>
                  <div class="sanpea-bi-bar">
                    <div class="sanpea-bi-seg-azul" style="width:30%"></div>
                    <div class="sanpea-bi-seg-verde" style="width:70%"></div>
                  </div>
                </div>
              </div>

              <div class="sanpea-card">
                <div class="sanpea-card-header"><i class="fa-solid fa-clipboard-check"></i> 2. Pré-Qualificação de Bens</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-kpi-row">
                    <div><div class="sanpea-big-num">142</div><div class="sanpea-sub-label">Marcas avaliadas</div></div>
                    <div><div class="sanpea-val-destaque">118</div><div class="sanpea-sub-label">Conformes</div></div>
                  </div>
                  <div class="sanpea-bi-bar">
                    <div class="sanpea-bi-seg-verde" style="width:83%"></div>
                    <div class="sanpea-bi-seg-vermelho" style="width:17%"></div>
                  </div>
                </div>
              </div>

              <div class="sanpea-card">
                <div class="sanpea-card-header"><i class="fa-solid fa-hand-holding-dollar"></i> 3. Gestão Orçamentária (PCA)</div>
                <div class="sanpea-card-body">
                  <div class="sanpea-kpi-row">
                    <div><div class="sanpea-big-num">64%</div><div class="sanpea-sub-label">Saldo planejado livre</div></div>
                    <div><div class="sanpea-val-destaque">12,4%</div><div class="sanpea-sub-label">Economia média</div></div>
                  </div>
                  <div class="sanpea-bi-bar">
                    <div class="sanpea-bi-seg-azul" style="width:64%"></div>
                    <div class="sanpea-bi-seg-verde" style="width:36%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `,
    },
    {
      pill: 'Controle e Execução',
      title: 'Controle e Execução de Empenhos e Contratos',
      sub: 'Unidade de Aquisições dos Armazéns · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--sanpea">
            <div class="sanpea-brand">
              <span class="sanpea-brand-icon"><i class="fa-solid fa-cart-shopping"></i></span>
              <span>Unidade de Aquisições dos Armazéns</span>
            </div>
            <div class="sanpea-menu">
              <a href="#" onclick="return false;">Início</a>
              <a href="#" class="active" onclick="return false;">Compras</a>
              <a href="#" onclick="return false;">Chamamentos</a>
              <a href="#" onclick="return false;">Fornecedores</a>
              <a href="#" onclick="return false;">Relatórios</a>
            </div>
            <div class="sanpea-user"><span>Wagner</span> <i class="fa-solid fa-id-badge"></i></div>
          </div>
          <div class="sanpea-main">
            <div class="sanpea-header-flex">
              <div class="sanpea-header-title">
                <i class="fa-solid fa-file-invoice-dollar"></i>
                <span>Controle e Execução</span>
              </div>
              <div class="sanpea-toolbar">
                <span class="sanpea-btn-header sanpea-btn-azul"><i class="fas fa-search"></i> Pesquisar</span>
                <span class="sanpea-btn-header sanpea-btn-verde"><i class="fas fa-plus"></i> Novo Empenho</span>
                <span class="sanpea-btn-header sanpea-btn-cinza"><i class="fas fa-eye"></i> Saldo</span>
              </div>
            </div>

            <div class="sanpea-planilha-card">
              <table class="sanpea-grid-table">
                <thead>
                  <tr>
                    <th style="width:14%">PROCESSO</th>
                    <th style="width:12%">CONTRATO</th>
                    <th style="width:11%">VIGÊNCIA</th>
                    <th style="width:24%">FORNECEDOR</th>
                    <th style="width:23%">DESCRIÇÃO DO ITEM</th>
                    <th style="width:8%">SALDO</th>
                    <th style="width:8%">AÇÕES</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="sanpea-alerta-45">
                    <td>014/2026</td>
                    <td>108/2025</td>
                    <td>15/12/2026</td>
                    <td>ALFA DISTRIBUIDORA LTDA (Exemplo)</td>
                    <td>Papel Sulfite A4 75g (Exemplo)</td>
                    <td>420 cx</td>
                    <td><span class="sanpea-btn-acao"><i class="fas fa-list"></i> Ver</span></td>
                  </tr>
                  <tr class="sanpea-alerta-30">
                    <td>019/2026</td>
                    <td>114/2025</td>
                    <td>28/01/2027</td>
                    <td>BETA SUPRIMENTOS EIRELI (Exemplo)</td>
                    <td>Teclado USB Padrão ABNT2 (Exemplo)</td>
                    <td>85 un</td>
                    <td><span class="sanpea-btn-acao"><i class="fas fa-list"></i> Ver</span></td>
                  </tr>
                  <tr>
                    <td>023/2026</td>
                    <td>120/2025</td>
                    <td>10/04/2027</td>
                    <td>GAMA COMERCIAL LTDA (Exemplo)</td>
                    <td>Cartucho Toner Preto Alto Rendimento</td>
                    <td>18 un</td>
                    <td><span class="sanpea-btn-acao"><i class="fas fa-list"></i> Ver</span></td>
                  </tr>
                  ${full ? `
                  <tr>
                    <td>028/2026</td>
                    <td>125/2025</td>
                    <td>30/05/2027</td>
                    <td>DELTA TECNOLOGIA LTDA (Exemplo)</td>
                    <td>Mouse Óptico USB 1000 DPI (Exemplo)</td>
                    <td>120 un</td>
                    <td><span class="sanpea-btn-acao"><i class="fas fa-list"></i> Ver</span></td>
                  </tr>
                  ` : ''}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `,
    },
    {
      pill: 'Controle de Pauta',
      title: 'Controle de Pauta de Aquisições e Estoque',
      sub: 'Unidade de Aquisições dos Armazéns · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--sanpea">
            <div class="sanpea-brand">
              <span class="sanpea-brand-icon"><i class="fa-solid fa-cart-shopping"></i></span>
              <span>Unidade de Aquisições dos Armazéns</span>
            </div>
            <div class="sanpea-menu">
              <a href="#" onclick="return false;">Início</a>
              <a href="#" class="active" onclick="return false;">Compras</a>
              <a href="#" onclick="return false;">Chamamentos</a>
              <a href="#" onclick="return false;">Relatórios</a>
            </div>
            <div class="sanpea-user"><span>Wagner</span> <i class="fa-solid fa-id-badge"></i></div>
          </div>
          <div class="sanpea-main">
            <div class="sanpea-header-flex">
              <div class="sanpea-header-title">
                <i class="fa-solid fa-list-ol"></i>
                <span>Controle de Pauta</span>
              </div>
              <div class="sanpea-toolbar">
                <span class="sanpea-btn-header sanpea-btn-azul"><i class="fas fa-sync"></i> Sincronizar</span>
                <span class="sanpea-btn-header sanpea-btn-cinza"><i class="fas fa-eye-slash"></i> Sazonais</span>
              </div>
            </div>

            <div class="sanpea-planilha-card">
              <table class="sanpea-grid-table">
                <thead>
                  <tr>
                    <th style="width:11%">CÓD. SGP</th>
                    <th style="width:9%">PAUTA</th>
                    <th style="width:14%">GRUPO REF.</th>
                    <th style="width:7%">PRIOR.</th>
                    <th style="width:27%">ITEM</th>
                    <th style="width:12%">SIT. ESTOQUE</th>
                    <th style="width:10%">ÚLTIMO PE</th>
                    <th style="width:10%">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>70142</td>
                    <td>01-ALIM</td>
                    <td>Mercearia Básica</td>
                    <td>A</td>
                    <td>Arroz Polido Tipo 1 - 5kg (Fictício)</td>
                    <td><span style="color:#166534;font-weight:700">Normal</span></td>
                    <td>PE 004/26</td>
                    <td><span style="color:#0C56A4;font-weight:700">Homologado</span></td>
                  </tr>
                  <tr>
                    <td>70188</td>
                    <td>01-ALIM</td>
                    <td>Mercearia Básica</td>
                    <td>A</td>
                    <td>Feijão Preto Tipo 1 - 1kg (Fictício)</td>
                    <td><span style="color:#d97706;font-weight:700">Atenção</span></td>
                    <td>PE 008/26</td>
                    <td><span style="color:#0C56A4;font-weight:700">Em sessão</span></td>
                  </tr>
                  <tr>
                    <td>80415</td>
                    <td>02-LIMP</td>
                    <td>Higiene Geral</td>
                    <td>B</td>
                    <td>Detergente Líquido Neutro 500ml</td>
                    <td><span style="color:#dc2626;font-weight:700">Crítico</span></td>
                    <td>PE 011/26</td>
                    <td><span style="color:#0C56A4;font-weight:700">Publicado</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `,
    },
    {
      pill: 'Gerador .docx',
      title: 'Gerador OOXML de Documentos e Minutas (.docx)',
      sub: 'Unidade de Aquisições dos Armazéns · Simulação com dados fictícios',
      render: (full) => `
        <div class="mock-frame ${full ? 'mock-frame--full' : ''}">
          <div class="mock-nav--sanpea">
            <div class="sanpea-brand">
              <span class="sanpea-brand-icon"><i class="fa-solid fa-cart-shopping"></i></span>
              <span>Unidade de Aquisições dos Armazéns</span>
            </div>
            <div class="sanpea-menu">
              <a href="#" onclick="return false;">Início</a>
              <a href="#" onclick="return false;">Compras</a>
              <a href="#" onclick="return false;">Chamamentos</a>
              <a href="#" class="active" onclick="return false;">Relatórios &amp; Minutas</a>
            </div>
            <div class="sanpea-user"><span>Wagner</span> <i class="fa-solid fa-id-badge"></i></div>
          </div>
          <div class="sanpea-main">
            <div class="sanpea-header-flex">
              <div class="sanpea-header-title">
                <i class="fa-solid fa-file-word"></i>
                <span>Geração Automatizada de Documentos Word (.docx)</span>
              </div>
              <div class="sanpea-toolbar">
                <span class="sanpea-btn-header sanpea-btn-verde"><i class="fas fa-file-word"></i> Gerar .docx</span>
              </div>
            </div>

            <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:12px;font-size:11px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
                <div style="border:1px solid #cbd5e1;border-radius:6px;padding:8px;">
                  <strong style="color:#0C56A4;display:block;margin-bottom:4px;"><i class="fas fa-check-circle"></i> Mapa Comparativo</strong>
                  <span>Gera tabela comparativa com marcas, preços cotados e cálculo de economia direto no formato Office Open XML.</span>
                </div>
                <div style="border:1px solid #cbd5e1;border-radius:6px;padding:8px;">
                  <strong style="color:#166534;display:block;margin-bottom:4px;"><i class="fas fa-check-circle"></i> Atestado de Capacidade</strong>
                  <span>Preenchimento condicional de texto por modalidade de licitação e fornecedor vencedor sem biblioteca externa.</span>
                </div>
              </div>
              <div style="background:#f8fafc;border:1px dashed #cbd5e1;border-radius:6px;padding:8px;color:#475569;">
                <i class="fas fa-code" style="color:#0C56A4;margin-right:6px"></i>
                <strong>Estrutura:</strong> Manipulação direta de XML OOXML no backend Python com tabelas formatadas prontas para assinatura.
              </div>
            </div>
          </div>
        </div>
      `,
    },
  ];

  const state = {
    trama: { mode: 'telas', screenIdx: 0, margin: 60 },
    aquisicoes: { mode: 'telas', screenIdx: 0, simTab: 'mapa' },
    blog: { mode: 'categorias' },
  };

  function formatBRL(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function renderContactsDock() {
    const dock = document.getElementById('contactsDock');
    if (!dock) return;

    dock.innerHTML = '';
    CONTACTS.forEach((item) => {
      const a = document.createElement('a');
      a.className = `contact-logo-btn ${item.colorClass}`;
      a.href = item.href;
      if (!item.href.startsWith('mailto:')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.setAttribute('aria-label', item.title);
      a.setAttribute('data-tooltip', item.title);

      const icon = document.createElement('i');
      icon.className = item.icon;
      icon.setAttribute('aria-hidden', 'true');
      a.appendChild(icon);

      dock.appendChild(a);
    });
  }

  function renderScreensStage(viewport, screens, systemKey) {
    const idx = state[systemKey].screenIdx;
    viewport.innerHTML = `
      <div>${screens[idx].render(false)}</div>
      <div class="stage-footer">
        <div class="stage-pills" role="group" aria-label="Selecionar tela">
          ${screens.map((s, i) => `
            <button type="button" class="stage-pill ${i === idx ? 'active' : ''}" data-screen-idx="${i}">${s.pill}</button>
          `).join('')}
        </div>
        <button type="button" class="expand-btn" data-expand="${systemKey}:${idx}">
          <i class="fa-solid fa-expand" aria-hidden="true"></i> Ampliar
        </button>
      </div>
    `;

    viewport.querySelectorAll('[data-screen-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state[systemKey].screenIdx = Number(btn.getAttribute('data-screen-idx'));
        renderScreensStage(viewport, screens, systemKey);
      });
    });

    const expandBtn = viewport.querySelector('[data-expand]');
    if (expandBtn) {
      expandBtn.addEventListener('click', () => openLightbox(systemKey, idx));
    }
  }

  function renderTramaStage() {
    const viewport = document.getElementById('stage-trama');
    if (!viewport) return;

    if (state.trama.mode === 'telas') {
      renderScreensStage(viewport, TRAMA_SCREENS, 'trama');
      return;
    }

    const materiais = 42.5;
    const maoDeObra = 35.0;
    const custoBase = materiais + maoDeObra;
    const precoSugerido = custoBase * (1 + state.trama.margin / 100);

    viewport.innerHTML = `
      <div>
        <div class="calc-controls">
          <label for="tramaMarginRange">Margem simulada: <strong id="tramaMarginVal">${state.trama.margin}%</strong></label>
          <input id="tramaMarginRange" type="range" min="30" max="120" step="5" value="${state.trama.margin}">
        </div>
        <div class="calc-grid">
          <div class="calc-row"><span>Tecido e aviamentos (Exemplo)</span><span>${formatBRL(materiais)}</span></div>
          <div class="calc-row"><span>Tempo de produção estimado (2h)</span><span>${formatBRL(maoDeObra)}</span></div>
          <div class="calc-row"><span>Custo total base</span><span>${formatBRL(custoBase)}</span></div>
          <div class="calc-row total"><span>Preço de venda sugerido</span><span id="tramaTotalPrice">${formatBRL(precoSugerido)}</span></div>
        </div>
      </div>
      <div class="stage-footer">
        <span style="font-size:12px;color:var(--text-muted);">Simulação de precificação com dados fictícios</span>
      </div>
    `;

    const range = document.getElementById('tramaMarginRange');
    range.addEventListener('input', (e) => {
      state.trama.margin = Number(e.target.value);
      document.getElementById('tramaMarginVal').textContent = `${state.trama.margin}%`;
      document.getElementById('tramaTotalPrice').textContent = formatBRL(custoBase * (1 + state.trama.margin / 100));
    });
  }

  function renderAquisicoesStage() {
    const viewport = document.getElementById('stage-aquisicoes');
    if (!viewport) return;

    if (state.aquisicoes.mode === 'telas') {
      renderScreensStage(viewport, AQUI_SCREENS, 'aquisicoes');
      return;
    }

    viewport.innerHTML = `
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
            <tr><td>Teclado USB</td><td>R$ 85,00</td><td>R$ 72,00</td><td>R$ 79,50</td><td>R$ 84,00</td><td><span class="status-pill status-ok">Alfa</span></td></tr>
            <tr><td>Mouse Sem Fio</td><td>R$ 68,00</td><td>R$ 64,00</td><td>R$ 56,00</td><td>R$ 61,00</td><td><span class="status-pill status-ok">Beta</span></td></tr>
            <tr><td>Monitor 24"</td><td>R$ 890,00</td><td>R$ 830,00</td><td>R$ 845,00</td><td>R$ 798,00</td><td><span class="status-pill status-ok">Gama</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="stage-footer">
        <span style="font-size:12px;color:var(--text-muted);">Mapa comparativo fictício · Economia estimada de 11,2%</span>
      </div>
    `;
  }

  function renderBlogStage() {
    const viewport = document.getElementById('stage-blog');
    if (!viewport) return;

    if (state.blog.mode === 'categorias') {
      viewport.innerHTML = `
        <div class="demo-table-wrap">
          <table class="demo-table">
            <thead>
              <tr><th>Seção</th><th>Conteúdo</th><th>Link</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Artigos</strong></td><td>Lançamentos e ciclos de vida de sistemas</td><td><a href="https://info.wsouza.com.br/categories/artigos" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td></tr>
              <tr><td><strong>Dicas</strong></td><td>Atalhos, utilitários e soluções rápidas</td><td><a href="https://info.wsouza.com.br/categories/dicas" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td></tr>
              <tr><td><strong>Educacional</strong></td><td>Softwares livres voltados ao ensino</td><td><a href="https://info.wsouza.com.br/categories/educacional" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td></tr>
              <tr><td><strong>Tutoriais</strong></td><td>Guias passo a passo de instalação</td><td><a href="https://info.wsouza.com.br/categories/tutoriais" target="_blank" rel="noopener noreferrer" class="status-pill status-info" style="text-decoration:none;">Abrir</a></td></tr>
            </tbody>
          </table>
        </div>
        <div class="stage-footer">
          <span style="font-size:12px;color:var(--text-muted);">132 publicações disponíveis em info.wsouza.com.br</span>
        </div>
      `;
      return;
    }

    viewport.innerHTML = `
      <div class="calc-grid">
        <div class="calc-row"><span><strong>Linux (Debian, Ubuntu, Fedora)</strong><br><small style="color:var(--text-muted)">Instalação, GRUB, temas, ciclo de vida e pacotes</small></span><span class="status-pill status-ok">Ativo</span></div>
        <div class="calc-row"><span><strong>Windows &amp; Ferramentas</strong><br><small style="color:var(--text-muted)">Atualizações, manutenção, backup e utilitários</small></span><span class="status-pill status-ok">Ativo</span></div>
        <div class="calc-row"><span><strong>Android &amp; Aplicativos</strong><br><small style="color:var(--text-muted)">Recursos móveis, navegadores e produtividade</small></span><span class="status-pill status-info">Guias</span></div>
      </div>
      <div class="stage-footer">
        <span style="font-size:12px;color:var(--text-muted);">Gerado estaticamente com Hugo (tema Mainroad)</span>
      </div>
    `;
  }

  function setupStages() {
    document.querySelectorAll('.stage').forEach((stage) => {
      const key = stage.getAttribute('data-stage');
      const btns = stage.querySelectorAll('.stage-mode-btn');
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          btns.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');

          state[key].mode = btn.getAttribute('data-mode');
          if (key === 'trama') renderTramaStage();
          if (key === 'aquisicoes') renderAquisicoesStage();
          if (key === 'blog') renderBlogStage();
        });
      });
    });

    document.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-open-lightbox');
        openLightbox(key, state[key].screenIdx);
      });
    });

    renderTramaStage();
    renderAquisicoesStage();
    renderBlogStage();
  }

  let activeLightboxList = [];
  let activeLightboxIndex = 0;

  function updateLightboxView() {
    const modal = document.getElementById('screenLightbox');
    const titleEl = document.getElementById('lightboxTitle');
    const subEl = document.getElementById('lightboxSub');
    const bodyEl = document.getElementById('lightboxBody');
    const counterEl = document.getElementById('lightboxCounter');
    if (!modal || !activeLightboxList.length) return;

    const item = activeLightboxList[activeLightboxIndex];
    titleEl.textContent = item.title;
    subEl.textContent = item.sub;
    bodyEl.innerHTML = item.render(true);
    counterEl.textContent = `Tela ${activeLightboxIndex + 1} de ${activeLightboxList.length}`;
  }

  function openLightbox(systemKey, index) {
    activeLightboxList = systemKey === 'trama' ? TRAMA_SCREENS : AQUI_SCREENS;
    activeLightboxIndex = index;
    updateLightboxView();
    const modal = document.getElementById('screenLightbox');
    if (modal) modal.classList.add('open');
  }

  function closeLightbox() {
    const modal = document.getElementById('screenLightbox');
    if (modal) modal.classList.remove('open');
  }

  function setupLightbox() {
    const modal = document.getElementById('screenLightbox');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    if (!modal) return;

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => {
      activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
      updateLightboxView();
    });
    nextBtn.addEventListener('click', () => {
      activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxList.length;
      updateLightboxView();
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    });
  }

  renderContactsDock();
  setupStages();
  setupLightbox();
})();
