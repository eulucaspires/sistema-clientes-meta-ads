/**
 * Teste detalhado de permissões e dados da Meta Ads API
 * 
 * Execute: testePermissoesCompleto() no console
 */

async function testePermissoesCompleto() {
    console.log('🔍 TESTE COMPLETO DE PERMISSÕES E DADOS');
    console.log('=' .repeat(50));
    
    const accountId = 'act_2848430981963672';
    
    // 1. Verificar permissões básicas
    await verificarPermissoesBasicas();
    
    // 2. Verificar acesso à conta
    const accountInfo = await verificarAcessoConta(accountId);
    
    // 3. Testar diferentes períodos
    await testarDiferentesPeriodos(accountId);
    
    // 4. Comparar com Graph API Explorer
    await compararComGraphExplorer(accountId);
    
    // 5. Verificar limitações de tempo real
    await verificarLimitacoes(accountId);
}

async function verificarPermissoesBasicas() {
    console.log('\n1️⃣ VERIFICANDO PERMISSÕES BÁSICAS');
    console.log('-'.repeat(30));
    
    try {
        const response = await fetch(`https://graph.facebook.com/v18.0/me/permissions?access_token=${metaAdsAPI.config.accessToken}`);
        const data = await response.json();
        
        const permissoesNecessarias = [
            'ads_read',
            'ads_management', 
            'business_management',
            'read_insights'
        ];
        
        console.log('📋 Status das permissões necessárias:');
        
        if (data.data) {
            const permissoes = {};
            data.data.forEach(p => {
                permissoes[p.permission] = p.status;
            });
            
            permissoesNecessarias.forEach(perm => {
                const status = permissoes[perm] || 'não encontrada';
                const emoji = status === 'granted' ? '✅' : '❌';
                console.log(`   ${emoji} ${perm}: ${status}`);
            });
        }
        
    } catch (error) {
        console.log('❌ Erro ao verificar permissões:', error);
    }
}

async function verificarAcessoConta(accountId) {
    console.log('\n2️⃣ VERIFICANDO ACESSO À CONTA');
    console.log('-'.repeat(30));
    
    try {
        const url = `https://graph.facebook.com/v18.0/${accountId}?fields=id,name,account_status,amount_spent,balance,currency,timezone_name,created_time&access_token=${metaAdsAPI.config.accessToken}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.error) {
            console.log('❌ Erro:', data.error.message);
            console.log('   Código:', data.error.code);
            if (data.error.error_subcode) {
                console.log('   Subcódigo:', data.error.error_subcode);
            }
            return null;
        }
        
        console.log('✅ Informações da conta:');
        console.log(`   📛 Nome: ${data.name}`);
        console.log(`   🆔 ID: ${data.id}`);
        console.log(`   📊 Status: ${data.account_status}`);
        console.log(`   💰 Gasto total: ${data.amount_spent ? (data.amount_spent / 100).toFixed(2) : 'N/A'} ${data.currency}`);
        console.log(`   💳 Saldo: ${data.balance ? (data.balance / 100).toFixed(2) : 'N/A'} ${data.currency}`);
        console.log(`   🌍 Fuso: ${data.timezone_name}`);
        console.log(`   📅 Criada em: ${new Date(data.created_time).toLocaleDateString('pt-BR')}`);
        
        return data;
        
    } catch (error) {
        console.log('❌ Erro ao acessar conta:', error);
        return null;
    }
}

async function testarApiDireta(accountId, datePreset) {
    console.log(`   🔬 Teste direto da API para ${datePreset}:`);
    
    try {
        // Primeiro, verificar se o token está válido
        const tokenCheck = await fetch(`https://graph.facebook.com/v18.0/me?access_token=${metaAdsAPI.config.accessToken}`);
        const tokenData = await tokenCheck.json();
        
        if (tokenData.error) {
            console.log(`   ❌ Token inválido: ${tokenData.error.message}`);
            return;
        }
        
        // Testar com diferentes formatos de URL
        const urls = [
            `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend&date_preset=${datePreset}`,
            `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend,impressions&date_preset=${datePreset}`,
            `https://graph.facebook.com/v18.0/${accountId}/insights?date_preset=${datePreset}`
        ];
        
        for (let i = 0; i < urls.length; i++) {
            try {
                const fullUrl = `${urls[i]}&access_token=${metaAdsAPI.config.accessToken}`;
                console.log(`   🌐 Testando URL ${i + 1}: ${urls[i]}`);
                
                const response = await fetch(fullUrl);
                const data = await response.json();
                
                if (data.error) {
                    console.log(`   ❌ Erro ${i + 1}: ${data.error.message} (Código: ${data.error.code})`);
                    if (data.error.error_subcode) {
                        console.log(`   🔧 Subcódigo: ${data.error.error_subcode}`);
                    }
                } else {
                    console.log(`   ✅ URL ${i + 1} funcionou!`);
                    if (data.data && data.data.length > 0) {
                        console.log(`   💰 Dados: ${JSON.stringify(data.data[0], null, 2)}`);
                    }
                    break; // Se uma URL funcionou, não precisa testar as outras
                }
                
            } catch (fetchError) {
                console.log(`   ❌ Erro de rede ${i + 1}: ${fetchError.message}`);
            }
        }
        
    } catch (error) {
        console.log(`   ❌ Erro geral no teste direto: ${error.message}`);
    }
}

