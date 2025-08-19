/**
 * Integração Meta Ads com Sistema de Clientes
 * 
 * Este arquivo extende o ClientManager para incluir funcionalidades
 * da Meta Ads API com design atualizado
 */

class MetaAdsIntegration {
    constructor(clientManager) {
        this.clientManager = clientManager;
        this.metaAPI = window.metaAdsAPI;
        this.accountMappings = this.loadAccountMappings();
        
        this.init();
    }
    
    init() {
        this.addMetaAdsUI();
        this.bindEvents();
        console.log('🔗 Integração Meta Ads inicializada');
    }
    
    /**
     * Adiciona elementos de UI para Meta Ads
     */
    addMetaAdsUI() {
        // Adicionar botão de sincronização no header
        const headerRight = document.querySelector('.header-right');
        if (headerRight) {
            const syncButton = document.createElement('button');
            syncButton.className = 'btn btn-secondary';
            syncButton.id = 'sync-meta-ads-btn';
            syncButton.innerHTML = '<i class="fab fa-facebook"></i> Sincronizar Meta Ads';
            headerRight.insertBefore(syncButton, headerRight.firstChild);
        }
        
        // Adicionar seção Meta Ads no modal de cliente
        const modalBody = document.querySelector('#client-modal .modal-body');
        if (modalBody) {
            const metaSection = document.createElement('div');
            metaSection.className = 'form-section meta-ads-section';
            metaSection.innerHTML = `
                <h3><i class="fab fa-facebook"></i> Meta Ads</h3>
                <div class="form-group">
                    <label for="meta-ad-account-id">ID da Conta de Anúncios:</label>
                    <input type="text" id="meta-ad-account-id" name="metaAdAccountId" placeholder="act_1234567890" class="form-input">
                    <small class="help-text">Digite o ID da conta de anúncios do Meta (ex: act_1234567890)</small>
                </div>
                <div class="meta-ads-data" id="meta-ads-data" style="display: none;">
                    <div class="stats-grid">
                        <div class="stat-item">
                            <i class="fas fa-wallet stat-icon"></i>
                            <div class="stat-content">
                                <span class="stat-label">Saldo Atual</span>
                                <span class="stat-value" id="meta-balance-display">R$ 0,00</span>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-bullhorn stat-icon"></i>
                            <div class="stat-content">
                                <span class="stat-label">Campanhas Ativas</span>
                                <span class="stat-value" id="meta-campaigns-count">0</span>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-chart-line stat-icon"></i>
                            <div class="stat-content">
                                <span class="stat-label" data-label="spend">Gasto (30 dias)</span>
                                <span class="stat-value" id="meta-spend-7d">R$ 0,00</span>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-mouse-pointer stat-icon"></i>
                            <div class="stat-content">
                                <span class="stat-label">CTR Médio</span>
                                <span class="stat-value" id="meta-avg-ctr">0%</span>
                            </div>
                        </div>
                    </div>
                    <div class="meta-actions">
                        <button type="button" class="btn btn-primary" id="view-meta-campaigns-btn">
                            <i class="fas fa-chart-bar"></i> Ver Campanhas Detalhadas
                        </button>
                    </div>
                </div>
            `;
            modalBody.appendChild(metaSection);
        }
    }
    
    /**
     * Configura event listeners
     */
    bindEvents() {
        // Botão de sincronização
        const syncBtn = document.getElementById('sync-meta-ads-btn');
        if (syncBtn) {
            syncBtn.addEventListener('click', () => this.syncAllClients());
        }
        
        // Campo de ID da conta
        const accountIdInput = document.getElementById('meta-ad-account-id');
        if (accountIdInput) {
            accountIdInput.addEventListener('blur', () => this.loadMetaData());
        }
        
        // Botão ver campanhas
        const viewCampaignsBtn = document.getElementById('view-meta-campaigns-btn');
        if (viewCampaignsBtn) {
            viewCampaignsBtn.addEventListener('click', () => this.showCampaignsModal());
        }
    }
    
