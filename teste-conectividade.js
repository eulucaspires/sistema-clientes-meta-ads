/**
 * Teste de Conectividade Básico - Meta Ads API
 * Execute no navegador para diagnosticar problemas de conexão
 */

async function testeConectividadeBasico() {
    console.log('🔬 TESTE DE CONECTIVIDADE BÁSICO');
    console.log('=================================');
    
    // Token atual do sistema
    const token = "SEU_ACCESS_TOKEN_AQUI";
    
    console.log('Token sendo testado:', token.substring(0, 30) + '...');
    
    try {
        console.log('🌐 Testando conectividade básica...');
        
        // Teste 1: Endpoint /me
        const response = await fetch(`https://graph.facebook.com/v18.0/me?access_token=${token}`);
        const data = await response.json();
        
        console.log('Resposta do servidor:');
        console.log('Status:', response.status);
        console.log('OK:', response.ok);
        console.log('Dados:', data);
        
        if (response.ok) {
            if (data.id) {
                console.log('✅ CONEXÃO OK - Token válido');
                console.log('Usuário/App:', data.name || data.id);
                
                // Teste 2: Contas de anúncio
                await testarContasAnuncio(token);
                
            } else {
                console.log('⚠️ Resposta estranha - sem ID');
            }
        } else {
            console.log('❌ ERRO NA CONEXÃO');
            
            if (data.error) {
                const error = data.error;
                console.log('Código do erro:', error.code);
                console.log('Tipo do erro:', error.type);
                console.log('Mensagem:', error.message);
                
                // Diagnóstico baseado no erro
                diagnosticarErro(error);
            }
        }
        
    } catch (networkError) {
        console.log('❌ ERRO DE REDE');
        console.log('Erro:', networkError);
        console.log('💡 Possíveis causas:');
        console.log('  • Sem conexão com a internet');
        console.log('  • Firewall bloqueando requisições');
        console.log('  • Problema de CORS (improvável com Meta API)');
    }
}

async function testarContasAnuncio(token) {
    console.log('\n📊 Testando acesso às contas de anúncio...');
    
    try {
        const response = await fetch(`https://graph.facebook.com/v18.0/me/adaccounts?fields=id,name,account_status&access_token=${token}`);
        const data = await response.json();
        
        if (response.ok && data.data) {
            console.log(`✅ ${data.data.length} conta(s) de anúncio encontrada(s):`);
            
            data.data.forEach((account, index) => {
                console.log(`  ${index + 1}. ${account.name} (${account.id})`);
                console.log(`     Status: ${account.account_status}`);
            });
            
            // Se há contas, testar uma específica
            if (data.data.length > 0) {
                const primeiraContaId = data.data[0].id;
                await testarConta(token, primeiraContaId);
            }
            
        } else {
            console.log('❌ Erro ao acessar contas:', data.error?.message);
        }
        
    } catch (error) {
        console.log('❌ Erro na requisição de contas:', error);
    }
}

async function testarConta(token, accountId) {
    console.log(`\n🏢 Testando conta específica: ${accountId}`);
    
    try {
        const response = await fetch(`https://graph.facebook.com/v18.0/${accountId}?fields=id,name,account_status,currency,amount_spent&access_token=${token}`);
        const data = await response.json();
        
        if (response.ok && data.id) {
            console.log('✅ Detalhes da conta:');
            console.log(`  Nome: ${data.name}`);
            console.log(`  Status: ${data.account_status}`);
            console.log(`  Moeda: ${data.currency}`);
            console.log(`  Gasto: ${data.amount_spent ? 'R$ ' + (parseFloat(data.amount_spent) / 100).toFixed(2) : 'N/A'}`);
            
            // Testar campanhas desta conta
            await testarCampanhasConta(token, accountId);
            
        } else {
            console.log('❌ Erro ao acessar detalhes da conta:', data.error?.message);
        }
        
    } catch (error) {
        console.log('❌ Erro na requisição da conta:', error);
    }
}

async function testarCampanhasConta(token, accountId) {
    console.log(`\n🎯 Testando campanhas da conta: ${accountId}`);
    
    try {
        const response = await fetch(`https://graph.facebook.com/v18.0/${accountId}/campaigns?fields=id,name,status&limit=3&access_token=${token}`);
        const data = await response.json();
        
        if (response.ok && data.data) {
            console.log(`✅ ${data.data.length} campanha(s) encontrada(s):`);
            
            data.data.forEach((campaign, index) => {
                console.log(`  ${index + 1}. ${campaign.name}`);
                console.log(`     ID: ${campaign.id}`);
                console.log(`     Status: ${campaign.status}`);
            });
            
        } else {
            console.log('❌ Erro ao acessar campanhas:', data.error?.message);
        }
        
    } catch (error) {
        console.log('❌ Erro na requisição de campanhas:', error);
    }
}

function diagnosticarErro(error) {
    console.log('\n🔍 DIAGNÓSTICO DO ERRO:');
    console.log('=======================');
    
    switch (error.code) {
        case 190:
            console.log('❌ ERRO 190 - Token de acesso inválido');
            console.log('💡 SOLUÇÕES:');
            console.log('  • O token expirou - gere um novo');
            console.log('  • Token revogado - gere um novo');
            console.log('  • Token malformado - verifique se copiou corretamente');
            console.log('  • Use: configurarNovoToken("SEU_NOVO_TOKEN")');
            break;
            
        case 100:
            console.log('❌ ERRO 100 - Parâmetro inválido');
            console.log('💡 Possível problema na requisição ou permissões');
            break;
            
        case 200:
            console.log('❌ ERRO 200 - Permissão negada');
            console.log('💡 O token não tem permissões necessárias');
            console.log('  • Regenere o token com permissões ads_read');
            break;
            
        case 102:
            console.log('❌ ERRO 102 - Sessão expirada');
            console.log('💡 Faça login novamente e gere novo token');
            break;
            
        default:
            console.log(`❌ ERRO ${error.code} - ${error.message}`);
            console.log('💡 Consulte a documentação da Meta API');
    }
    
    // Instruções gerais
    console.log('\n🔧 PASSOS PARA CORRIGIR:');
    console.log('1. Vá em: https://developers.facebook.com/tools/explorer/');
    console.log('2. Gere um novo Access Token');
    console.log('3. Configure permissões ads_read');
    console.log('4. Use: configurarNovoToken("NOVO_TOKEN")');
}

// Executar teste automaticamente quando o script carregar
console.log('🚀 Executando teste de conectividade automático em 2 segundos...');
setTimeout(testeConectividadeBasico, 2000);

// Disponibilizar função globalmente
window.testeConectividadeBasico = testeConectividadeBasico;