async function testarDiferentesPeriodos(accountId) {
    console.log('\n3️⃣ TESTANDO DIFERENTES PERÍODOS');
    console.log('-'.repeat(30));
    
    const periodos = [
        { preset: 'today', nome: 'Hoje' },
        { preset: 'yesterday', nome: 'Ontem' },
        { preset: 'last_7_days', nome: 'Últimos 7 dias' },
        { preset: 'last_30_days', nome: 'Últimos 30 dias' },
        { preset: 'this_month', nome: 'Este mês' },
        { preset: 'last_month', nome: 'Mês passado' }
    ];
    
    for (const periodo of periodos) {
        try {
            console.log(`\n📊 Testando: ${periodo.nome}`);
            
            // Usar o método do metaAdsAPI em vez de fetch direto
            const insights = await metaAdsAPI.getAccountInsights(accountId, periodo.preset);
            
            if (insights) {
                console.log(`   💰 Gasto: R$ ${parseFloat(insights.spend || 0).toFixed(2)}`);
                console.log(`   👁️ Impressões: ${parseInt(insights.impressions || 0).toLocaleString('pt-BR')}`);
                console.log(`   🖱️ Cliques: ${parseInt(insights.clicks || 0).toLocaleString('pt-BR')}`);
                console.log(`   📊 CTR: ${parseFloat(insights.ctr || 0).toFixed(2)}%`);
            } else {
                console.log('   ℹ️ Nenhum dado disponível');
            }
            
            // Pequena pausa entre requisições para evitar rate limit
            await new Promise(resolve => setTimeout(resolve, 500));
            
        } catch (error) {
            console.log(`   ❌ Erro no período ${periodo.nome}:`, error.message);
            
            // Se for erro 400, fazer um teste mais específico
            if (error.message.includes('400')) {
                console.log(`   🔧 Testando com API direta para ${periodo.nome}...`);
                await testarApiDireta(accountId, periodo.preset);
            }
        }
    }
}

async function compararComGraphExplorer(accountId) {
    console.log('\n4️⃣ COMPARAÇÃO COM GRAPH API EXPLORER');
    console.log('-'.repeat(30));
    
    const urlExplorer = `https://developers.facebook.com/tools/explorer/?method=GET&path=${accountId}%2Finsights%3Ffields%3Dspend%2Cimpressions%2Cclicks%26date_preset%3Dlast_30_days&version=v18.0`;
    
    console.log('🔗 URL para testar no Graph API Explorer:');
    console.log(urlExplorer);
    
    console.log('\n📝 Para comparar:');
    console.log('1. Acesse o link acima');
    console.log('2. Cole seu token de acesso');
    console.log('3. Execute a consulta');
    console.log('4. Compare os valores de spend com os mostrados aqui');
    
    try {
        // Fazer a mesma consulta que seria feita no Explorer
        const response = await fetch(`https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend,impressions,clicks&date_preset=last_30_days&access_token=${metaAdsAPI.config.accessToken}`);
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            console.log('\n💰 Valor atual da API:', `R$ ${parseFloat(data.data[0].spend || 0).toFixed(2)}`);
        }
        
    } catch (error) {
        console.log('❌ Erro na comparação:', error);
    }
}

async function verificarLimitacoes(accountId) {
    console.log('\n5️⃣ VERIFICANDO LIMITAÇÕES E CONFIGURAÇÕES');
    console.log('-'.repeat(30));
    
    console.log('🕐 Possíveis causas da diferença nos valores:');
    console.log('   • Fuso horário diferente entre API e interface');
    console.log('   • Cache da API (pode ter delay de até 15 minutos)');
    console.log('   • Filtros aplicados na interface do Meta Ads Manager');
    console.log('   • Conversão de moeda em tempo real');
    console.log('   • Permissões limitadas do token');
    
    console.log('\n🔧 Próximos passos recomendados:');
    console.log('   1. Verificar se todas as permissões estão concedidas');
    console.log('   2. Aguardar 15-30 minutos e testar novamente');
    console.log('   3. Comparar com Graph API Explorer usando o mesmo token');
    console.log('   4. Verificar configurações de fuso horário');
    console.log('   5. Contatar suporte do Meta se persistir');
}

// Função auxiliar para executar todos os testes
async function executarTodosTestes() {
    console.clear();
    await testePermissoesCompleto();
}
