/**
 * Verificação rápida de token
 * Execute: verificarToken() no console
 */

// Função simples para verificar token
async function verificarToken() {
    console.clear();
    console.log('🔍 VERIFICAÇÃO DE TOKEN - INICIANDO...');
    console.log('=' .repeat(50));
    
    try {
        // Token direto do arquivo (para teste)
        const token = "EAAK5FO9YdTgBPKoyVGrCUyyCGqDrNrq5aMPljJDL7DcsRS6MZA4qxSF8ixwQtG3Yr6wmSojLWIUhknTZAJR54JgBFZAvwLI2x504pw6W7EOiDlhggZA0CfxNDnvIFZC1JFnX76r64fFoY3p6ue2cquNo9nAqKsZAk4M7tA9JUWqf3TIvzs8wQ13gZB4p1nVdpPRfNVZB0AJWwawA";
        
        console.log('🔑 Token encontrado:', token.substring(0, 20) + '...');
        
        // Teste 1: Verificar se o token funciona
        console.log('\n1️⃣ TESTANDO TOKEN');
        console.log('-'.repeat(30));
        
        const tokenUrl = `https://graph.facebook.com/v18.0/me?access_token=${token}`;
        
        const response = await fetch(tokenUrl);
        const data = await response.json();
        
        if (data.error) {
            console.log('❌ TOKEN INVÁLIDO!');
            console.log(`   Erro: ${data.error.message}`);
            console.log(`   Código: ${data.error.code}`);
            
            if (data.error.code === 190) {
                console.log('\n� TOKEN EXPIRADO!');
                console.log('🔧 COMO RENOVAR:');
                console.log('   1. Acesse: https://developers.facebook.com/tools/explorer/');
                console.log('   2. Selecione seu app');
                console.log('   3. Get Token > Get User Access Token');
                console.log('   4. Marque: ads_read, ads_management, business_management, read_insights');
                console.log('   5. Generate Access Token');
                console.log('   6. Copie o novo token');
                console.log('   7. Cole no meta-ads-config.js (linha 13)');
            }
            
            return false;
        }
        
        console.log('✅ TOKEN VÁLIDO!');
        console.log(`   Usuário: ${data.name}`);
        console.log(`   ID: ${data.id}`);
        
        // Teste 2: Verificar acesso à conta
        console.log('\n2️⃣ TESTANDO ACESSO À CONTA');
        console.log('-'.repeat(30));
        
        const accountId = 'act_2848430981963672';
        const accountUrl = `https://graph.facebook.com/v18.0/${accountId}?fields=id,name,account_status,amount_spent,currency&access_token=${token}`;
        
        const accountResponse = await fetch(accountUrl);
        const accountData = await accountResponse.json();
        
        if (accountData.error) {
            console.log('❌ ERRO NO ACESSO À CONTA!');
            console.log(`   Erro: ${accountData.error.message}`);
            console.log(`   Código: ${accountData.error.code}`);
            return false;
        }
        
        console.log('✅ ACESSO À CONTA OK!');
        console.log(`   Nome: ${accountData.name}`);
        console.log(`   Status: ${accountData.account_status}`);
        console.log(`   Gasto total: ${accountData.amount_spent ? (accountData.amount_spent / 100).toFixed(2) : 'N/A'} ${accountData.currency}`);
        
        // Teste 3: Verificar insights
        console.log('\n3️⃣ TESTANDO INSIGHTS');
        console.log('-'.repeat(30));
        
        const insightsUrl = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend,impressions,clicks&date_preset=last_30_days&access_token=${token}`;
        
        const insightsResponse = await fetch(insightsUrl);
        const insightsData = await insightsResponse.json();
        
        if (insightsData.error) {
            console.log('❌ ERRO NOS INSIGHTS!');
            console.log(`   Erro: ${insightsData.error.message}`);
            console.log(`   Código: ${insightsData.error.code}`);
            return false;
        }
        
        if (insightsData.data && insightsData.data.length > 0) {
            const insight = insightsData.data[0];
            console.log('✅ INSIGHTS OK!');
            console.log(`   💰 Gasto (últimos 30 dias): R$ ${parseFloat(insight.spend || 0).toFixed(2)}`);
            console.log(`   👁️ Impressões: ${parseInt(insight.impressions || 0).toLocaleString('pt-BR')}`);
            console.log(`   🖱️ Cliques: ${parseInt(insight.clicks || 0).toLocaleString('pt-BR')}`);
        } else {
            console.log('ℹ️ Sem dados de insights para este período');
        }
        
        console.log('\n🎉 VERIFICAÇÃO CONCLUÍDA COM SUCESSO!');
        console.log('   Todos os testes passaram. O sistema está funcionando.');
        
        return true;
        
    } catch (error) {
        console.log('❌ ERRO NA VERIFICAÇÃO:', error.message);
        console.log('   Verifique sua conexão com a internet');
        return false;
    }
}

// Função para executar teste imediatamente ao carregar
function testeImediato() {
    console.log('� EXECUTANDO TESTE IMEDIATO...');
    verificarToken();
}

// Executar automaticamente
console.log('🔧 Verificador carregado! Execute: verificarToken()');

// Disponibilizar globalmente
window.verificarToken = verificarToken;
window.testeImediato = testeImediato;
