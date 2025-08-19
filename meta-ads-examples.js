/**
 * Exemplo de Uso da Integração Meta Ads
 *
 * Execute este código no console do navegador (F12) para testar
 * as funcionalidades da API Meta Ads
 */

// 1. Verificar se a integração está carregada
console.log("Meta Ads API disponível:", !!window.metaAdsAPI);
console.log("Integração carregada:", !!window.metaAdsIntegration);

// 2. Testar informações do usuário
async function testarUsuario() {
  try {
    const userInfo = await metaAdsAPI.getUserInfo();
    console.log("Informações do usuário:", userInfo);
  } catch (error) {
    console.error("Erro ao obter usuário:", error);
  }
}

// 3. Listar contas de anúncios
async function listarContas() {
  try {
    const accounts = await metaAdsAPI.getAdAccounts();
    console.log("Contas de anúncios:", accounts);

    // Mostrar IDs das contas para usar no sistema
    accounts.forEach((account) => {
      console.log(`${account.name}: ${account.id}`);
    });
  } catch (error) {
    console.error("Erro ao listar contas:", error);
  }
}

// 4. Testar dados de um cliente específico
async function testarDadosCliente(adAccountId) {
  try {
    console.log(`Buscando dados para conta: ${adAccountId}`);
    const clientData = await metaAdsAPI.getClientData(adAccountId);
    console.log("Dados do cliente:", clientData);
  } catch (error) {
    console.error("Erro ao obter dados do cliente:", error);
  }
}

// 5. Sincronizar todos os clientes
async function sincronizarClientes() {
  if (window.metaAdsIntegration) {
    await metaAdsIntegration.syncAllClients();
  } else {
    console.error("Integração não encontrada");
  }
}

// 6. Adicionar cliente de exemplo com Meta Ads
function adicionarClienteExemplo() {
  const clienteExemplo = {
    id: Date.now().toString(),
    name: "Exemplo Meta Ads",
    niches: ["E-commerce", "Marketing Digital"],
    monthlyBudget: 5000.0,
    metaBalance: 1200.0,
    googleBalance: 800.0,
    paymentMethod: "PIX",
    manager: "Lucas",
    lastRecharge: new Date().toISOString().split("T")[0],
    balanceChecked: false,
    metaAdAccountId: "act_1234567890", // Substitua por um ID real
    comments: [],
    createdAt: new Date().toISOString(),
  };

  clientManager.clients.push(clienteExemplo);
  clientManager.saveToStorage();
  clientManager.renderClients();

  console.log("Cliente exemplo adicionado:", clienteExemplo);
}

// 7. Verificar configuração
function verificarConfiguracao() {
  const config = metaAdsAPI.config;

  console.log("=== Status da Configuração ===");
  console.log(
    "Access Token configurado:",
    config.accessToken !== "SEU_ACCESS_TOKEN_AQUI"
  );
  console.log("App ID configurado:", config.appId !== "SEU_APP_ID_AQUI");
  console.log(
    "App Secret configurado:",
    config.appSecret !== "SEU_APP_SECRET_AQUI"
  );
  console.log("Versão da API:", config.apiVersion);

  if (config.accessToken === "SEU_ACCESS_TOKEN_AQUI") {
    console.warn("⚠️ Configure suas credenciais no arquivo meta-ads-config.js");
  } else {
    console.log("✅ Configuração parece estar ok!");
  }
}

// Executar verificação inicial
verificarConfiguracao();

// Instruções de uso
console.log(`
=== 🚀 Instruções de Teste ===

1. Configure suas credenciais em meta-ads-config.js
2. Execute as funções de teste:

   // Testar usuário
   testarUsuario();
   
   // Listar contas
   listarContas();
   
   // Testar dados de cliente (substitua pelo ID real)
   testarDadosCliente('act_1234567890');
   
   // Sincronizar clientes
   sincronizarClientes();
   
   // Adicionar cliente exemplo
   adicionarClienteExemplo();

=== 📝 Dicas ===

- IDs de contas Meta Ads começam com 'act_'
- Verifique o console para ver erros
- Use o Graph API Explorer para testar tokens
- Certifique-se de ter as permissões corretas
`);

// Exemplo de como usar as campanhas
async function exemploCompleto() {
  try {
    console.log("=== Exemplo Completo ===");

    // 1. Verificar usuário
    const user = await metaAdsAPI.getUserInfo();
    console.log("Usuário conectado:", user.name);

    // 2. Listar contas
    const accounts = await metaAdsAPI.getAdAccounts();
    console.log(`Encontradas ${accounts.length} contas`);

    if (accounts.length > 0) {
      const firstAccount = accounts[0];
      console.log(`Usando conta: ${firstAccount.name} (${firstAccount.id})`);

      // 3. Buscar campanhas
      const campaigns = await metaAdsAPI.getCampaigns(firstAccount.id);
      console.log(`Encontradas ${campaigns.length} campanhas`);

      // 4. Buscar saldo
      const balance = await metaAdsAPI.getAccountBalance(firstAccount.id);
      console.log("Saldo da conta:", balance);

      // 5. Insights da primeira campanha
      if (campaigns.length > 0) {
        const insights = await metaAdsAPI.getCampaignInsights(campaigns[0].id);
        console.log("Insights da campanha:", insights);
      }
    }
  } catch (error) {
    console.error("Erro no exemplo:", error);
  }
}

// Exportar funções para uso no console
window.metaAdsExemplos = {
  testarUsuario,
  listarContas,
  testarDadosCliente,
  sincronizarClientes,
  adicionarClienteExemplo,
  verificarConfiguracao,
  exemploCompleto,
};
