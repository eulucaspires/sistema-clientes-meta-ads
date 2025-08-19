/**
 * Auto-execução de diagnóstico quando a página carregar
 * Este arquivo executa automaticamente o diagnóstico completo
 */

document.addEventListener('DOMContentLoaded', async () => {
    // Aguardar 2 segundos para garantir que tudo carregou
    setTimeout(async () => {
        console.clear();
        console.log('🚀 EXECUTANDO DIAGNÓSTICO AUTOMÁTICO');
        console.log('=' .repeat(50));
        
        try {
            // Verificar se metaAdsAPI está disponível
            if (typeof metaAdsAPI === 'undefined') {
                console.log('❌ metaAdsAPI não está carregado. Verifique se meta-ads-config.js foi carregado.');
                return;
            }
            
            console.log('✅ API carregada, iniciando diagnóstico...\n');
            
            // Executar teste rápido automaticamente
            await executarTesteAutomatico();
            
        } catch (error) {
            console.error('❌ Erro no diagnóstico automático:', error);
        }
    }, 2000);
});

async function executarTesteAutomatico() {
    console.log('🔍 DIAGNÓSTICO AUTOMÁTICO - CONTA act_2848430981963672');
    console.log('=' .repeat(50));
    
    const accountId = 'act_2848430981963672';
    
    try {
        // 1. Verificar token
        console.log('\n1️⃣ VERIFICANDO TOKEN');
        console.log('-'.repeat(30));
        
        const tokenUrl = `https://graph.facebook.com/v18.0/me?access_token=${metaAdsAPI.config.accessToken}`;
        const tokenResponse = await fetch(tokenUrl);
        const tokenData = await tokenResponse.json();
        
        if (tokenData.error) {
            console.log('❌ TOKEN INVÁLIDO:', tokenData.error.message);
            if (tokenData.error.code === 190) {
                console.log('🔧 SOLUÇÃO: Token expirado, precisa ser regenerado');
                mostrarComoRegenerarToken();
                return;
            }
        } else {
            console.log('✅ Token válido para:', tokenData.name);
        }
        
        // 2. Verificar conta
        console.log('\n2️⃣ VERIFICANDO CONTA');
        console.log('-'.repeat(30));
        
        const accountUrl = `https://graph.facebook.com/v18.0/${accountId}?fields=id,name,account_status,amount_spent,balance,currency,timezone_name&access_token=${metaAdsAPI.config.accessToken}`;
        const accountResponse = await fetch(accountUrl);
        const accountData = await accountResponse.json();
        
        if (accountData.error) {
            console.log('❌ ERRO NA CONTA:', accountData.error.message);
            console.log('   Código:', accountData.error.code);
            return;
        }
        
        console.log('✅ DADOS DA CONTA:');
        console.log(`   📛 Nome: ${accountData.name}`);
        console.log(`   💰 Gasto total: ${accountData.amount_spent ? (accountData.amount_spent / 100).toFixed(2) : 'N/A'} ${accountData.currency}`);
        console.log(`   💳 Saldo: ${accountData.balance ? (accountData.balance / 100).toFixed(2) : 'N/A'} ${accountData.currency}`);
        console.log(`   🌍 Fuso: ${accountData.timezone_name}`);
        console.log(`   📊 Status: ${accountData.account_status}`);
        
        // 3. Testar insights
        console.log('\n3️⃣ TESTANDO INSIGHTS (ÚLTIMOS 30 DIAS)');
        console.log('-'.repeat(30));
        
        const insightsUrl = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend,impressions,clicks,date_start,date_stop&date_preset=last_30_days&access_token=${metaAdsAPI.config.accessToken}`;
        const insightsResponse = await fetch(insightsUrl);
        const insightsData = await insightsResponse.json();
        
        if (insightsData.error) {
            console.log('❌ ERRO NOS INSIGHTS:', insightsData.error.message);
            console.log(`   Código: ${insightsData.error.code}`);
        } else if (insightsData.data && insightsData.data.length > 0) {
            const insight = insightsData.data[0];
            const gastoAPI = parseFloat(insight.spend || 0);
            
            console.log('✅ INSIGHTS ENCONTRADOS:');
            console.log(`   💰 Gasto: R$ ${gastoAPI.toFixed(2)}`);
            console.log(`   👁️ Impressões: ${parseInt(insight.impressions || 0).toLocaleString('pt-BR')}`);
            console.log(`   🖱️ Cliques: ${parseInt(insight.clicks || 0).toLocaleString('pt-BR')}`);
            console.log(`   📅 Período: ${insight.date_start} até ${insight.date_stop}`);
            
            // 4. Análise automática
            console.log('\n4️⃣ ANÁLISE AUTOMÁTICA');
            console.log('-'.repeat(30));
            
            const gastoEsperado = 100; // Valor que deveria aparecer no Manager
            const diferenca = gastoEsperado - gastoAPI;
            
            console.log(`   💰 Valor API: R$ ${gastoAPI.toFixed(2)}`);
            console.log(`   💰 Valor esperado (Manager): R$ ${gastoEsperado.toFixed(2)}`);
            console.log(`   📊 Diferença: R$ ${diferenca.toFixed(2)}`);
            
            if (diferenca > 50) {
                console.log('\n⚠️ DIFERENÇA SIGNIFICATIVA DETECTADA!');
                console.log('   🔍 Principais causas prováveis:');
                console.log('   • Fuso horário (API usa UTC, Manager usa local)');
                console.log('   • Cache da API (delay de 15-30 minutos)');
                console.log('   • Filtros aplicados no Meta Ads Manager');
                console.log('   • Período de dados ligeiramente diferente');
                
                // Testar outros períodos automaticamente
                await testarOutrosPeriodos(accountId);
            } else {
                console.log('\n✅ Valores estão próximos, diferença aceitável');
            }
            
        } else {
            console.log('ℹ️ Nenhum insight disponível para este período');
        }
        
        // 5. Gerar URLs para teste manual
        console.log('\n5️⃣ URLS PARA TESTE MANUAL');
        console.log('-'.repeat(30));
        gerarUrlsAutomaticamente(accountId);
        
        // 6. Próximos passos
        console.log('\n6️⃣ PRÓXIMOS PASSOS RECOMENDADOS');
        console.log('-'.repeat(30));
        console.log('   1. Teste as URLs geradas acima no Graph API Explorer');
        console.log('   2. Compare com o Meta Ads Manager no mesmo período');
        console.log('   3. Se houver diferença, aguarde 30 minutos (cache)');
        console.log('   4. Verifique se há filtros ativos no Manager');
        
    } catch (error) {
        console.error('❌ Erro no diagnóstico automático:', error);
    }
}

async function testarOutrosPeriodos(accountId) {
    console.log('\n📅 TESTANDO OUTROS PERÍODOS');
    console.log('-'.repeat(30));
    
    const periodos = [
        { preset: 'last_7_days', nome: 'Últimos 7 dias' },
        { preset: 'last_14_days', nome: 'Últimos 14 dias' },
        { preset: 'this_month', nome: 'Este mês' }
    ];
    
    for (const periodo of periodos) {
        try {
            const url = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend&date_preset=${periodo.preset}&access_token=${metaAdsAPI.config.accessToken}`;
            const response = await fetch(url);
            const data = await response.json();
            
            if (data.data && data.data.length > 0) {
                console.log(`   📊 ${periodo.nome}: R$ ${parseFloat(data.data[0].spend || 0).toFixed(2)}`);
            } else {
                console.log(`   📊 ${periodo.nome}: Sem dados`);
            }
        } catch (error) {
            console.log(`   ❌ ${periodo.nome}: Erro - ${error.message}`);
        }
    }
}

