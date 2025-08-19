/**
 * Teste direto e simplificado para a conta act_2848430981963672
 * Execute: testeRapido() no console
 */

async function testeRapido() {
    console.clear();
    console.log('🔍 TESTE RÁPIDO - CONTA act_2848430981963672');
    console.log('=' .repeat(50));
    
    const accountId = 'act_2848430981963672';
    
    try {
        // 1. Teste básico de acesso
        console.log('\n1️⃣ TESTE BÁSICO DE ACESSO');
        console.log('-'.repeat(30));
        
        const tokenUrl = `https://graph.facebook.com/v18.0/me?access_token=${metaAdsAPI.config.accessToken}`;
        const tokenResponse = await fetch(tokenUrl);
        const tokenData = await tokenResponse.json();
        
        if (tokenData.error) {
            console.log('❌ Token inválido:', tokenData.error.message);
            console.log('🔧 Solução: Regenere o token no Graph API Explorer');
            return;
        } else {
            console.log('✅ Token válido para:', tokenData.name);
        }
        
        // 2. Dados básicos da conta
        console.log('\n2️⃣ DADOS BÁSICOS DA CONTA');
        console.log('-'.repeat(30));
        
        const accountUrl = `https://graph.facebook.com/v18.0/${accountId}?fields=id,name,account_status,amount_spent,balance,currency,timezone_name&access_token=${metaAdsAPI.config.accessToken}`;
        const accountResponse = await fetch(accountUrl);
        const accountData = await accountResponse.json();
        
        if (accountData.error) {
            console.log('❌ Erro na conta:', accountData.error.message);
            return;
        }
        
        console.log('✅ Dados da conta:');
        console.log(`   📛 Nome: ${accountData.name}`);
        console.log(`   💰 Gasto total: ${accountData.amount_spent ? (accountData.amount_spent / 100).toFixed(2) : 'N/A'} ${accountData.currency}`);
        console.log(`   💳 Saldo: ${accountData.balance ? (accountData.balance / 100).toFixed(2) : 'N/A'} ${accountData.currency}`);
        console.log(`   🌍 Fuso: ${accountData.timezone_name}`);
        console.log(`   📊 Status: ${accountData.account_status}`);
        
        // 3. Teste de insights simples
        console.log('\n3️⃣ INSIGHTS ÚLTIMOS 30 DIAS');
        console.log('-'.repeat(30));
        
        const insightsUrl = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend,impressions,clicks,date_start,date_stop&date_preset=last_30_days&access_token=${metaAdsAPI.config.accessToken}`;
        console.log('📡 URL:', insightsUrl);
        
        const insightsResponse = await fetch(insightsUrl);
        const insightsData = await insightsResponse.json();
        
        if (insightsData.error) {
            console.log('❌ Erro nos insights:', insightsData.error.message);
            console.log(`   Código: ${insightsData.error.code}`);
            
            if (insightsData.error.code === 190) {
                console.log('🔧 Solução: Token expirado, regenere no Graph API Explorer');
            }
        } else if (insightsData.data && insightsData.data.length > 0) {
            const insight = insightsData.data[0];
            console.log('✅ Insights encontrados:');
            console.log(`   💰 Gasto: R$ ${parseFloat(insight.spend || 0).toFixed(2)}`);
            console.log(`   👁️ Impressões: ${parseInt(insight.impressions || 0).toLocaleString('pt-BR')}`);
            console.log(`   🖱️ Cliques: ${parseInt(insight.clicks || 0).toLocaleString('pt-BR')}`);
            console.log(`   📅 Período: ${insight.date_start} até ${insight.date_stop}`);
            
            // Comparação com valor esperado
            const gastoAtual = parseFloat(insight.spend || 0);
            const gastoEsperado = 100;
            
            console.log('\n📊 COMPARAÇÃO:');
            console.log(`   💰 Valor atual da API: R$ ${gastoAtual.toFixed(2)}`);
            console.log(`   💰 Valor esperado (Manager): ~R$ ${gastoEsperado}`);
            console.log(`   📊 Diferença: R$ ${(gastoEsperado - gastoAtual).toFixed(2)}`);
            
            if (gastoAtual < gastoEsperado * 0.5) {
                console.log('⚠️ DIFERENÇA SIGNIFICATIVA DETECTADA!');
                console.log('   🔍 Possíveis causas:');
                console.log('   • Fuso horário diferente (mais provável)');
                console.log('   • Cache da API desatualizado');
                console.log('   • Filtros no Meta Ads Manager');
            }
        } else {
            console.log('ℹ️ Nenhum insight disponível para este período');
        }
        
        // 4. Teste com período menor
        console.log('\n4️⃣ TESTE COM PERÍODO MENOR (7 DIAS)');
        console.log('-'.repeat(30));
        
        const insights7Url = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend&date_preset=last_7_days&access_token=${metaAdsAPI.config.accessToken}`;
        const insights7Response = await fetch(insights7Url);
        const insights7Data = await insights7Response.json();
        
        if (insights7Data.data && insights7Data.data.length > 0) {
            console.log(`✅ Últimos 7 dias: R$ ${parseFloat(insights7Data.data[0].spend || 0).toFixed(2)}`);
        } else {
            console.log('ℹ️ Sem dados para últimos 7 dias');
        }
        
        // 5. URLs para teste manual
        console.log('\n5️⃣ URLS PARA TESTE MANUAL');
        console.log('-'.repeat(30));
        
        const explorerUrls = [
            `https://developers.facebook.com/tools/explorer/?method=GET&path=${accountId}%2Finsights%3Ffields%3Dspend%26date_preset%3Dlast_30_days&version=v18.0`,
            `https://developers.facebook.com/tools/explorer/?method=GET&path=${accountId}%3Ffields%3Damount_spent%2Ccurrency&version=v18.0`
        ];
        
        console.log('🔗 Teste estes links no Graph API Explorer:');
        explorerUrls.forEach((url, index) => {
            console.log(`${index + 1}. ${url}`);
        });
        
        console.log('\n📝 Como usar:');
        console.log('1. Clique no link acima');
        console.log('2. Cole seu token de acesso');
        console.log('3. Clique em "Submit"');
        console.log('4. Compare os valores');
        
        // 6. Próximos passos
        console.log('\n6️⃣ PRÓXIMOS PASSOS');
        console.log('-'.repeat(30));
        
        console.log('🎯 Para resolver a diferença:');
        console.log('   1. Teste as URLs acima no Graph API Explorer');
        console.log('   2. Verifique se há filtros no Meta Ads Manager');
        console.log('   3. Compare os períodos exatos (data/hora)');
        console.log('   4. Se persistir, aguarde 30 minutos (cache da API)');
        
    } catch (error) {
        console.error('❌ Erro no teste rápido:', error);
    }
}

// Função para regenerar token
function comoRegenerarToken() {
    console.log('\n🔑 COMO REGENERAR O TOKEN:');
    console.log('-'.repeat(30));
    console.log('1. Acesse: https://developers.facebook.com/tools/explorer/');
    console.log('2. Selecione seu app');
    console.log('3. Clique em "Get Token" > "Get User Access Token"');
    console.log('4. Marque: ads_read, ads_management, business_management, read_insights');
    console.log('5. Clique em "Generate Access Token"');
    console.log('6. Copie o novo token');
    console.log('7. Atualize em meta-ads-config.js');
}

// Exportar para console
window.testeRapido = testeRapido;
window.comoRegenerarToken = comoRegenerarToken;
