/**
 * Integração Meta Ads com Sistema de Clientes
 *
 * Este arquivo extende o ClientManager para incluir funcionalidades
 * da Meta Ads API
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
    console.log("🔗 Integração Meta Ads inicializada");
  }

  /**
   * Adiciona elementos de UI para Meta Ads
   */
  addMetaAdsUI() {
    // Adicionar botão de sincronização no header
    const headerRight = document.querySelector(".header-right");
    if (headerRight) {
      const syncButton = document.createElement("button");
      syncButton.className = "btn btn-secondary";
      syncButton.id = "sync-meta-ads-btn";
      syncButton.innerHTML =
        '<i class="fab fa-facebook"></i> Sincronizar Meta Ads';
      headerRight.insertBefore(syncButton, headerRight.firstChild);
    }

    // Adicionar seção Meta Ads no modal de cliente
    const modalBody = document.querySelector("#client-modal .modal-body");
    if (modalBody) {
      const metaSection = document.createElement("div");
      metaSection.className = "form-section meta-ads-section";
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
                            <i class="fas fa-wallet"></i>
                            <div class="stat-content">
                                <span class="stat-label">Saldo Atual</span>
                                <span class="stat-value" id="meta-balance-display">R$ 0,00</span>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-bullhorn"></i>
                            <div class="stat-content">
                                <span class="stat-label">Campanhas Ativas</span>
                                <span class="stat-value" id="meta-campaigns-count">0</span>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-chart-line"></i>
                            <div class="stat-content">
                                <span class="stat-label" data-label="spend">Gasto (30 dias)</span>
                                <span class="stat-value" id="meta-spend-7d">R$ 0,00</span>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-mouse-pointer"></i>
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
                    </button>
                </div>
            `;
      modalBody.appendChild(metaSection);
    }

    // Adicionar CSS para os novos elementos
    this.addMetaAdsStyles();
  }

  /**
   * Adiciona estilos CSS para Meta Ads
   */
  addMetaAdsStyles() {
    const styles = `
            <style>
                .meta-ads-section {
                    border-top: 1px solid var(--border-color);
                    padding-top: 1rem;
                    margin-top: 1rem;
                }
                
                .meta-stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
                    gap: 1rem;
                    margin: 1rem 0;
                }
                
                .stat-card {
                    background: var(--surface-color);
                    padding: 1rem;
                    border-radius: 8px;
                    border: 1px solid var(--border-color);
                    text-align: center;
                }
                
                .stat-label {
                    font-size: 0.8rem;
                    color: var(--text-secondary);
                    margin-bottom: 0.5rem;
                }
                
                .stat-value {
                    font-size: 1.2rem;
                    font-weight: 600;
                    color: var(--text-primary);
                }
                
                .help-text {
                    font-size: 0.8rem;
                    color: var(--text-secondary);
                    margin-top: 0.25rem;
                    display: block;
                }
                
                .meta-campaigns-modal .campaigns-list {
                    max-height: 400px;
                    overflow-y: auto;
                }
                
                .campaign-item {
                    background: var(--surface-color);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    padding: 1rem;
                    margin-bottom: 1rem;
                }
                
                .campaign-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 0.5rem;
                }
                
                .campaign-name {
                    font-weight: 600;
                    color: var(--text-primary);
                }
                
                .campaign-status {
                    padding: 0.25rem 0.5rem;
                    border-radius: 4px;
                    font-size: 0.8rem;
                    font-weight: 500;
                }
                
                .campaign-status.active {
                    background: var(--success-bg);
                    color: var(--success-color);
                }
                
                .campaign-status.paused {
                    background: var(--warning-bg);
                    color: var(--warning-color);
                }
                
                .campaign-metrics {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
                    gap: 0.5rem;
                    font-size: 0.9rem;
                }
                
                .btn.btn-facebook {
                    background: #1877f2;
                    color: white;
                }
                
                .btn.btn-facebook:hover {
                    background: #166fe5;
                }
            </style>
        `;

    if (!document.getElementById("meta-ads-styles")) {
      const styleElement = document.createElement("div");
      styleElement.id = "meta-ads-styles";
      styleElement.innerHTML = styles;
      document.head.appendChild(styleElement);
    }
  }

  /**
   * Configura event listeners
   */
  bindEvents() {
    // Botão de sincronização
    const syncBtn = document.getElementById("sync-meta-ads-btn");
    if (syncBtn) {
      syncBtn.addEventListener("click", () => this.syncAllClients());
    }

    // Campo de ID da conta
    const accountIdInput = document.getElementById("meta-ad-account-id");
    if (accountIdInput) {
      accountIdInput.addEventListener("blur", () => this.loadMetaData());
    }

    // Botão ver campanhas
    const viewCampaignsBtn = document.getElementById("view-meta-campaigns-btn");
    if (viewCampaignsBtn) {
      viewCampaignsBtn.addEventListener("click", () =>
        this.showCampaignsModal()
      );
    }
  }

  /**
   * Carrega dados do Meta Ads para o cliente atual
   */
  async loadMetaData() {
    const accountIdInput = document.getElementById("meta-ad-account-id");
    const metaDataSection = document.getElementById("meta-ads-data");

    if (!accountIdInput || !accountIdInput.value.trim()) {
      metaDataSection.style.display = "none";
      return;
    }

    const accountId = accountIdInput.value.trim();

    try {
      // Mostrar loading
      this.showLoading("Carregando dados do Meta Ads...");

      // Buscar dados da conta
      const clientData = await this.metaAPI.getClientData(accountId);

      if (clientData) {
        this.updateMetaDataDisplay(clientData);
        metaDataSection.style.display = "block";

        // Armazenar dados para uso posterior
        this.currentMetaData = clientData;
      } else {
        this.showError("Não foi possível carregar dados da conta Meta Ads");
        metaDataSection.style.display = "none";
      }
    } catch (error) {
      console.error("Erro ao carregar dados Meta Ads:", error);
      this.showError("Erro ao conectar com a API do Meta Ads");
      metaDataSection.style.display = "none";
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
      document.getElementById(
        "meta-balance-display"
      ).textContent = `R$ ${account.balance.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      })}`;
    }

    // Número de campanhas ativas
    const activeCampaigns = campaigns.filter(
      (c) => c.status === "ACTIVE"
    ).length;
    document.getElementById("meta-campaigns-count").textContent =
      activeCampaigns;

    // Gasto dos últimos 30 dias (usando dados da conta se disponível)
    const spendAmount = accountInsights ? 
      parseFloat(accountInsights.spend || 0) : 
      summary.totalSpend;
    
    document.getElementById("meta-spend-7d").textContent = 
      `R$ ${spendAmount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;
    
    // Atualizar label para refletir período correto
    const spendLabel = document.querySelector('[data-label="spend"]');
    if (spendLabel) {
      spendLabel.textContent = "Gasto (30 dias)";
    }

    // CTR médio
    const ctrValue = accountInsights ? 
      ((parseFloat(accountInsights.clicks || 0) / parseFloat(accountInsights.impressions || 1)) * 100).toFixed(2) :
      summary.avgCTR;
    
    document.getElementById("meta-avg-ctr").textContent = `${ctrValue}%`;
  }

  /**
   * Sincroniza dados de todos os clientes
   */
  async syncAllClients() {
    const clients = this.clientManager.clients.filter(
      (client) => client.metaAdAccountId
    );

    if (clients.length === 0) {
      this.showInfo("Nenhum cliente com conta Meta Ads configurada");
      return;
    }

    this.showLoading(`Sincronizando ${clients.length} cliente(s)...`);

    let successCount = 0;
    let errorCount = 0;

    for (const client of clients) {
      try {
        const balance = await this.metaAPI.getAccountBalance(
          client.metaAdAccountId
        );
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
      this.showSuccess(
        `${successCount} cliente(s) sincronizado(s) com sucesso!`
      );
    }

    if (errorCount > 0) {
      this.showError(`Erro ao sincronizar ${errorCount} cliente(s)`);
    }
  }

  /**
   * Exibe modal com campanhas do cliente
   */
  async showCampaignsModal() {
    if (!this.currentMetaData || !this.currentMetaData.campaigns) {
      this.showError("Carregue os dados do Meta Ads primeiro");
      return;
    }

    const { campaigns } = this.currentMetaData;

    const modalHTML = `
            <div id="meta-campaigns-modal" class="modal meta-campaigns-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>📊 Campanhas Meta Ads</h2>
                        <button type="button" class="modal-close" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="campaigns-list">
                            ${campaigns
                              .map((campaign) =>
                                this.renderCampaignItem(campaign)
                              )
                              .join("")}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').style.display='none'">
                            Fechar
                        </button>
                        <a href="https://business.facebook.com/adsmanager" target="_blank" class="btn btn-facebook">
                            <i class="fab fa-facebook"></i> Abrir Gerenciador de Anúncios
                        </a>
                    </div>
                </div>
            </div>
        `;

    // Remover modal existente
    const existingModal = document.getElementById("meta-campaigns-modal");
    if (existingModal) {
      existingModal.remove();
    }

    // Adicionar novo modal
    document.body.insertAdjacentHTML("beforeend", modalHTML);
    document.getElementById("meta-campaigns-modal").style.display = "block";
  }

  /**
   * Renderiza um item de campanha
   */
  renderCampaignItem(campaign) {
    const { insights } = campaign;
    const statusClass = campaign.status === "ACTIVE" ? "active" : "paused";

    return `
            <div class="campaign-item">
                <div class="campaign-header">
                    <div class="campaign-name">${campaign.name}</div>
                    <div class="campaign-status ${statusClass}">${
      campaign.status
    }</div>
                </div>
                <div class="campaign-metrics">
                    <div>
                        <strong>Gasto:</strong><br>
                        R$ ${
                          insights
                            ? parseFloat(insights.spend || 0).toLocaleString(
                                "pt-BR",
                                { minimumFractionDigits: 2 }
                              )
                            : "0,00"
                        }
                    </div>
                    <div>
                        <strong>Impressões:</strong><br>
                        ${
                          insights
                            ? parseInt(
                                insights.impressions || 0
                              ).toLocaleString("pt-BR")
                            : "0"
                        }
                    </div>
                    <div>
                        <strong>Cliques:</strong><br>
                        ${
                          insights
                            ? parseInt(insights.clicks || 0).toLocaleString(
                                "pt-BR"
                              )
                            : "0"
                        }
                    </div>
                    <div>
                        <strong>CTR:</strong><br>
                        ${
                          insights
                            ? parseFloat(insights.ctr || 0).toFixed(2)
                            : "0.00"
                        }%
                    </div>
                </div>
            </div>
        `;
  }

  /**
   * Carrega mapeamentos de conta salvos
   */
  loadAccountMappings() {
    const saved = localStorage.getItem("metaAdsAccountMappings");
    return saved ? JSON.parse(saved) : {};
  }

  /**
   * Salva mapeamentos de conta
   */
  saveAccountMappings() {
    localStorage.setItem(
      "metaAdsAccountMappings",
      JSON.stringify(this.accountMappings)
    );
  }

  /**
   * Exibe mensagem de loading
   */
  showLoading(message) {
    // Implementar loading spinner
    console.log("⏳", message);
  }

  /**
   * Esconde loading
   */
  hideLoading() {
    // Implementar esconder loading
  }

  /**
   * Exibe mensagem de sucesso
   */
  showSuccess(message) {
    console.log("✅", message);
    // Implementar toast de sucesso
  }

  /**
   * Exibe mensagem de erro
   */
  showError(message) {
    console.log("❌", message);
    // Implementar toast de erro
  }

  /**
   * Exibe mensagem informativa
   */
  showInfo(message) {
    console.log("ℹ️", message);
    // Implementar toast informativo
  }
}

// Inicializar integração quando ClientManager estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  // Aguardar um pouco para garantir que ClientManager foi inicializado
  setTimeout(() => {
    if (window.clientManager) {
      window.metaAdsIntegration = new MetaAdsIntegration(window.clientManager);
    }
  }, 1000);
});
