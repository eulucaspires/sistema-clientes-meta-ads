/**
 * Sistema de Controle de Clientes
 * Desenvolvido com JavaScript Vanilla
 *
 * Funcionalidades:
 * - CRUD completo de clientes
 * - Sistema de filtros e busca
 * - Paginação
 * - Persistência no LocalStorage
 * - Sistema de comentários
 * - Gestão de gestores
 * - Interface responsiva
 */

class ClientManager {
  constructor() {
    this.clients = [];
    this.filteredClients = [];
    this.currentPage = 1;
    this.itemsPerPage = 20;
    this.editingClient = null;
    this.editingComment = null;

    // Dados padrão
    this.defaultNiches = [
      "E-commerce",
      "Serviços Digitais",
      "Educação",
      "Saúde & Bem-estar",
      "Imobiliário",
      "Alimentação",
      "Moda & Beleza",
      "Tecnologia",
      "Consultoria",
      "Fitness",
      "Turismo",
      "Finanças",
      "Jurídico",
      "Automotivo",
      "Casa & Decoração",
      "Pet Shop",
      "Eventos",
      "Fotografia",
      "Design",
      "Marketing Digital",
    ];

    this.defaultManagers = [
      "Lucas",
      "Jhonay",
      "Gabriel",
      "Caio",
      "Thiago",
      "Lottar",
      "Yuri",
    ];

    this.init();
  }

  /**
   * Inicializa o sistema
   */
  init() {
    this.loadFromStorage();
    this.initEventListeners();
    this.populateNiches();
    this.populateManagers();
    this.resetDailyCheckboxes();
    this.updateFilters(); // Atualizar filtros após carregar dados
    this.renderClients();
    this.updateStats();
  }

