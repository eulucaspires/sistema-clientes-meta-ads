/**
 * Teste específico para conta act_2848430981963672
 * 
 * Este arquivo contém testes específicos para debugar
 * o problema dos gastos incorretos
 */

async function verificarPermissoes(accountId) {
    console.log('🔑 Verificando permissões do token...');
    
    try {
        // Verificar permissões do token
        const response = await fetch(`https://graph.facebook.com/v18.0/me/permissions?access_token=${metaAdsAPI.config.accessToken}`);
        const permissionsData = await response.json();
        
        console.log('📋 Permissões do token:');
        if (permissionsData.data) {
            permissionsData.data.forEach(perm => {
                console.log(`   ${perm.status === 'granted' ? '✅' : '❌'} ${perm.permission}`);
            });
        }
        
        // Verificar acesso específico à conta
        console.log('\n🏢 Verificando acesso à conta...');
        const accountResponse = await fetch(`https://graph.facebook.com/v18.0/${accountId}?fields=id,name,account_status,amount_spent,balance,currency&access_token=${metaAdsAPI.config.accessToken}`);
        const accountData = await accountResponse.json();
        
        if (accountData.error) {
            console.log('❌ Erro ao acessar conta:', accountData.error.message);
            console.log('   Código:', accountData.error.code);
            console.log('   Subcódigo:', accountData.error.error_subcode);
        } else {
            console.log('✅ Acesso à conta confirmado:');
            console.log('   📛 Nome:', accountData.name);
            console.log('   📊 Status:', accountData.account_status);
            console.log('   💰 Gasto total:', accountData.amount_spent ? `${accountData.amount_spent / 100} ${accountData.currency}` : 'N/A');
            console.log('   💳 Saldo:', accountData.balance ? `${accountData.balance / 100} ${accountData.currency}` : 'N/A');
        }
        
        // Verificar se consegue acessar insights básicos
        console.log('\n📊 Testando acesso a insights...');
        const insightsResponse = await fetch(`https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend,impressions,clicks&date_preset=last_30_days&access_token=${metaAdsAPI.config.accessToken}`);
        const insightsData = await insightsResponse.json();
        
        if (insightsData.error) {
            console.log('❌ Erro ao acessar insights:', insightsData.error.message);
            console.log('   🔧 Possível solução: Verificar se o token tem permissão ads_read');
        } else {
            console.log('✅ Acesso a insights confirmado');
            if (insightsData.data && insightsData.data.length > 0) {
                const insight = insightsData.data[0];
                console.log('   💰 Gasto (API direta):', insight.spend ? `${parseFloat(insight.spend).toFixed(2)} ${accountData.currency}` : 'N/A');
            }
        }
        
        return accountData;
        
    } catch (error) {
        console.log('❌ Erro na verificação de permissões:', error);
    }
}

