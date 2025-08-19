/**
 * Exemplo de Cliente com Meta Ads - Dados Reais
 * 
 * Este arquivo adiciona um cliente de exemplo configurado
 * com as suas credenciais Meta Ads já configuradas
 */

// Função para adicionar cliente de exemplo com Meta Ads configurado
function adicionarClienteMetaExemplo() {
    const clienteExemplo = {
        id: Date.now().toString(),
        name: "Empresa Exemplo - Meta Ads",
        niches: ["E-commerce", "Marketing Digital"],
        monthlyBudget: 8000.00,
        metaBalance: 2500.00,
        googleBalance: 1800.00,
        paymentMethod: "PIX",
        manager: "Lucas",
        lastRecharge: new Date().toISOString().split('T')[0],
        balanceChecked: false,
        metaAdAccountId: "", // Você precisa adicionar o ID da sua conta aqui
        comments: [
            {
                id: Date.now().toString(),
                text: "Cliente configurado com integração Meta Ads. Aguardando ID da conta para testes completos.",
                date: new Date().toISOString()
            }
        ],
        createdAt: new Date().toISOString()
    };
    
    // Adicionar ao sistema
    if (window.clientManager) {
        clientManager.clients.push(clienteExemplo);
        clientManager.saveToStorage();
        clientManager.renderClients();
        console.log('✅ Cliente exemplo adicionado com Meta Ads configurado!');
        console.log('📝 Lembre-se de adicionar o ID da conta Meta Ads no modal do cliente');
    } else {
        console.error('❌ ClientManager não encontrado. Certifique-se de que o sistema está carregado.');
    }
    
    return clienteExemplo;
}

// Função para testar a API com suas credenciais
async function testarMinhaAPI() {
    console.log('🚀 Testando API Meta Ads com suas credenciais...');
    
    try {
        // 1. Testar informações do usuário
        console.log('1️⃣ Testando informações do usuário...');
        const userInfo = await metaAdsAPI.getUserInfo();
        
        if (userInfo) {
            console.log('✅ Usuário conectado:', userInfo.name || userInfo.id);
            console.log('📧 Email:', userInfo.email || 'Não disponível');
        }
        
        // 2. Listar contas de anúncios
        console.log('2️⃣ Buscando suas contas de anúncios...');
        const accounts = await metaAdsAPI.getAdAccounts();
        
        if (accounts && accounts.length > 0) {
            console.log(`✅ Encontradas ${accounts.length} conta(s) de anúncios:`);
            
            accounts.forEach((account, index) => {
                console.log(`   ${index + 1}. ${account.name} (${account.id})`);
                console.log(`      Status: ${account.account_status}`);
                console.log(`      Moeda: ${account.currency}`);
                
                if (account.balance) {
                    const balance = parseFloat(account.balance) / 100;
                    console.log(`      Saldo: ${balance.toLocaleString('pt-BR', { 
                        style: 'currency', 
                        currency: account.currency || 'BRL' 
                    })}`);
                }
                console.log(''); // linha em branco
            });
            
            // 3. Testar primeira conta
            if (accounts.length > 0) {
                const firstAccount = accounts[0];
                console.log(`3️⃣ Testando dados da conta: ${firstAccount.name}`);
                
                try {
                    const campaigns = await metaAdsAPI.getCampaigns(firstAccount.id);
                    console.log(`   ✅ Encontradas ${campaigns.length} campanha(s)`);
                    
                    if (campaigns.length > 0) {
                        console.log('   📊 Primeiras campanhas:');
                        campaigns.slice(0, 3).forEach((campaign, index) => {
                            console.log(`      ${index + 1}. ${campaign.name} (${campaign.status})`);
                        });
                    }
                } catch (campaignError) {
                    console.log('   ⚠️ Erro ao buscar campanhas:', campaignError.message);
                }
            }
            
        } else {
            console.log('⚠️ Nenhuma conta de anúncios encontrada');
            console.log('💡 Verifique se:');
            console.log('   - Você tem contas de anúncios criadas');
            console.log('   - As permissões estão corretas');
            console.log('   - O token não expirou');
        }
        
    } catch (error) {
        console.error('❌ Erro no teste:', error);
        
        if (error.message.includes('Invalid access token')) {
            console.log('💡 Dica: O token pode ter expirado. Gere um novo token.');
        } else if (error.message.includes('CORS')) {
            console.log('💡 Dica: Erro de CORS. Teste em um servidor HTTPS ou use extensão.');
        }
    }
}

// Função para mostrar próximos passos
function proximosPassos() {
    console.log(`
🎯 PRÓXIMOS PASSOS PARA USAR A INTEGRAÇÃO META ADS

1️⃣ TESTAR A API
   Execute: testarMinhaAPI()
   
2️⃣ ADICIONAR CLIENTE EXEMPLO  
   Execute: adicionarClienteMetaExemplo()
   
3️⃣ CONFIGURAR CONTA REAL
   - Copie um ID de conta do teste (formato: act_xxxxxxxxxx)
   - Edite o cliente exemplo
   - Cole o ID no campo "ID da Conta de Anúncios"
   - Salve o cliente
   
4️⃣ SINCRONIZAR DADOS
   - Clique no botão "Sincronizar Meta Ads" no header
   - Ou execute: metaAdsIntegration.syncAllClients()
   
5️⃣ VER CAMPANHAS
   - Abra o modal do cliente com conta configurada
   - Clique em "Ver Campanhas" na seção Meta Ads

📚 DOCUMENTAÇÃO
   - Guia completo: META-ADS-SETUP.md
   - Configuração: meta-ads-config.js (já configurado!)
   
🔧 SUAS CREDENCIAIS CONFIGURADAS:
   - App ID: 766449519457592
   - Token: Configurado e ativo
   - Permissões: ads_read, ads_management, business_management
    `);
}

// Executar teste inicial quando carregar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        console.log('🚀 Meta Ads API carregada com suas credenciais!');
        proximosPassos();
    }, 2000);
});

// Exportar funções
window.metaAdsTesteReal = {
    testarMinhaAPI,
    adicionarClienteMetaExemplo,
    proximosPassos
};
