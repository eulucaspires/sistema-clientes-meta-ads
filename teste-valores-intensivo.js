/**
 * Teste intensivo para identificar diferenças nos valores
 * Execute: testeValoresIntensivo() no console
 */

async function testeValoresIntensivo() {
    console.log('🔍 TESTE INTENSIVO PARA IDENTIFICAR DIFERENÇAS NOS VALORES');
    console.log('=' .repeat(60));
    
    const accountId = 'act_2848430981963672';
    
    try {
        // 1. Testar com diferentes versões da API
        console.log('\n1️⃣ TESTANDO DIFERENTES VERSÕES DA API');
        console.log('-'.repeat(40));
        
        const versoes = ['v18.0', 'v17.0', 'v19.0'];
        
        for (const versao of versoes) {
            try {
                const url = `https://graph.facebook.com/${versao}/${accountId}/insights?fields=spend&date_preset=last_30_days&access_token=${metaAdsAPI.config.accessToken}`;
                const response = await fetch(url);
                const data = await response.json();
                
                if (data.error) {
                    console.log(`❌ ${versao}: ${data.error.message}`);
                } else if (data.data && data.data.length > 0) {
                    console.log(`✅ ${versao}: R$ ${parseFloat(data.data[0].spend || 0).toFixed(2)}`);
                } else {
                    console.log(`ℹ️ ${versao}: Sem dados`);
                }
            } catch (error) {
                console.log(`❌ ${versao}: Erro - ${error.message}`);
            }
        }
        
        // 2. Testar diferentes níveis de agregação
        console.log('\n2️⃣ TESTANDO DIFERENTES NÍVEIS DE AGREGAÇÃO');
        console.log('-'.repeat(40));
        
        const niveis = ['account', 'campaign', 'adset', 'ad'];
        
        for (const nivel of niveis) {
            try {
                const url = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend&date_preset=last_30_days&level=${nivel}&access_token=${metaAdsAPI.config.accessToken}`;
                const response = await fetch(url);
                const data = await response.json();
                
                if (data.error) {
                    console.log(`❌ Nível ${nivel}: ${data.error.message}`);
                } else if (data.data && data.data.length > 0) {
                    let totalSpend = 0;
                    data.data.forEach(item => {
                        totalSpend += parseFloat(item.spend || 0);
                    });
                    console.log(`✅ Nível ${nivel}: R$ ${totalSpend.toFixed(2)} (${data.data.length} itens)`);
                } else {
                    console.log(`ℹ️ Nível ${nivel}: Sem dados`);
                }
            } catch (error) {
                console.log(`❌ Nível ${nivel}: Erro - ${error.message}`);
            }
        }
        
        // 3. Testar com diferentes períodos customizados
        console.log('\n3️⃣ TESTANDO PERÍODOS CUSTOMIZADOS');
        console.log('-'.repeat(40));
        
        const hoje = new Date();
        const dataFim = hoje.toISOString().split('T')[0];
        const dataInicio30 = new Date(hoje.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        const dataInicio7 = new Date(hoje.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        
        const periodosCustomizados = [
            { since: dataInicio30, until: dataFim, nome: 'Últimos 30 dias (customizado)' },
            { since: dataInicio7, until: dataFim, nome: 'Últimos 7 dias (customizado)' }
        ];
        
        for (const periodo of periodosCustomizados) {
            try {
                const url = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend&time_range={'since':'${periodo.since}','until':'${periodo.until}'}&access_token=${metaAdsAPI.config.accessToken}`;
                console.log(`🗓️ Testando ${periodo.nome}: ${periodo.since} até ${periodo.until}`);
                
                const response = await fetch(url);
                const data = await response.json();
                
                if (data.error) {
                    console.log(`❌ ${periodo.nome}: ${data.error.message}`);
                } else if (data.data && data.data.length > 0) {
                    console.log(`✅ ${periodo.nome}: R$ ${parseFloat(data.data[0].spend || 0).toFixed(2)}`);
                } else {
                    console.log(`ℹ️ ${periodo.nome}: Sem dados`);
                }
            } catch (error) {
                console.log(`❌ ${periodo.nome}: Erro - ${error.message}`);
            }
        }
        
        // 4. Testar com diferentes moedas e breakdowns
        console.log('\n4️⃣ TESTANDO BREAKDOWNS E MOEDAS');
        console.log('-'.repeat(40));
        
        const breakdowns = [
            { fields: 'spend,account_currency', breakdown: '', nome: 'Sem breakdown' },
            { fields: 'spend,account_currency', breakdown: '&breakdowns=country', nome: 'Por país' },
            { fields: 'spend,account_currency', breakdown: '&breakdowns=platform', nome: 'Por plataforma' }
        ];
        
        for (const test of breakdowns) {
            try {
                const url = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=${test.fields}&date_preset=last_30_days${test.breakdown}&access_token=${metaAdsAPI.config.accessToken}`;
                console.log(`💰 Testando ${test.nome}`);
                
                const response = await fetch(url);
                const data = await response.json();
                
                if (data.error) {
                    console.log(`❌ ${test.nome}: ${data.error.message}`);
                } else if (data.data && data.data.length > 0) {
                    let totalSpend = 0;
                    data.data.forEach(item => {
                        totalSpend += parseFloat(item.spend || 0);
                    });
                    console.log(`✅ ${test.nome}: R$ ${totalSpend.toFixed(2)} (${data.data.length} registros)`);
                    
                    // Mostrar detalhes do primeiro item
                    if (data.data[0]) {
                        console.log(`   📊 Primeiro item:`, JSON.stringify(data.data[0], null, 2));
                    }
                } else {
                    console.log(`ℹ️ ${test.nome}: Sem dados`);
                }
            } catch (error) {
                console.log(`❌ ${test.nome}: Erro - ${error.message}`);
            }
        }
        
        // 5. Comparação com Activity Stream (se disponível)
        console.log('\n5️⃣ TESTANDO ACTIVITY STREAM');
        console.log('-'.repeat(40));
        
        try {
            const url = `https://graph.facebook.com/v18.0/${accountId}/activities?fields=event_type,event_time,object_story_spec&access_token=${metaAdsAPI.config.accessToken}`;
            const response = await fetch(url);
            const data = await response.json();
            
            if (data.error) {
                console.log(`❌ Activity Stream: ${data.error.message}`);
            } else {
                console.log(`✅ Activity Stream: ${data.data ? data.data.length : 0} atividades`);
            }
        } catch (error) {
            console.log(`❌ Activity Stream: ${error.message}`);
        }
        
        // 6. Teste com UTC vs timezone local
        console.log('\n6️⃣ TESTANDO FUSOS HORÁRIOS');
        console.log('-'.repeat(40));
        
        try {
            // Buscar timezone da conta
            const accountResponse = await fetch(`https://graph.facebook.com/v18.0/${accountId}?fields=timezone_name,timezone_offset_hours_utc&access_token=${metaAdsAPI.config.accessToken}`);
            const accountData = await accountResponse.json();
            
            if (accountData.timezone_name) {
                console.log(`🌍 Fuso da conta: ${accountData.timezone_name} (UTC${accountData.timezone_offset_hours_utc >= 0 ? '+' : ''}${accountData.timezone_offset_hours_utc})`);
                console.log(`🌍 Fuso local: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
                
                if (accountData.timezone_name !== Intl.DateTimeFormat().resolvedOptions().timeZone) {
                    console.log(`⚠️ DIFERENÇA DE FUSO DETECTADA! Isso pode causar diferenças nos valores.`);
                }
            }
        } catch (error) {
            console.log(`❌ Erro ao verificar fuso: ${error.message}`);
        }
        
        // 7. Teste final com todos os campos disponíveis
        console.log('\n7️⃣ TESTE COMPLETO COM TODOS OS CAMPOS');
        console.log('-'.repeat(40));
        
        try {
            const camposCompletos = [
                'spend', 'impressions', 'clicks', 'reach', 'frequency',
                'cpm', 'cpc', 'ctr', 'conversions', 'cost_per_conversion',
                'account_currency', 'date_start', 'date_stop'
            ].join(',');
            
            const url = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=${camposCompletos}&date_preset=last_30_days&access_token=${metaAdsAPI.config.accessToken}`;
            const response = await fetch(url);
            const data = await response.json();
            
            if (data.error) {
                console.log(`❌ Teste completo: ${data.error.message}`);
            } else if (data.data && data.data.length > 0) {
                console.log(`✅ DADOS COMPLETOS DA API:`);
                console.log(JSON.stringify(data.data[0], null, 2));
            }
        } catch (error) {
            console.log(`❌ Teste completo: ${error.message}`);
        }
        
    } catch (error) {
        console.error('❌ Erro geral no teste intensivo:', error);
    }
}

// Função para comparar diretamente com o Graph API Explorer
function gerarUrlGraphExplorer() {
    const accountId = 'act_2848430981963672';
    
    console.log('\n🔗 URLS PARA TESTAR NO GRAPH API EXPLORER:');
    console.log('-'.repeat(50));
    
    const urls = [
        {
            nome: 'Básico - Últimos 30 dias',
            path: `${accountId}/insights?fields=spend&date_preset=last_30_days`
        },
        {
            nome: 'Completo - Últimos 30 dias',
            path: `${accountId}/insights?fields=spend,impressions,clicks,account_currency,date_start,date_stop&date_preset=last_30_days`
        },
        {
            nome: 'Por campanhas - Últimos 30 dias',
            path: `${accountId}/insights?fields=spend&date_preset=last_30_days&level=campaign`
        },
        {
            nome: 'Dados da conta',
            path: `${accountId}?fields=id,name,account_status,amount_spent,balance,currency,timezone_name`
        }
    ];
    
    urls.forEach((url, index) => {
        const explorerUrl = `https://developers.facebook.com/tools/explorer/?method=GET&path=${encodeURIComponent(url.path)}&version=v18.0`;
        console.log(`\n${index + 1}. ${url.nome}:`);
        console.log(`   ${explorerUrl}`);
    });
    
    console.log('\n📝 COMO USAR:');
    console.log('1. Clique em cada URL acima');
    console.log('2. Cole seu token de acesso');
    console.log('3. Clique em "Submit"');
    console.log('4. Compare os valores com os mostrados no sistema');
}

// Exportar para console
window.testeValoresIntensivo = testeValoresIntensivo;
window.gerarUrlGraphExplorer = gerarUrlGraphExplorer;