async function testarContaEspecifica() {
    console.log('🔍 Testando conta específica: act_2848430981963672');
    
    const accountId = 'act_2848430981963672';
    
    try {
        // 0. Verificar permissões primeiro
        console.log('0️⃣ Verificando permissões e acesso...');
        await verificarPermissoes(accountId);
        
        // 1. Testar insights da conta diretamente
        console.log('\n1️⃣ Testando insights diretos da conta...');
        const accountInsights = await metaAdsAPI.getAccountInsights(accountId, 'last_30_days');
        
        if (accountInsights) {
            console.log('✅ Insights da conta (30 dias):');
            console.log('   💰 Gasto:', accountInsights.spend ? `R$ ${parseFloat(accountInsights.spend).toFixed(2)}` : 'N/A');
            console.log('   👁️ Impressões:', accountInsights.impressions ? parseInt(accountInsights.impressions).toLocaleString('pt-BR') : 'N/A');
            console.log('   🖱️ Cliques:', accountInsights.clicks ? parseInt(accountInsights.clicks).toLocaleString('pt-BR') : 'N/A');
            console.log('   📊 CTR:', accountInsights.ctr ? `${parseFloat(accountInsights.ctr).toFixed(2)}%` : 'N/A');
        } else {
            console.log('❌ Não foi possível obter insights da conta');
        }
        
        // 2. Testar diferentes períodos
        console.log('\n2️⃣ Testando diferentes períodos...');
        const periods = ['today', 'yesterday', 'last_7_days', 'last_14_days', 'last_30_days', 'last_90_days'];
        
        for (const period of periods) {
            try {
                const insights = await metaAdsAPI.getAccountInsights(accountId, period);
                if (insights && insights.spend) {
                    console.log(`   📅 ${period}: R$ ${parseFloat(insights.spend).toFixed(2)}`);
                } else {
                    console.log(`   📅 ${period}: Sem dados`);
                }
            } catch (error) {
                console.log(`   📅 ${period}: Erro - ${error.message}`);
            }
        }
        
        // 3. Testar campanhas individuais
        console.log('\n3️⃣ Testando campanhas individuais...');
        const campaigns = await metaAdsAPI.getCampaigns(accountId);
        
        if (campaigns && campaigns.length > 0) {
            console.log(`   📢 Encontradas ${campaigns.length} campanhas`);
            
            let totalSpendFromCampaigns = 0;
            
            for (const campaign of campaigns.slice(0, 5)) { // Primeiras 5 campanhas
                try {
                    const insights = await metaAdsAPI.getCampaignInsights(campaign.id, 'last_30_days');
                    if (insights && insights.spend) {
                        const spend = parseFloat(insights.spend);
                        totalSpendFromCampaigns += spend;
                        console.log(`   📊 ${campaign.name}: R$ ${spend.toFixed(2)} (${insights.date_range_used || 'last_30_days'})`);
                    } else {
                        console.log(`   📊 ${campaign.name}: Sem dados de insights`);
                    }
                } catch (error) {
                    console.log(`   📊 ${campaign.name}: Erro - ${error.message}`);
                }
            }
            
            console.log(`\n   💰 Total das campanhas testadas: R$ ${totalSpendFromCampaigns.toFixed(2)}`);
        }
        
        // 4. Testar API com diferentes campos
        console.log('\n4️⃣ Testando com campos específicos...');
        try {
            const response = await metaAdsAPI.makeRequest(
                `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend,account_currency,date_start,date_stop&date_preset=last_30_days&level=account`
            );
            
            if (response.data && response.data.length > 0) {
                const data = response.data[0];
                console.log('   🔧 Resposta completa da API:');
                console.log('   📊 Dados:', JSON.stringify(data, null, 2));
            }
        } catch (error) {
            console.log('   ❌ Erro na requisição específica:', error.message);
        }
        
        // 5. Comparar com dados do sistema
        console.log('\n5️⃣ Comparando com dados do sistema...');
        const clientData = await metaAdsAPI.getClientData(accountId);
        
        if (clientData) {
            console.log('   📊 Dados do sistema:');
            console.log('   💰 Saldo da conta:', clientData.account ? `R$ ${clientData.account.balance.toFixed(2)}` : 'N/A');
            console.log('   📈 Gasto (summary):', `R$ ${clientData.summary.totalSpend.toFixed(2)}`);
            console.log('   📈 Gasto (account insights):', clientData.accountInsights ? `R$ ${parseFloat(clientData.accountInsights.spend || 0).toFixed(2)}` : 'N/A');
        }
        
        // 6. Teste intensivo de valores
        console.log('\n6️⃣ EXECUTANDO TESTE INTENSIVO...');
        console.log('   🔍 Para análise completa, execute: testeValoresIntensivo()');
        console.log('   🔗 Para URLs do Graph Explorer: gerarUrlGraphExplorer()');
        
        // 7. Comparação com valores esperados
        console.log('\n7️⃣ COMPARAÇÃO COM VALORES ESPERADOS');
        console.log('-'.repeat(30));
        console.log('   💰 Valor no Meta Ads Manager: ~R$ 100+');
        console.log('   💰 Valor atual da API: R$ 30 (incorreto)');
        console.log('   📊 Diferença: ~R$ 70');
        console.log('   ⚠️ Possíveis causas:');
        console.log('      • Fuso horário diferente');
        console.log('      • Cache da API desatualizado');
        console.log('      • Filtros aplicados no Manager');
        console.log('      • Período de dados diferente');
        console.log('      • Conversão de moeda em tempo real');
        
    } catch (error) {
        console.error('❌ Erro geral no teste:', error);
    }
}

// Função para testar cache/atualização
async function testarAtualizacaoCache() {
    console.log('🔄 Testando limpeza de cache...');
    
    const accountId = 'act_2848430981963672';
    
    try {
        // Fazer múltiplas requisições para ver se há cache
        for (let i = 1; i <= 3; i++) {
            console.log(`\n📊 Requisição ${i}:`);
            const insights = await metaAdsAPI.getAccountInsights(accountId, 'last_30_days');
            if (insights) {
                console.log(`   💰 Gasto: R$ ${parseFloat(insights.spend || 0).toFixed(2)}`);
                console.log(`   🕐 Timestamp: ${new Date().toLocaleTimeString()}`);
            }
        }
    } catch (error) {
        console.error('❌ Erro no teste de cache:', error);
    }
}

// Função para comparar com Gerenciador de Anúncios
function orientacoesGerenciador() {
    console.log(`
🎯 ORIENTAÇÕES PARA COMPARAR COM GERENCIADOR DE ANÚNCIOS

1️⃣ VERIFICAR NO GERENCIADOR:
   - Acesse: https://business.facebook.com/adsmanager
   - Selecione a conta: act_2848430981963672
   - Verifique o período: últimos 30 dias
   - Veja os valores exatos de "Valor gasto"

2️⃣ POSSÍVEIS CAUSAS DA DIFERENÇA:
   - Período de dados diferente (API vs Gerenciador)
   - Fuso horário diferente
   - Cache da API do Facebook
   - Dados não sincronizados

3️⃣ TESTES RECOMENDADOS:
   - Execute: testarContaEspecifica()
   - Execute: testeValoresIntensivo()
   - Execute: gerarUrlGraphExplorer()
   - Execute: testarAtualizacaoCache()
   - Compare os resultados com o Gerenciador

4️⃣ SE OS VALORES AINDA ESTIVEREM DIFERENTES:
   - Aguarde alguns minutos (dados podem estar defasados)
   - Teste com período menor (last_7_days)
   - Verifique se não há filtros no Gerenciador
   - Use as URLs do Graph Explorer para teste direto
    `);
}

// Auto-executar orientações
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        console.log('🔧 Teste específico para conta act_2848430981963672 carregado!');
        orientacoesGerenciador();
    }, 3000);
});

// Exportar funções para console
window.testeContaEspecifica = {
    testarContaEspecifica,
    testarAtualizacaoCache,
    orientacoesGerenciador
};