    /**
     * Carrega dados do Meta Ads para o cliente atual
     */
    async loadMetaData() {
        const accountIdInput = document.getElementById('meta-ad-account-id');
        const metaDataSection = document.getElementById('meta-ads-data');
        
        if (!accountIdInput || !accountIdInput.value.trim()) {
            metaDataSection.style.display = 'none';
            return;
        }
        
        const accountId = accountIdInput.value.trim();
        
        try {
            // Mostrar loading
            this.showLoading('Carregando dados do Meta Ads...');
            
            // Buscar dados da conta
            const clientData = await this.metaAPI.getClientData(accountId);
            
            if (clientData) {
                this.updateMetaDataDisplay(clientData);
                metaDataSection.style.display = 'block';
                
                // Armazenar dados para uso posterior
                this.currentMetaData = clientData;
            } else {
                this.showError('Não foi possível carregar dados da conta Meta Ads');
                metaDataSection.style.display = 'none';
            }
        } catch (error) {
            console.error('Erro ao carregar dados Meta Ads:', error);
            this.showError('Erro ao conectar com a API do Meta Ads');
            metaDataSection.style.display = 'none';
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Atualiza a exibição dos dados Meta Ads
     */
    updateMetaDataDisplay(clientData) {
        const { account, campaigns, summary, accountInsights } = clientData;
        
        // Saldo da conta
        if (account) {
            document.getElementById('meta-balance-display').textContent = 
                `R$ ${account.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        }
        
        // Número de campanhas ativas
        const activeCampaigns = campaigns.filter(c => c.status === 'ACTIVE').length;
        document.getElementById('meta-campaigns-count').textContent = activeCampaigns;
        
        // Gasto dos últimos 30 dias (usando dados da conta se disponível)
        const spendAmount = accountInsights ? 
            parseFloat(accountInsights.spend || 0) : 
            summary.totalSpend;
        
        document.getElementById('meta-spend-7d').textContent = 
            `R$ ${spendAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        
        // Atualizar label para refletir período correto
        const spendLabel = document.querySelector('[data-label="spend"]');
        if (spendLabel) {
            spendLabel.textContent = "Gasto (30 dias)";
        }
        
        // CTR médio
        const ctrValue = accountInsights ? 
            ((parseFloat(accountInsights.clicks || 0) / parseFloat(accountInsights.impressions || 1)) * 100).toFixed(2) :
            summary.avgCTR;
        
        document.getElementById('meta-avg-ctr').textContent = `${ctrValue}%`;
    }
    
    /**
     * Sincroniza dados de todos os clientes
     */
    async syncAllClients() {
        const clients = this.clientManager.clients.filter(client => client.metaAdAccountId);
        
        if (clients.length === 0) {
            this.showInfo('Nenhum cliente com conta Meta Ads configurada');
            return;
        }
        
        this.showLoading(`Sincronizando ${clients.length} cliente(s)...`);
        
        let successCount = 0;
        let errorCount = 0;
        
        for (const client of clients) {
            try {
                const balance = await this.metaAPI.getAccountBalance(client.metaAdAccountId);
                if (balance) {
                    // Atualizar saldo Meta no cliente
                    client.metaBalance = balance.balance;
                    successCount++;
                } else {
                    errorCount++;
                }
            } catch (error) {
                console.error(`Erro ao sincronizar cliente ${client.name}:`, error);
                errorCount++;
            }
        }
        
        // Salvar alterações
        this.clientManager.saveToStorage();
        this.clientManager.renderClients();
        
        this.hideLoading();
        
        if (successCount > 0) {
            this.showSuccess(`${successCount} cliente(s) sincronizado(s) com sucesso!`);
        }
        
        if (errorCount > 0) {
            this.showError(`Erro ao sincronizar ${errorCount} cliente(s)`);
        }
    }
    
    /**
     * Exibe modal com campanhas do cliente
     */
    async showCampaignsModal() {
        const accountIdInput = document.getElementById('meta-ad-account-id');
        if (!accountIdInput || !accountIdInput.value.trim()) {
            this.showError('Por favor, insira o ID da conta de anúncios primeiro');
            return;
        }
        
        const accountId = accountIdInput.value.trim();
        const clientNameInput = document.getElementById('client-name');
        const clientName = clientNameInput ? clientNameInput.value : '';
        
        // Carregar dados se necessário
        if (!this.currentMetaData) {
            await this.loadMetaData();
        }
        
        if (!this.currentMetaData || !this.currentMetaData.campaigns) {
            this.showError('Não foi possível carregar os dados do Meta Ads');
            return;
        }
        
        const { campaigns, accountInsights } = this.currentMetaData;
        
        const modalHTML = `
            <div id="meta-campaigns-modal" class="modal meta-campaigns-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2><i class="fab fa-facebook"></i> Campanhas Meta Ads</h2>
                        <button type="button" class="modal-close" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        ${accountInsights ? `
                        <div class="account-summary">
                            <h3>Resumo da Conta (30 dias)</h3>
                            <div class="stats-grid">
                                <div class="stat-item">
                                    <i class="fas fa-chart-line stat-icon"></i>
                                    <div class="stat-content">
                                        <span class="stat-label">Gasto Total</span>
                                        <span class="stat-value">R$ ${parseFloat(accountInsights.spend || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                                    </div>
                                </div>
                                <div class="stat-item">
                                    <i class="fas fa-eye stat-icon"></i>
                                    <div class="stat-content">
                                        <span class="stat-label">Impressões</span>
                                        <span class="stat-value">${parseInt(accountInsights.impressions || 0).toLocaleString('pt-BR')}</span>
                                    </div>
                                </div>
                                <div class="stat-item">
                                    <i class="fas fa-mouse-pointer stat-icon"></i>
                                    <div class="stat-content">
                                        <span class="stat-label">Cliques</span>
                                        <span class="stat-value">${parseInt(accountInsights.clicks || 0).toLocaleString('pt-BR')}</span>
                                    </div>
                                </div>
                                <div class="stat-item">
                                    <i class="fas fa-percentage stat-icon"></i>
                                    <div class="stat-content">
                                        <span class="stat-label">CTR</span>
                                        <span class="stat-value">${accountInsights.ctr ? parseFloat(accountInsights.ctr).toFixed(2) : '0.00'}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ` : ''}
                        
                        <!-- Controles de Relatórios -->
                        <div class="meta-reports-controls" style="margin-bottom: 1.5rem;">
                            <div class="reports-header">
                                <h4><i class="fas fa-chart-bar"></i> Relatórios e Filtros</h4>
                            </div>
                            
                            <div class="controls-grid">
                                <!-- Filtros de Período -->
                                <div class="control-group">
                                    <label><i class="fas fa-calendar-alt"></i> Período:</label>
                                    <div class="period-buttons">
                                        <button class="btn btn-sm period-filter" data-period="today">Hoje</button>
                                        <button class="btn btn-sm period-filter" data-period="yesterday">Ontem</button>
                                        <button class="btn btn-sm period-filter active" data-period="this_month">Este Mês</button>
                                        <button class="btn btn-sm period-filter" data-period="last_month">Mês Passado</button>
                                    </div>
                                </div>
                                
                                <!-- Período Customizado -->
                                <div class="control-group">
                                    <label><i class="fas fa-calendar-day"></i> Período Customizado:</label>
                                    <div class="custom-period">
                                        <input type="date" id="start-date" class="form-input">
                                        <span>até</span>
                                        <input type="date" id="end-date" class="form-input">
                                        <button class="btn btn-sm btn-secondary" id="apply-custom-period">Aplicar</button>
                                    </div>
                                </div>
                                
                                <!-- Informações da Conta -->
                                <div class="control-group">
                                    <label><i class="fas fa-credit-card"></i> Informações da Conta:</label>
                                    <div class="account-info-display" id="account-info-display">
                                        <div class="account-info-item">
                                            <span class="account-info-label">Gasto Total:</span>
                                            <span class="account-info-value negative" id="amount-spent">R$ --,--</span>
                                        </div>
                                        <div class="account-info-item">
                                            <span class="account-info-label">Limite de Gasto:</span>
                                            <span class="account-info-value" id="spend-cap">R$ --,--</span>
                                        </div>
                                        <div class="account-info-item">
                                            <span class="account-info-label">Disponível:</span>
                                            <span class="account-info-value positive" id="available-spend">R$ --,--</span>
                                        </div>
                                        <button class="btn btn-sm btn-secondary" id="refresh-account-info">
                                            <i class="fas fa-sync-alt"></i> Atualizar Informações
                                        </button>
                                    </div>
                                </div>
                                
                                <!-- Botões de Relatório -->
                                <div class="control-group">
                                    <label><i class="fas fa-file-alt"></i> Gerar Relatório:</label>
                                    <div class="report-buttons">
                                        <button class="btn btn-primary" id="generate-7days-report">
                                            <i class="fas fa-calendar-week"></i> Últimos 7 Dias
                                        </button>
                                        <button class="btn btn-primary" id="generate-30days-report">
                                            <i class="fas fa-calendar-month"></i> Últimos 30 Dias
                                        </button>
                                        <button class="btn btn-secondary" id="generate-custom-report">
                                            <i class="fas fa-cog"></i> Período Customizado
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="campaigns-list">
                            <h3>Campanhas Individuais</h3>
                            ${campaigns.map(campaign => this.renderCampaignItem(campaign)).join('')}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').style.display='none'">
                            Fechar
                        </button>
                        <a href="https://business.facebook.com/adsmanager" target="_blank" class="btn btn-primary">
                            <i class="fab fa-facebook"></i> Abrir Gerenciador de Anúncios
                        </a>
                    </div>
                </div>
            </div>
            
            <!-- Modal de Relatório -->
            <div id="report-modal" class="modal" style="display: none;">
                <div class="modal-content report-modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-file-alt"></i> Relatório Gerado</h3>
                        <button class="close-btn" onclick="document.getElementById('report-modal').style.display='none'">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="report-actions">
                            <button class="btn btn-primary" id="copy-report">
                                <i class="fas fa-copy"></i> Copiar Texto
                            </button>
                            <button class="btn btn-secondary" id="whatsapp-report">
                                <i class="fab fa-whatsapp"></i> Enviar WhatsApp
                            </button>
                        </div>
                        <div class="report-content" id="report-content">
                            <!-- Conteúdo do relatório será inserido aqui -->
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remover modal existente
        const existingModal = document.getElementById('meta-campaigns-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Adicionar novo modal
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        const modal = document.getElementById('meta-campaigns-modal');
        modal.style.display = 'block';
        
        // Configurar interface de relatórios
        this.setupReportsInterface(accountId, clientName);
    }
    
    /**
     * Renderiza um item de campanha com funil específico por tipo
     */
    renderCampaignItem(campaign) {
        const { insights } = campaign;
        const statusClass = campaign.status === 'ACTIVE' ? 'active' : 'paused';
        const statusIcon = campaign.status === 'ACTIVE' ? 'fas fa-play-circle' : 'fas fa-pause-circle';
        
        // Verificar se temos dados do funil
        const hasFunnelData = insights && insights.funil_data;
        
        if (hasFunnelData) {
            return this.renderCampaignWithFunnel(campaign, insights, statusClass, statusIcon);
        } else {
            return this.renderCampaignDefault(campaign, insights, statusClass, statusIcon);
        }
    }

    /**
     * Renderiza campanha com dados do funil específico
     */
    renderCampaignWithFunnel(campaign, insights, statusClass, statusIcon) {
        const { funil_data } = insights;
        const tipoCampanha = funil_data.tipo;
        const funil = funil_data.funil;
        const metricas = funil_data.metricas;

        // Ícone baseado no tipo de campanha
        const tipoIcon = tipoCampanha.includes('MENSAGENS') ? 'fab fa-whatsapp' : 'fas fa-user-plus';
        
        return `
            <div class="campaign-item campaign-${tipoCampanha.toLowerCase().replace(/[^a-z]/g, '-')}">
                <div class="campaign-header">
                    <div class="campaign-name">
                        <i class="${statusIcon}"></i>
                        ${campaign.name}
                        <span class="campaign-type"><i class="${tipoIcon}"></i> ${tipoCampanha}</span>
                    </div>
                    <div class="campaign-status ${statusClass}">${campaign.status}</div>
                </div>
                
                <!-- Funil de Conversão -->
                <div class="campaign-funnel">
                    <h4><i class="fas fa-filter"></i> Funil de Conversão</h4>
                    <div class="funnel-stages">
                        ${Object.entries(funil).map(([key, stage]) => `
                            <div class="funnel-stage">
                                <div class="stage-bar">
                                    <div class="stage-progress" style="width: ${stage.percentual}%"></div>
                                </div>
                                <div class="stage-info">
                                    <span class="stage-label">${stage.label}</span>
                                    <span class="stage-value">${stage.valor.toLocaleString('pt-BR')}</span>
                                    <span class="stage-percent">${stage.percentual}%</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Métricas Principais -->
                <div class="campaign-metrics">
                    <div class="metric-item highlight">
                        <i class="fas fa-dollar-sign"></i>
                        <div class="metric-content">
                            <span class="metric-label">Valor Gasto</span>
                            <span class="metric-value">${metricas.valor_gasto}</span>
                        </div>
                    </div>
                    
                    ${tipoCampanha.includes('MENSAGENS') ? `
                    <div class="metric-item">
                        <i class="fas fa-comments"></i>
                        <div class="metric-content">
                            <span class="metric-label">Conversas Iniciadas</span>
                            <span class="metric-value">${metricas.conversas_iniciadas}</span>
                        </div>
                    </div>
                    <div class="metric-item">
                        <i class="fas fa-calculator"></i>
                        <div class="metric-content">
                            <span class="metric-label">Custo/Conversa</span>
                            <span class="metric-value">${metricas.custo_por_conversa}</span>
                        </div>
                    </div>
                    ` : `
                    <div class="metric-item">
                        <i class="fas fa-user-check"></i>
                        <div class="metric-content">
                            <span class="metric-label">Visitas ao Perfil</span>
                            <span class="metric-value">${metricas.visitas_perfil}</span>
                        </div>
                    </div>
                    <div class="metric-item">
                        <i class="fas fa-calculator"></i>
                        <div class="metric-content">
                            <span class="metric-label">Custo/Visita</span>
                            <span class="metric-value">${metricas.custo_por_visita}</span>
                        </div>
                    </div>
                    `}

                    <div class="metric-item">
                        <i class="fas fa-mouse-pointer"></i>
                        <div class="metric-content">
                            <span class="metric-label">CPC</span>
                            <span class="metric-value">${metricas.cpc}</span>
                        </div>
                    </div>
                    
                    <div class="metric-item">
                        <i class="fas fa-users"></i>
                        <div class="metric-content">
                            <span class="metric-label">Alcance</span>
                            <span class="metric-value">${metricas.alcance}</span>
                        </div>
                    </div>
                </div>
                
                ${insights.date_range_used ? `
                <div class="campaign-period">
                    <small><i class="fas fa-calendar"></i> Período: ${insights.date_range_used.replace('last_', 'últimos ').replace('_days', ' dias')}</small>
                </div>
                ` : ''}
            </div>
        `;
    }

    /**
     * Renderiza campanha com dados padrão (fallback)
     */
    renderCampaignDefault(campaign, insights, statusClass, statusIcon) {
        return `
            <div class="campaign-item campaign-default">
                <div class="campaign-header">
                    <div class="campaign-name">
                        <i class="${statusIcon}"></i>
                        ${campaign.name}
                    </div>
                    <div class="campaign-status ${statusClass}">${campaign.status}</div>
                </div>
                <div class="campaign-metrics">
                    <div class="metric-item">
                        <i class="fas fa-chart-line"></i>
                        <div class="metric-content">
                            <span class="metric-label">Gasto</span>
                            <span class="metric-value">R$ ${insights ? parseFloat(insights.spend || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}</span>
                        </div>
                    </div>
                    <div class="metric-item">
                        <i class="fas fa-eye"></i>
                        <div class="metric-content">
                            <span class="metric-label">Impressões</span>
                            <span class="metric-value">${insights ? parseInt(insights.impressions || 0).toLocaleString('pt-BR') : '0'}</span>
                        </div>
                    </div>
                    <div class="metric-item">
                        <i class="fas fa-mouse-pointer"></i>
                        <div class="metric-content">
                            <span class="metric-label">Cliques</span>
                            <span class="metric-value">${insights ? parseInt(insights.clicks || 0).toLocaleString('pt-BR') : '0'}</span>
                        </div>
                    </div>
                    <div class="metric-item">
                        <i class="fas fa-percentage"></i>
                        <div class="metric-content">
                            <span class="metric-label">CTR</span>
                            <span class="metric-value">${insights ? parseFloat(insights.ctr || 0).toFixed(2) : '0.00'}%</span>
                        </div>
                    </div>
                </div>
                ${insights && insights.date_range_used ? `
                <div class="campaign-period">
                    <small><i class="fas fa-calendar"></i> Período: ${insights.date_range_used.replace('last_', 'últimos ').replace('_days', ' dias')}</small>
                </div>
                ` : ''}
            </div>
        `;
    }
    
    /**
     * Carrega mapeamentos de conta salvos
     */
    loadAccountMappings() {
        const saved = localStorage.getItem('metaAdsAccountMappings');
        return saved ? JSON.parse(saved) : {};
    }
    
    /**
     * Salva mapeamentos de conta
     */
    saveAccountMappings() {
        localStorage.setItem('metaAdsAccountMappings', JSON.stringify(this.accountMappings));
    }
    
    /**
     * Exibe mensagem de loading
     */
    showLoading(message) {
        console.log('⏳', message);
        // TODO: Implementar loading spinner visual
    }
    
    /**
     * Esconde loading
     */
    hideLoading() {
        // TODO: Implementar esconder loading
    }
    
    /**
     * Exibe mensagem de sucesso
     */
    showSuccess(message) {
        console.log('✅', message);
        this.showToast(message, 'success');
    }
    
    /**
     * Exibe mensagem de erro
     */
    showError(message) {
        console.log('❌', message);
        this.showToast(message, 'error');
    }
    
    /**
     * Exibe mensagem informativa
     */
    showInfo(message) {
        console.log('ℹ️', message);
        this.showToast(message, 'info');
    }
    
    /**
     * Configura interface de relatórios
     */
    setupReportsInterface(accountId, clientName) {
        this.currentAccountId = accountId;
        this.currentClientName = clientName;
        
        // Aguardar um frame para garantir que o DOM foi atualizado
        requestAnimationFrame(() => {
            this.bindReportEvents();
            this.refreshAccountInfo();
        });
    }
    
    /**
     * Vincula eventos dos controles de relatório
     */
    bindReportEvents() {
        // Filtros de período
        document.querySelectorAll('.period-filter').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handlePeriodFilter(e.target);
            });
        });
        
        // Período customizado
        const applyCustomBtn = document.getElementById('apply-custom-period');
        if (applyCustomBtn) {
            applyCustomBtn.addEventListener('click', () => this.applyCustomPeriod());
        }
        
        // Atualizar informações da conta
        const refreshAccountBtn = document.getElementById('refresh-account-info');
        if (refreshAccountBtn) {
            refreshAccountBtn.addEventListener('click', () => this.refreshAccountInfo());
        }
        
        // Botões de relatório
        const generate7DaysBtn = document.getElementById('generate-7days-report');
        if (generate7DaysBtn) {
            generate7DaysBtn.addEventListener('click', () => this.generateReport(7));
        }
        
        const generate30DaysBtn = document.getElementById('generate-30days-report');
        if (generate30DaysBtn) {
            generate30DaysBtn.addEventListener('click', () => this.generateReport(30));
        }
        
        const generateCustomBtn = document.getElementById('generate-custom-report');
        if (generateCustomBtn) {
            generateCustomBtn.addEventListener('click', () => this.generateCustomReport());
        }
        
        // Ações do relatório
        const copyReportBtn = document.getElementById('copy-report');
        if (copyReportBtn) {
            copyReportBtn.addEventListener('click', () => this.copyReport());
        }
        
        const whatsappReportBtn = document.getElementById('whatsapp-report');
        if (whatsappReportBtn) {
            whatsappReportBtn.addEventListener('click', () => this.sendToWhatsApp());
        }
    }
    
    /**
     * Manipula filtro de período
     */
    handlePeriodFilter(button) {
        // Remover active de todos os botões
        document.querySelectorAll('.period-filter').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Adicionar active ao botão clicado
        button.classList.add('active');
        
        // Aplicar filtro
        const period = button.dataset.period;
        this.applyPeriodFilter(period);
    }
    
    /**
     * Aplica filtro de período às campanhas
     */
    async applyPeriodFilter(period) {
        console.log(`� Aplicando filtro de período: ${period}`);
        
        if (!this.currentAccountId) return;
        
        this.showLoading('Carregando dados...');
        
        try {
            await this.updateCampaignsWithPeriod(this.currentAccountId, period);
        } catch (error) {
            console.error('Erro ao aplicar filtro:', error);
            this.showError('Erro ao aplicar filtro de período');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Aplica período customizado
     */
    async applyCustomPeriod() {
        const startDate = document.getElementById('start-date').value;
        const endDate = document.getElementById('end-date').value;
        
        if (!startDate || !endDate) {
            this.showError('Por favor, selecione as datas de início e fim.');
            return;
        }
        
        console.log(`📅 Aplicando período customizado: ${startDate} até ${endDate}`);
        
        this.showLoading('Carregando dados do período customizado...');
        
        try {
            await this.updateCampaignsWithCustomPeriod(this.currentAccountId, startDate, endDate);
        } catch (error) {
            console.error('Erro ao aplicar período customizado:', error);
            this.showError('Erro ao aplicar período customizado');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Atualiza informações da conta (gasto, limite, etc.)
     */
    async refreshAccountInfo() {
        if (!this.currentAccountId) return;
        
        console.log('� Atualizando informações da conta...');
        
        try {
            const accountInfo = await this.metaAPI.getAccountBalance(this.currentAccountId);
            
            if (accountInfo) {
                // Atualizar gasto total
                const amountSpentEl = document.getElementById('amount-spent');
                if (amountSpentEl) {
                    amountSpentEl.textContent = accountInfo.amountSpentFormatted;
                }
                
                // Atualizar limite de gasto
                const spendCapEl = document.getElementById('spend-cap');
                if (spendCapEl) {
                    spendCapEl.textContent = accountInfo.spendCapFormatted;
                }
                
                // Atualizar disponível
                const availableEl = document.getElementById('available-spend');
                if (availableEl && accountInfo.availableSpend !== null) {
                    const availableFormatted = `R$ ${accountInfo.availableSpend.toLocaleString('pt-BR', { 
                        minimumFractionDigits: 2, 
                        maximumFractionDigits: 2 
                    })}`;
                    availableEl.textContent = availableFormatted;
                    availableEl.className = accountInfo.availableSpend > 0 ? 'account-info-value positive' : 'account-info-value negative';
                } else if (availableEl) {
                    availableEl.textContent = 'Sem limite';
                    availableEl.className = 'account-info-value';
                }
                
                console.log(`✅ Informações atualizadas - Gasto: ${accountInfo.amountSpentFormatted}`);
            }
        } catch (error) {
            console.error('Erro ao atualizar informações da conta:', error);
            this.showError('Erro ao buscar informações da conta');
        }
    }
    
    /**
     * Gera relatório dos últimos N dias
     */
    async generateReport(days) {
        if (!this.currentAccountId) {
            this.showError('Por favor, selecione uma conta de anúncios primeiro.');
            return;
        }
        
        console.log(`📊 Gerando relatório dos últimos ${days} dias...`);
        
        this.showLoading(`Gerando relatório dos últimos ${days} dias...`);
        
        try {
            const relatorio = await this.metaAPI.gerarRelatorioUltimosDias(this.currentAccountId, days);
            
            if (relatorio) {
                const textoRelatorio = this.metaAPI.formatarRelatorioTexto(relatorio, this.currentClientName);
                this.showReportModal(textoRelatorio, relatorio);
            } else {
                this.showError('Não foi possível gerar o relatório. Verifique se há dados para o período.');
            }
        } catch (error) {
            console.error('Erro ao gerar relatório:', error);
            this.showError('Erro ao gerar relatório.');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Gera relatório customizado
     */
    async generateCustomReport() {
        const startDate = document.getElementById('start-date').value;
        const endDate = document.getElementById('end-date').value;
        
        if (!startDate || !endDate) {
            this.showError('Por favor, selecione o período customizado primeiro.');
            return;
        }
        
        // Calcular número de dias
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        console.log(`📊 Gerando relatório customizado: ${startDate} até ${endDate} (${diffDays} dias)`);
        
        this.showLoading('Gerando relatório customizado...');
        
        try {
            const relatorio = await this.metaAPI.gerarRelatorioUltimosDias(this.currentAccountId, diffDays);
            
            if (relatorio) {
                const textoRelatorio = this.metaAPI.formatarRelatorioTexto(relatorio, this.currentClientName);
                this.showReportModal(textoRelatorio, relatorio);
            } else {
                this.showError('Não foi possível gerar o relatório customizado.');
            }
        } catch (error) {
            console.error('Erro ao gerar relatório customizado:', error);
            this.showError('Erro ao gerar relatório customizado.');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Mostra modal do relatório
     */
    showReportModal(texto, dadosRelatorio) {
        const modal = document.getElementById('report-modal');
        const content = document.getElementById('report-content');
        
        if (modal && content) {
            content.innerHTML = `<pre style="white-space: pre-wrap; font-family: inherit;">${texto}</pre>`;
            
            // Salvar dados para ações
            this.currentReport = {
                texto: texto,
                dados: dadosRelatorio
            };
            
            modal.style.display = 'block';
        }
    }
    
    /**
     * Copia relatório para clipboard
     */
    async copyReport() {
        if (!this.currentReport) return;
        
        try {
            await navigator.clipboard.writeText(this.currentReport.texto);
            this.showSuccess('Relatório copiado para a área de transferência!');
        } catch (error) {
            console.error('Erro ao copiar:', error);
            // Fallback para seleção manual
            const content = document.getElementById('report-content');
            if (content) {
                const range = document.createRange();
                range.selectNode(content);
                window.getSelection().removeAllRanges();
                window.getSelection().addRange(range);
                this.showInfo('Texto selecionado. Use Ctrl+C para copiar.');
            }
        }
    }
    
    /**
     * Envia relatório para WhatsApp
     */
    sendToWhatsApp() {
        if (!this.currentReport) return;
        
        const texto = encodeURIComponent(this.currentReport.texto);
        const url = `https://web.whatsapp.com/send?text=${texto}`;
        window.open(url, '_blank');
    }
    
    /**
     * Atualiza campanhas com período customizado
     */
    async updateCampaignsWithCustomPeriod(accountId, startDate, endDate) {
        try {
            // Buscar campanhas
            const campaigns = await this.metaAPI.getCampaigns(accountId);
            if (!campaigns) return;
            
            // Buscar insights com período customizado
            const insights = await this.metaAPI.getCampaignInsightsCustomPeriod(
                accountId, 
                startDate, 
                endDate
            );
            
            if (insights) {
                // Mesclar insights com campanhas
                this.mergeCampaignInsights(campaigns, insights);
                
                // Atualizar exibição
                this.updateCampaignsDisplay(campaigns);
            }
            
        } catch (error) {
            console.error('Erro ao atualizar campanhas com período customizado:', error);
        }
    }
    
    /**
     * Atualiza campanhas com filtro de período
     */
    async updateCampaignsWithPeriod(accountId, period) {
        try {
            console.log(`🔍 Atualizando campanhas com período: ${period}`);
            
            this.showLoading(`Carregando campanhas (${period})...`);
            
            // Buscar campanhas com insights do período específico
            const campaigns = await this.metaAPI.getCampaigns(accountId);
            if (!campaigns || campaigns.length === 0) {
                console.log('⚠️ Nenhuma campanha encontrada');
                return;
            }
            
            // Buscar insights para cada campanha com o período específico
            const campaignsWithInsights = [];
            
            for (const campaign of campaigns) {
                try {
                    console.log(`📊 Buscando insights para: ${campaign.name}`);
                    
                    // Usar a função original que já funciona, mas com período específico
                    const insights = await this.metaAPI.getCampaignInsights(campaign.id, { date_preset: period });
                    
                    if (insights) {
                        campaign.insights = insights;
                        campaignsWithInsights.push(campaign);
                        console.log(`✅ Insights encontrados para: ${campaign.name}`);
                    } else {
                        console.log(`⚠️ Sem dados para: ${campaign.name} no período ${period}`);
                    }
                } catch (error) {
                    console.error(`❌ Erro na campanha ${campaign.name}:`, error);
                }
            }
            
            // Atualizar a exibição das campanhas
            if (campaignsWithInsights.length > 0) {
                this.updateCampaignsDisplay(campaignsWithInsights);
                console.log(`✅ Atualização concluída - ${campaignsWithInsights.length} campanhas com dados`);
            } else {
                console.log('⚠️ Nenhuma campanha com dados para o período');
                this.showError(`Nenhuma campanha com dados para o período ${period}`);
            }
            
        } catch (error) {
            console.error('Erro ao atualizar campanhas:', error);
            this.showError('Erro ao atualizar campanhas');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Mescla insights com campanhas
     */
    mergeCampaignInsights(campaigns, insights) {
        campaigns.forEach(campaign => {
            const campaignInsight = insights.find(insight => insight.campaign_id === campaign.id);
            if (campaignInsight) {
                campaign.insights = campaignInsight;
            }
        });
    }
    
    /**
     * Atualiza exibição das campanhas
     */
    updateCampaignsDisplay(campaigns) {
        const campaignsList = document.querySelector('.campaigns-list');
        if (campaignsList && campaigns) {
            // Manter o título e atualizar apenas a lista
            const title = campaignsList.querySelector('h3');
            const titleHTML = title ? title.outerHTML : '<h3>Campanhas Individuais</h3>';
            
            campaignsList.innerHTML = titleHTML + campaigns.map(campaign => this.renderCampaignItem(campaign)).join('');
        }
    }
    
    /**
     * Exibe toast notification
     */
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `meta-toast ${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Remover após 4 segundos
        setTimeout(() => {
            toast.remove();
        }, 4000);
    }
}

// Inicializar integração quando ClientManager estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    // Aguardar um pouco para garantir que ClientManager foi inicializado
    setTimeout(() => {
        if (window.clientManager) {
            window.metaAdsIntegration = new MetaAdsIntegration(window.clientManager);
        }
    }, 1000);
});