  /**
   * Configura todos os event listeners
   */
  initEventListeners() {
    // Botões principais
    document
      .getElementById("add-client-btn")
      .addEventListener("click", () => this.showAddClientModal());

    // Modal de cliente
    document
      .getElementById("modal-close")
      .addEventListener("click", () => this.hideModal("client-modal"));
    document
      .getElementById("cancel-btn")
      .addEventListener("click", () => this.hideModal("client-modal"));
    document
      .getElementById("client-form")
      .addEventListener("submit", (e) => this.handleClientSubmit(e));

    // Modal de gestor
    document
      .getElementById("add-manager-btn")
      .addEventListener("click", () => this.showAddManagerModal());
    document
      .getElementById("manager-modal-close")
      .addEventListener("click", () => this.hideModal("manager-modal"));
    document
      .getElementById("cancel-manager-btn")
      .addEventListener("click", () => this.hideModal("manager-modal"));
    document
      .getElementById("save-manager-btn")
      .addEventListener("click", () => this.addNewManager());

    // Modal de confirmação
    document
      .getElementById("confirm-cancel-btn")
      .addEventListener("click", () => this.hideModal("confirmation-modal"));

    // Comentários
    document
      .getElementById("add-comment-btn")
      .addEventListener("click", () => this.addComment());

    // Filtros
    document
      .getElementById("search-input")
      .addEventListener("input", () => this.applyFilters());
    document
      .getElementById("sort-select")
      .addEventListener("change", () => this.applyFilters());
    document
      .getElementById("payment-filter")
      .addEventListener("change", () => this.applyFilters());
    document
      .getElementById("manager-filter")
      .addEventListener("change", () => this.applyFilters());
    document
      .getElementById("niche-filter")
      .addEventListener("change", () => this.applyFilters());
    document
      .getElementById("clear-filters")
      .addEventListener("click", () => this.clearFilters());

    // Paginação
    document
      .getElementById("prev-btn")
      .addEventListener("click", () => this.previousPage());
    document
      .getElementById("next-btn")
      .addEventListener("click", () => this.nextPage());

    // Fechar modais clicando fora
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          this.hideModal(modal.id);
        }
      });
    });

    // Tecla ESC para fechar modais
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const openModal = document.querySelector(".modal.show");
        if (openModal) {
          this.hideModal(openModal.id);
        }
      }
    });
  }

  /**
   * Carrega dados do LocalStorage
   */
  loadFromStorage() {
    const clientsData = localStorage.getItem("clientManager_clients");
    const managersData = localStorage.getItem("clientManager_managers");

    if (clientsData) {
      this.clients = JSON.parse(clientsData);
    }

    if (managersData) {
      this.defaultManagers = JSON.parse(managersData);
    }
  }

  /**
   * Salva dados no LocalStorage
   */
  saveToStorage() {
    localStorage.setItem("clientManager_clients", JSON.stringify(this.clients));
    localStorage.setItem(
      "clientManager_managers",
      JSON.stringify(this.defaultManagers)
    );
  }

  /**
   * Reseta checkboxes diárias se mudou o dia
   */
  resetDailyCheckboxes() {
    const today = new Date().toDateString();
    const lastReset = localStorage.getItem("clientManager_lastReset");

    if (lastReset !== today) {
      this.clients.forEach((client) => {
        client.balanceChecked = false;
      });
      localStorage.setItem("clientManager_lastReset", today);
      this.saveToStorage();
    }
  }

  /**
   * Popula seleção de nichos
   */
  populateNiches() {
    const container = document.getElementById("niche-selection");
    const filter = document.getElementById("niche-filter");

    container.innerHTML = "";

    // Adicionar todos os nichos padrão no filtro se ainda não existirem
    if (filter.children.length <= 1) {
      this.defaultNiches.forEach((niche) => {
        const option = document.createElement("option");
        option.value = niche;
        option.textContent = niche;
        filter.appendChild(option);
      });
    }

    // Criar checkboxes
    this.defaultNiches.forEach((niche) => {
      const div = document.createElement("div");
      div.className = "niche-item";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = `niche-${niche}`;
      checkbox.className = "niche-checkbox";
      checkbox.value = niche;

      const label = document.createElement("label");
      label.htmlFor = `niche-${niche}`;
      label.className = "niche-label";
      label.textContent = niche;

      // Adicionar evento de clique no div inteiro para melhor UX
      div.addEventListener("click", (e) => {
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
        }
        // Atualizar contador após mudança
        this.updateNicheCounter();
      });

      // Adicionar evento no checkbox também
      checkbox.addEventListener("change", () => {
        this.updateNicheCounter();
      });

      div.appendChild(checkbox);
      div.appendChild(label);
      container.appendChild(div);
    });

    // Adicionar contador de nichos selecionados
    const counterDiv = document.createElement("div");
    counterDiv.id = "niche-counter";
    counterDiv.className = "niche-counter";
    counterDiv.innerHTML =
      '<i class="fas fa-tags"></i> <span id="selected-count">0</span> nichos selecionados';
    container.parentNode.appendChild(counterDiv);
  }

  /**
   * Popula seleção de gestores
   */
  populateManagers() {
    const selects = [
      document.getElementById("manager-select"),
      document.getElementById("manager-filter"),
    ];

    selects.forEach((select) => {
      // Preservar primeira opção
      const firstOption = select.children[0];
      select.innerHTML = "";
      select.appendChild(firstOption);

      this.defaultManagers.forEach((manager) => {
        const option = document.createElement("option");
        option.value = manager;
        option.textContent = manager;
        select.appendChild(option);
      });
    });
  }

  /**
   * Mostra modal de adicionar cliente
   */
  showAddClientModal() {
    this.editingClient = null;
    document.getElementById("modal-title").innerHTML =
      '<i class="fas fa-user-plus"></i> Adicionar Cliente';
    document.getElementById("save-btn").innerHTML =
      '<i class="fas fa-save"></i> Salvar Cliente';

    this.resetForm();
    this.showModal("client-modal");
  }

  /**
   * Mostra modal de editar cliente
   */
  showEditClientModal(clientId) {
    this.editingClient = this.clients.find((c) => c.id === clientId);
    if (!this.editingClient) return;

    document.getElementById("modal-title").innerHTML =
      '<i class="fas fa-user-edit"></i> Editar Cliente';
    document.getElementById("save-btn").innerHTML =
      '<i class="fas fa-save"></i> Atualizar Cliente';

    this.populateForm(this.editingClient);
    this.showModal("client-modal");
  }

  /**
   * Mostra modal de adicionar gestor
   */
  showAddManagerModal() {
    document.getElementById("new-manager-name").value = "";
    this.showModal("manager-modal");
  }

  /**
   * Mostra modal
   */
  showModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add("show");
    document.body.style.overflow = "hidden";

    // Foco no primeiro input
    setTimeout(() => {
      const firstInput = modal.querySelector("input, textarea");
      if (firstInput) firstInput.focus();
    }, 100);
  }

  /**
   * Esconde modal
   */
  hideModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove("show");
    document.body.style.overflow = "";
  }

  /**
   * Reseta formulário de cliente
   */
  resetForm() {
    document.getElementById("client-form").reset();
    document
      .querySelectorAll(".niche-checkbox")
      .forEach((cb) => (cb.checked = false));
    document.getElementById("comments-section").innerHTML = "";
    document.getElementById("last-recharge").value = new Date()
      .toISOString()
      .split("T")[0];
    this.updateNicheCounter();
  }

  /**
   * Atualiza contador de nichos selecionados
   */
  updateNicheCounter() {
    const selectedCheckboxes = document.querySelectorAll(
      ".niche-checkbox:checked"
    );
    const counterSpan = document.getElementById("selected-count");

    if (counterSpan) {
      counterSpan.textContent = selectedCheckboxes.length;
    }
  }

  /**
   * Popula formulário com dados do cliente
   */
  populateForm(client) {
    document.getElementById("client-name").value = client.name;
    document.getElementById("monthly-budget").value = client.monthlyBudget;
    document.getElementById("meta-balance").value = client.metaBalance;
    document.getElementById("google-balance").value = client.googleBalance;
    document.getElementById("payment-method").value = client.paymentMethod;
    document.getElementById("manager-select").value = client.manager;
    document.getElementById("last-recharge").value = client.lastRecharge;
    document.getElementById("balance-checked").checked = client.balanceChecked;

    // Meta Ads Account ID
    if (document.getElementById("meta-ad-account-id")) {
      document.getElementById("meta-ad-account-id").value =
        client.metaAdAccountId || "";
    }

    // Nichos
    document.querySelectorAll(".niche-checkbox").forEach((cb) => {
      cb.checked = client.niches.includes(cb.value);
    });

    // Atualizar contador
    this.updateNicheCounter();

    // Comentários
    this.renderCommentsInForm(client.comments);
  }

  /**
   * Renderiza comentários no formulário
   */
  renderCommentsInForm(comments) {
    const container = document.getElementById("comments-section");
    container.innerHTML = "";

    if (!comments || comments.length === 0) {
      container.innerHTML =
        '<p style="text-align: center; color: var(--text-muted); font-size: 0.85rem;">Nenhum comentário ainda</p>';
      return;
    }

    comments.forEach((comment, index) => {
      const div = document.createElement("div");
      div.className = "comment-item";

      div.innerHTML = `
                <div class="comment-header">
                    <span class="comment-date">${this.formatDate(
                      comment.date
                    )}</span>
                    <div class="comment-actions">
                        <button type="button" class="comment-action" onclick="clientManager.editComment(${index})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button type="button" class="comment-action delete" onclick="clientManager.deleteComment(${index})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="comment-text" id="comment-text-${index}">${this.escapeHtml(
        comment.text
      )}</div>
            `;

      container.appendChild(div);
    });
  }

  /**
   * Manipula submissão do formulário
   */
  handleClientSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const selectedNiches = Array.from(
      document.querySelectorAll(".niche-checkbox:checked")
    ).map((cb) => cb.value);

    if (selectedNiches.length === 0) {
      alert("Selecione pelo menos um nicho!");
      return;
    }

    const clientData = {
      id: this.editingClient ? this.editingClient.id : Date.now().toString(),
      name:
        formData.get("client-name") ||
        document.getElementById("client-name").value,
      niches: selectedNiches,
      monthlyBudget: parseFloat(
        document.getElementById("monthly-budget").value
      ),
      metaBalance: parseFloat(document.getElementById("meta-balance").value),
      googleBalance: parseFloat(
        document.getElementById("google-balance").value
      ),
      paymentMethod: document.getElementById("payment-method").value,
      manager: document.getElementById("manager-select").value,
      lastRecharge: document.getElementById("last-recharge").value,
      balanceChecked: document.getElementById("balance-checked").checked,
      metaAdAccountId: document.getElementById("meta-ad-account-id")
        ? document.getElementById("meta-ad-account-id").value
        : "",
      comments: this.editingClient ? this.editingClient.comments : [],
      createdAt: this.editingClient
        ? this.editingClient.createdAt
        : new Date().toISOString(),
    };

    if (this.editingClient) {
      const index = this.clients.findIndex(
        (c) => c.id === this.editingClient.id
      );
      this.clients[index] = clientData;
    } else {
      this.clients.push(clientData);
    }

    this.saveToStorage();
    this.hideModal("client-modal");
    this.applyFilters();
    this.updateStats();

    this.showNotification(
      this.editingClient
        ? "Cliente atualizado com sucesso!"
        : "Cliente adicionado com sucesso!"
    );
  }

  /**
   * Adiciona novo comentário
   */
  addComment() {
    const textarea = document.getElementById("new-comment");
    const text = textarea.value.trim();

    if (!text) return;

    const comments = this.editingClient ? this.editingClient.comments : [];

    comments.push({
      id: Date.now().toString(),
      text: text,
      date: new Date().toISOString(),
    });

    if (this.editingClient) {
      this.editingClient.comments = comments;
    }

    textarea.value = "";
    this.renderCommentsInForm(comments);
  }

  /**
   * Edita comentário
   */
  editComment(index) {
    const comments = this.editingClient ? this.editingClient.comments : [];
    const comment = comments[index];

    const textElement = document.getElementById(`comment-text-${index}`);
    const currentText = comment.text;

    const textarea = document.createElement("textarea");
    textarea.className = "form-textarea";
    textarea.value = currentText;
    textarea.style.minHeight = "60px";

    const buttonsDiv = document.createElement("div");
    buttonsDiv.style.marginTop = "0.5rem";
    buttonsDiv.style.display = "flex";
    buttonsDiv.style.gap = "0.5rem";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn btn-small btn-primary";
    saveBtn.innerHTML = '<i class="fas fa-check"></i> Salvar';

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-small btn-secondary";
    cancelBtn.innerHTML = '<i class="fas fa-times"></i> Cancelar';

    buttonsDiv.appendChild(saveBtn);
    buttonsDiv.appendChild(cancelBtn);

    textElement.innerHTML = "";
    textElement.appendChild(textarea);
    textElement.appendChild(buttonsDiv);

    textarea.focus();

    const save = () => {
      const newText = textarea.value.trim();
      if (newText && newText !== currentText) {
        comments[index].text = newText;
        this.renderCommentsInForm(comments);
      } else {
        textElement.innerHTML = this.escapeHtml(currentText);
      }
    };

    const cancel = () => {
      textElement.innerHTML = this.escapeHtml(currentText);
    };

    saveBtn.addEventListener("click", save);
    cancelBtn.addEventListener("click", cancel);

    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.ctrlKey) {
        save();
      } else if (e.key === "Escape") {
        cancel();
      }
    });
  }

  /**
   * Deleta comentário
   */
  deleteComment(index) {
    if (!confirm("Deseja excluir este comentário?")) return;

    const comments = this.editingClient ? this.editingClient.comments : [];
    comments.splice(index, 1);

    if (this.editingClient) {
      this.editingClient.comments = comments;
    }

    this.renderCommentsInForm(comments);
  }

  /**
   * Adiciona novo gestor
   */
  addNewManager() {
    const input = document.getElementById("new-manager-name");
    const name = input.value.trim();

    if (!name) {
      alert("Digite o nome do gestor!");
      return;
    }

    if (this.defaultManagers.includes(name)) {
      alert("Este gestor já existe!");
      return;
    }

    this.defaultManagers.push(name);
    this.populateManagers();
    this.saveToStorage();
    this.hideModal("manager-modal");

    // Selecionar o novo gestor
    document.getElementById("manager-select").value = name;

    this.showNotification("Gestor adicionado com sucesso!");
  }

  /**
   * Deleta cliente
   */
  deleteClient(clientId) {
    const client = this.clients.find((c) => c.id === clientId);
    if (!client) return;

    document.getElementById(
      "confirmation-message"
    ).textContent = `Tem certeza que deseja excluir o cliente "${client.name}"? Esta ação não pode ser desfeita.`;

    document.getElementById("confirm-ok-btn").onclick = () => {
      this.clients = this.clients.filter((c) => c.id !== clientId);
      this.saveToStorage();
      this.applyFilters();
      this.updateStats();
      this.hideModal("confirmation-modal");
      this.showNotification("Cliente excluído com sucesso!");
    };

    this.showModal("confirmation-modal");
  }

  /**
   * Aplica filtros
   */
  applyFilters() {
    const searchTerm = document
      .getElementById("search-input")
      .value.toLowerCase();
    const sortBy = document.getElementById("sort-select").value;
    const paymentFilter = document.getElementById("payment-filter").value;
    const managerFilter = document.getElementById("manager-filter").value;
    const nicheFilter = document.getElementById("niche-filter").value;

    this.filteredClients = this.clients.filter((client) => {
      // Filtro de busca
      if (searchTerm && !client.name.toLowerCase().includes(searchTerm)) {
        return false;
      }

      // Filtro de pagamento
      if (paymentFilter && client.paymentMethod !== paymentFilter) {
        return false;
      }

      // Filtro de gestor
      if (managerFilter && client.manager !== managerFilter) {
        return false;
      }

      // Filtro de nicho
      if (nicheFilter && !client.niches.includes(nicheFilter)) {
        return false;
      }

      return true;
    });

    // Ordenação
    this.filteredClients.sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "budget-desc":
          return b.monthlyBudget - a.monthlyBudget;
        case "budget-asc":
          return a.monthlyBudget - b.monthlyBudget;
        default:
          return 0;
      }
    });

    this.currentPage = 1;
    this.renderClients();
  }

  /**
   * Limpa filtros
   */
  clearFilters() {
    document.getElementById("search-input").value = "";
    document.getElementById("sort-select").value = "name-asc";
    document.getElementById("payment-filter").value = "";
    document.getElementById("manager-filter").value = "";
    document.getElementById("niche-filter").value = "";

    this.applyFilters();
  }

  /**
   * Atualiza filtros disponíveis
   */
  updateFilters() {
    // Atualizar filtro de gestores
    const managerFilter = document.getElementById("manager-filter");
    const currentManagers = [...new Set(this.clients.map((c) => c.manager))];

    // Preservar primeira opção e adicionar gestores que existem nos clientes
    const firstOption = managerFilter.children[0];
    const currentOptions = Array.from(managerFilter.children)
      .slice(1)
      .map((opt) => opt.value);

    currentManagers.forEach((manager) => {
      if (manager && !currentOptions.includes(manager)) {
        const option = document.createElement("option");
        option.value = manager;
        option.textContent = manager;
        managerFilter.appendChild(option);
      }
    });

    // Para nichos, vamos manter todos os nichos padrão + adicionar novos se houver
    const nicheFilter = document.getElementById("niche-filter");
    const allNiches = [
      ...new Set([
        ...this.defaultNiches,
        ...this.clients.flatMap((c) => c.niches || []),
      ]),
    ];

    // Preservar primeira opção
    const firstNicheOption = nicheFilter.children[0];
    const existingNiches = Array.from(nicheFilter.children)
      .slice(1)
      .map((opt) => opt.value);

    // Adicionar nichos que ainda não existem
    allNiches.sort().forEach((niche) => {
      if (niche && !existingNiches.includes(niche)) {
        const option = document.createElement("option");
        option.value = niche;
        option.textContent = niche;
        nicheFilter.appendChild(option);
      }
    });
  }

  /**
   * Renderiza lista de clientes
   */
  renderClients() {
    const container = document.getElementById("clients-grid");
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    const clientsToShow = this.filteredClients.slice(startIndex, endIndex);

    if (clientsToShow.length === 0) {
      container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-users"></i>
                    <h3>Nenhum cliente encontrado</h3>
                    <p>Adicione um novo cliente ou ajuste os filtros de busca</p>
                    <button class="btn btn-primary" onclick="clientManager.showAddClientModal()">
                        <i class="fas fa-plus"></i>
                        Adicionar Primeiro Cliente
                    </button>
                </div>
            `;
      this.updatePagination();
      return;
    }

    container.innerHTML = clientsToShow
      .map((client) => this.renderClientCard(client))
      .join("");
    this.updatePagination();

    // Adicionar animação aos cards
    setTimeout(() => {
      document.querySelectorAll(".client-card").forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add("fade-in");
      });
    }, 10);
  }

  /**
   * Renderiza card de cliente
   */
  renderClientCard(client) {
    const totalBalance = client.metaBalance + client.googleBalance;
    const commentsCount = client.comments ? client.comments.length : 0;
    const lastComment =
      client.comments && client.comments.length > 0
        ? client.comments[client.comments.length - 1]
        : null;

    return `
            <div class="client-card">
                <div class="client-card-header">
                    <h3 class="client-name">${this.escapeHtml(client.name)}</h3>
                    <div class="client-actions">
                        <button class="action-btn" onclick="clientManager.showEditClientModal('${
                          client.id
                        }')" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="clientManager.deleteClient('${
                          client.id
                        }')" title="Excluir">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 2rem;">
                    <div class="client-info">
                        <div class="info-item">
                            <span class="info-label">💰 Orçamento Mensal</span>
                            <span class="info-value money">R$ ${this.formatMoney(
                              client.monthlyBudget
                            )}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">📱 Meta Ads</span>
                            <span class="info-value money">R$ ${this.formatMoney(
                              client.metaBalance
                            )}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">🔍 Google Ads</span>
                            <span class="info-value money">R$ ${this.formatMoney(
                              client.googleBalance
                            )}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">💳 Pagamento</span>
                            <span class="info-value">${
                              client.paymentMethod
                            }</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">👤 Gestor</span>
                            <span class="info-value">${this.escapeHtml(
                              client.manager
                            )}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">📅 Última Recarga</span>
                            <span class="info-value">${this.formatDate(
                              client.lastRecharge
                            )}</span>
                        </div>
                    </div>
                    
                    <div class="client-niches">
                        <span class="info-label">🏷️ Nichos:</span>
                        <div class="niches-container">
                            ${client.niches
                              .map(
                                (niche) =>
                                  `<span class="niche-tag">${this.escapeHtml(
                                    niche
                                  )}</span>`
                              )
                              .join("")}
                        </div>
                    </div>
                </div>
                
                ${
                  lastComment
                    ? `
                    <div class="comments-list">
                        <div class="comment-item">
                            <div class="comment-header">
                                <span class="comment-date">${this.formatDate(
                                  lastComment.date
                                )}</span>
                            </div>
                            <div class="comment-text">${this.escapeHtml(
                              lastComment.text.substring(0, 100)
                            )}${
                        lastComment.text.length > 100 ? "..." : ""
                      }</div>
                        </div>
                    </div>
                `
                    : ""
                }
                
                <div class="client-footer">
                    <div class="balance-status ${
                      client.balanceChecked ? "checked" : "unchecked"
                    }">
                        <i class="fas fa-${
                          client.balanceChecked ? "check-circle" : "clock"
                        }"></i>
                        ${
                          client.balanceChecked
                            ? "Saldo conferido hoje"
                            : "Saldo não conferido"
                        }
                    </div>
                    <div class="comments-indicator">
                        <i class="fas fa-comments"></i>
                        ${commentsCount} comentário${
      commentsCount !== 1 ? "s" : ""
    }
                    </div>
                </div>
            </div>
        `;
  }

  /**
   * Atualiza paginação
   */
  updatePagination() {
    const totalPages = Math.ceil(
      this.filteredClients.length / this.itemsPerPage
    );
    const startItem =
      this.filteredClients.length > 0
        ? (this.currentPage - 1) * this.itemsPerPage + 1
        : 0;
    const endItem = Math.min(
      this.currentPage * this.itemsPerPage,
      this.filteredClients.length
    );

    document.getElementById("current-page").textContent = this.currentPage;
    document.getElementById("total-pages").textContent = totalPages;
    document.getElementById(
      "showing-count"
    ).textContent = `${startItem}-${endItem}`;
    document.getElementById("total-count").textContent =
      this.filteredClients.length;

    document.getElementById("prev-btn").disabled = this.currentPage <= 1;
    document.getElementById("next-btn").disabled =
      this.currentPage >= totalPages;
  }

  /**
   * Página anterior
   */
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.renderClients();
    }
  }

  /**
   * Próxima página
   */
  nextPage() {
    const totalPages = Math.ceil(
      this.filteredClients.length / this.itemsPerPage
    );
    if (this.currentPage < totalPages) {
      this.currentPage++;
      this.renderClients();
    }
  }

  /**
   * Atualiza estatísticas do header
   */
  updateStats() {
    const totalClients = this.clients.length;
    const totalBudget = this.clients.reduce(
      (sum, client) => sum + client.monthlyBudget,
      0
    );

    document.getElementById("total-clients").textContent = totalClients;
    document.getElementById("total-budget").textContent =
      this.formatMoney(totalBudget);
  }

  /**
   * Mostra notificação
   */
  showNotification(message, type = "success") {
    // Criar elemento de notificação
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent-green);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
            font-weight: 500;
        `;

    if (type === "error") {
      notification.style.background = "var(--accent-red)";
    }

    notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-${
                  type === "success" ? "check" : "exclamation-triangle"
                }"></i>
                <span>${message}</span>
            </div>
        `;

    document.body.appendChild(notification);

    // Remover após 3 segundos
    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease";
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);

    // Adicionar animações CSS se não existirem
    if (!document.getElementById("notification-styles")) {
      const style = document.createElement("style");
      style.id = "notification-styles";
      style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
      document.head.appendChild(style);
    }
  }

  /**
   * Formata dinheiro
   */
  formatMoney(value) {
    return new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  /**
   * Formata data
   */
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR");
  }

  /**
   * Escapa HTML
   */
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Exporta dados (funcionalidade extra)
   */
  exportData() {
    const data = {
      clients: this.clients,
      managers: this.defaultManagers,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `clientes-backup-${
      new Date().toISOString().split("T")[0]
    }.json`;
    a.click();
    URL.revokeObjectURL(url);

    this.showNotification("Dados exportados com sucesso!");
  }

  /**
   * Importa dados (funcionalidade extra)
   */
  importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        if (data.clients && Array.isArray(data.clients)) {
          this.clients = data.clients;
        }

        if (data.managers && Array.isArray(data.managers)) {
          this.defaultManagers = data.managers;
        }

        this.saveToStorage();
        this.populateManagers();
        this.applyFilters();
        this.updateStats();
        this.updateFilters();

        this.showNotification("Dados importados com sucesso!");
      } catch (error) {
        this.showNotification("Erro ao importar dados!", "error");
      }
    };
    reader.readAsText(file);
  }
}

// Inicializar o sistema quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
  window.clientManager = new ClientManager();
});
