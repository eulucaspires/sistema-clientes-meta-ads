/**
 * Interface de Relatórios Meta Ads
 * Adiciona filtros de período e geração de relatórios
 */

class MetaAdsReports {
    constructor(metaAPI) {
        this.metaAPI = metaAPI;
        this.currentAccountId = null;
        this.currentClientName = '';
        
        this.init();
    }
    
    init() {
        this.addReportsUI();
        this.bindEvents();
        console.log('📊 Interface de relatórios Meta Ads inicializada');
    }
    
    /**
     * Adiciona UI de relatórios e filtros
     */
    addReportsUI() {
        // Adicionar controles na seção Meta Ads existente
        const metaAdsModal = document.getElementById('meta-campaigns-modal');
        if (metaAdsModal) {
            const modalBody = metaAdsModal.querySelector('.modal-body');
            if (modalBody) {
                const controlsHTML = `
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
                            
                            <!-- Saldo da Conta -->
                            <div class="control-group">
                                <label><i class="fas fa-wallet"></i> Saldo da Conta:</label>
                                <div class="account-balance" id="account-balance-display">
                                    <span class="balance-amount">R$ --,--</span>
                                    <button class="btn btn-sm btn-secondary" id="refresh-balance">
                                        <i class="fas fa-sync-alt"></i> Atualizar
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
                
                // Inserir antes da lista de campanhas
                const campaignsList = modalBody.querySelector('.campaigns-list');
                if (campaignsList) {
                    campaignsList.insertAdjacentHTML('beforebegin', controlsHTML);
                }
            }
        }
    }
    
    /**
     * Vincula eventos dos controles
     */
    bindEvents() {
        // Filtros de período
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('period-filter')) {
                this.handlePeriodFilter(e.target);
            }
        });
        
        // Período customizado
        const applyCustomBtn = document.getElementById('apply-custom-period');
        if (applyCustomBtn) {
            applyCustomBtn.addEventListener('click', () => this.applyCustomPeriod());
        }
        
        // Atualizar saldo
        const refreshBalanceBtn = document.getElementById('refresh-balance');
        if (refreshBalanceBtn) {
            refreshBalanceBtn.addEventListener('click', () => this.refreshAccountBalance());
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
        console.log(`🔍 Aplicando filtro de período: ${period}`);
        
        if (!this.currentAccountId) {
            console.warn('⚠️ Nenhuma conta selecionada');
            return;
        }
        
        // Mostrar loading
        this.showLoading('Carregando dados...');
        
        try {
            // Buscar campanhas com o período específico
            await this.refreshCampaignsWithPeriod(period);
        } catch (error) {
            console.error('Erro ao aplicar filtro:', error);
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
            alert('Por favor, selecione as datas de início e fim.');
            return;
        }
        
        console.log(`📅 Aplicando período customizado: ${startDate} até ${endDate}`);
        
        this.showLoading('Carregando dados do período customizado...');
        
        try {
            await this.refreshCampaignsWithCustomPeriod(startDate, endDate);
        } catch (error) {
            console.error('Erro ao aplicar período customizado:', error);
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Atualiza saldo da conta
     */
    async refreshAccountBalance() {
        if (!this.currentAccountId) return;
        
        console.log('💰 Atualizando saldo da conta...');
        
        try {
            const balanceInfo = await this.metaAPI.getAccountBalance(this.currentAccountId);
            
            if (balanceInfo) {
                const balanceDisplay = document.getElementById('account-balance-display');
                const balanceAmount = balanceDisplay.querySelector('.balance-amount');
                
                if (balanceAmount) {
                    balanceAmount.textContent = `R$ ${balanceInfo.balance.toLocaleString('pt-BR', { 
                        minimumFractionDigits: 2, 
                        maximumFractionDigits: 2 
                    })}`;
                    balanceAmount.style.color = balanceInfo.balance > 0 ? '#238636' : '#da3633';
                }
                
                console.log(`✅ Saldo atualizado: R$ ${balanceInfo.balance.toFixed(2)}`);
            }
        } catch (error) {
            console.error('Erro ao atualizar saldo:', error);
        }
    }
    
    /**
     * Gera relatório dos últimos N dias
     */
    async generateReport(days) {
        if (!this.currentAccountId) {
            alert('Por favor, selecione uma conta de anúncios primeiro.');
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
                alert('Não foi possível gerar o relatório. Verifique se há dados para o período.');
            }
        } catch (error) {
            console.error('Erro ao gerar relatório:', error);
            alert('Erro ao gerar relatório.');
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
            alert('Por favor, selecione o período customizado primeiro.');
            return;
        }
        
        // Calcular número de dias
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        console.log(`📊 Gerando relatório customizado: ${startDate} até ${endDate} (${diffDays} dias)`);
        
        this.showLoading('Gerando relatório customizado...');
        
        // Para relatório customizado, criar um período específico
        // Implementar lógica similar ao gerarRelatorioUltimosDias mas com datas específicas
        alert('Funcionalidade de relatório customizado em desenvolvimento!');
        this.hideLoading();
    }
    
    /**
     * Mostra modal do relatório
     */
    showReportModal(texto, dadosRelatorio) {
        const modal = document.getElementById('report-modal');
        const content = document.getElementById('report-content');
        
        if (modal && content) {
            // Formatar texto para exibição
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
            alert('Relatório copiado para a área de transferência!');
        } catch (error) {
            console.error('Erro ao copiar:', error);
            // Fallback para seleção manual
            const content = document.getElementById('report-content');
            const range = document.createRange();
            range.selectNode(content);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            alert('Texto selecionado. Use Ctrl+C para copiar.');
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
     * Define conta atual
     */
    setCurrentAccount(accountId, clientName = '') {
        this.currentAccountId = accountId;
        this.currentClientName = clientName;
        
        // Atualizar saldo automaticamente
        this.refreshAccountBalance();
    }
    
    /**
     * Mostra loading visual
     */
    showLoading(message) {
        console.log(`⏳ ${message}`);
        
        // Usar o loading overlay do sistema principal se disponível
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            const loadingText = loadingOverlay.querySelector('p');
            if (loadingText) {
                loadingText.textContent = message;
            }
            loadingOverlay.style.display = 'flex';
        } else {
            // Fallback: criar loading próprio
            this.createCustomLoading(message);
        }
    }
    
    /**
     * Esconde loading visual
     */
    hideLoading() {
        console.log('✅ Loading concluído');
        
        // Usar o loading overlay do sistema principal se disponível
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = 'none';
        } else {
            // Remover loading customizado
            const customLoading = document.getElementById('custom-loading');
            if (customLoading) {
                customLoading.remove();
            }
        }
    }
    
    /**
     * Cria loading customizado
     */
    createCustomLoading(message) {
        // Remover loading anterior se existir
        const existingLoading = document.getElementById('custom-loading');
        if (existingLoading) {
            existingLoading.remove();
        }
        
        const loadingDiv = document.createElement('div');
        loadingDiv.id = 'custom-loading';
        loadingDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            color: white;
            font-family: Inter, sans-serif;
        `;
        
        loadingDiv.innerHTML = `
            <div style="text-align: center;">
                <i class="fas fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                <p style="margin: 0; font-size: 1.1rem;">${message}</p>
            </div>
        `;
        
        document.body.appendChild(loadingDiv);
    }
    
    /**
     * Atualiza campanhas com período específico (integração com sistema principal)
     */
    async refreshCampaignsWithPeriod(period) {
        console.log(`🔄 Atualizando campanhas com período: ${period}`);
        
        if (!this.currentAccountId) return;
        
        try {
            // Buscar campanhas
            const campaigns = await this.metaAPI.getCampaigns(this.currentAccountId);
            if (!campaigns) return;
            
            // Buscar insights com período específico
            const insights = await this.metaAPI.getCampaignInsights(this.currentAccountId, { 
                date_preset: period 
            });
            
            if (insights) {
                // Mesclar insights com campanhas
                this.mergeCampaignInsights(campaigns, insights);
                
                // Atualizar exibição
                this.updateCampaignsDisplay(campaigns);
            }
            
        } catch (error) {
            console.error('Erro ao atualizar campanhas com período:', error);
        }
    }
    
    /**
     * Atualiza campanhas com período customizado (integração com sistema principal)
     */
    async refreshCampaignsWithCustomPeriod(startDate, endDate) {
        console.log(`🔄 Atualizando campanhas com período customizado: ${startDate} até ${endDate}`);
        
        if (!this.currentAccountId) return;
        
        try {
            // Buscar campanhas
            const campaigns = await this.metaAPI.getCampaigns(this.currentAccountId);
            if (!campaigns) return;
            
            // Buscar insights com período customizado
            const insights = await this.metaAPI.getCampaignInsightsCustomPeriod(
                this.currentAccountId, 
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
     * Atualiza exibição das campanhas na UI
     */
    updateCampaignsDisplay(campaigns) {
        const campaignsList = document.querySelector('.campaigns-list');
        if (!campaignsList || !campaigns || !window.metaAdsIntegration) return;
        
        // Manter o título e atualizar apenas a lista
        const title = campaignsList.querySelector('h3');
        const titleHTML = title ? title.outerHTML : '<h3>Campanhas Individuais</h3>';
        
        // Usar o método de renderização do sistema principal
        const campaignsHTML = campaigns.map(campaign => 
            window.metaAdsIntegration.renderCampaignItem(campaign)
        ).join('');
        
        campaignsList.innerHTML = titleHTML + campaignsHTML;
    }
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    if (window.metaAdsAPI) {
        window.metaAdsReports = new MetaAdsReports(window.metaAdsAPI);
    }
});

console.log('📊 Interface de relatórios Meta Ads carregada');