function gerarUrlsAutomaticamente(accountId) {
    const urls = [
        {
            nome: 'Insights últimos 30 dias',
            url: `https://developers.facebook.com/tools/explorer/?method=GET&path=${accountId}%2Finsights%3Ffields%3Dspend%2Cimpressions%2Cclicks%26date_preset%3Dlast_30_days&version=v18.0`
        },
        {
            nome: 'Dados da conta',
            url: `https://developers.facebook.com/tools/explorer/?method=GET&path=${accountId}%3Ffields%3Damount_spent%2Ccurrency%2Ctimezone_name&version=v18.0`
        }
    ];
    
    console.log('🔗 URLs para Graph API Explorer:');
    urls.forEach((item, index) => {
        console.log(`${index + 1}. ${item.nome}:`);
        console.log(`   ${item.url}`);
    });
}

function mostrarComoRegenerarToken() {
    console.log('\n🔑 COMO REGENERAR O TOKEN:');
    console.log('-'.repeat(30));
    console.log('1. Acesse: https://developers.facebook.com/tools/explorer/');
    console.log('2. Selecione seu app');
    console.log('3. Get Token > Get User Access Token');
    console.log('4. Marque: ads_read, ads_management, business_management, read_insights');
    console.log('5. Generate Access Token');
    console.log('6. Copie o token e atualize em meta-ads-config.js');
}

// Função para executar manualmente se necessário
window.executarDiagnosticoManual = executarTesteAutomatico;
