/**
 * Teste de Fields da Meta Ads API
     };

    const periods = ['today', 'yesterday', 'this_month', 'last_month'];

    try {ta diferentes combinações de campos para encontrar dados
 */

async function testarFields() {
    console.log('🧪 === TESTE DE FIELDS DA META ADS API ===');
    
    if (!window.metaAdsAPI) {
        console.error('❌ Meta Ads API não encontrada');
        return;
    }

    const accountId = 'act_2848430981963672';
    const campaignId = '23851504892080671'; // Substitua pelo ID real de uma das suas campanhas
    
    // Diferentes combinações de fields para testar
    const fieldSets = [
        {
            name: 'Básicos',
            fields: ['spend', 'impressions', 'clicks', 'reach']
        },
        {
            name: 'Básicos + CPC/CPM',
            fields: ['spend', 'impressions', 'clicks', 'reach', 'cpc', 'cpm', 'ctr']
        },
        {
            name: 'Com Actions',
            fields: ['spend', 'impressions', 'clicks', 'reach', 'actions']
        },
        {
            name: 'Com Cost Per Action',
            fields: ['spend', 'impressions', 'clicks', 'reach', 'cost_per_action_type']
        },
        {
            name: 'Completo Mensagens',
            fields: ['spend', 'clicks', 'link_clicks', 'cpc', 'reach', 'impressions', 'actions', 'cost_per_action_type']
        },
        {
            name: 'Mínimo',
            fields: ['spend', 'impressions']
        }
    ];

    const periods = ['today', 'yesterday', 'last_3_days', 'last_7_days', 'last_30_days'];

    try {
        // Primeiro, buscar campanhas
        console.log('📋 Buscando campanhas...');
        
        const campaigns = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${accountId}/campaigns?fields=id,name,status,objective&limit=10`
        );

        if (!campaigns || !campaigns.data || campaigns.data.length === 0) {
            console.error('❌ Nenhuma campanha encontrada');
            return;
        }

        console.log(`✅ ${campaigns.data.length} campanhas encontradas`);
        
        // Testar com a primeira campanha ativa
        const activeCampaign = campaigns.data.find(c => c.status === 'ACTIVE') || campaigns.data[0];
        console.log(`🎯 Testando com campanha: ${activeCampaign.name} (${activeCampaign.id})`);

        for (const fieldSet of fieldSets) {
            console.log(`\n🧪 === TESTANDO FIELD SET: ${fieldSet.name} ===`);
            console.log(`📊 Fields: ${fieldSet.fields.join(', ')}`);

            for (const period of periods) {
                try {
                    console.log(`\n⏰ Período: ${period}`);
                    
                    const insights = await window.metaAdsAPI.makeRequest(
                        `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${activeCampaign.id}/insights?fields=${fieldSet.fields.join(',')}&date_preset=${period}&level=campaign`
                    );

                    if (insights && insights.data && insights.data.length > 0) {
                        const data = insights.data[0];
                        console.log('✅ Dados encontrados:');
                        
                        fieldSet.fields.forEach(field => {
                            const value = data[field];
                            if (value !== undefined && value !== null) {
                                if (Array.isArray(value)) {
                                    console.log(`  ${field}: [${value.length} items]`);
                                    value.forEach((item, index) => {
                                        if (index < 3) { // Mostrar só os 3 primeiros
                                            console.log(`    ${JSON.stringify(item)}`);
                                        }
                                    });
                                    if (value.length > 3) {
                                        console.log(`    ... e mais ${value.length - 3} items`);
                                    }
                                } else {
                                    console.log(`  ${field}: ${value}`);
                                }
                            }
                        });

                        // Se encontrou dados, não precisa testar outros períodos para este fieldSet
                        const hasSignificantData = parseFloat(data.spend || 0) > 0 || 
                                                 parseInt(data.impressions || 0) > 0;
                        
                        if (hasSignificantData) {
                            console.log(`🎉 SUCESSO! FieldSet "${fieldSet.name}" no período "${period}" tem dados significativos`);
                            break;
                        }
                    } else {
                        console.log('📭 Sem dados');
                    }
                } catch (error) {
                    console.log(`❌ Erro: ${error.message}`);
                }
            }
        }

        console.log('\n✅ === TESTE DE FIELDS CONCLUÍDO ===');
        
    } catch (error) {
        console.error('❌ Erro geral:', error);
    }
}

// Função para testar com ID específico de campanha
async function testarComCampanhaEspecifica(campaignId) {
    console.log(`🎯 Testando campanha específica: ${campaignId}`);
    
    const periods = ['today', 'yesterday', 'this_month', 'last_month'];
    const basicFields = ['spend', 'impressions', 'clicks', 'reach'];
    
    for (const period of periods) {
        try {
            console.log(`⏰ Período: ${period}`);
            
            const insights = await window.metaAdsAPI.makeRequest(
                `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${campaignId}/insights?fields=${basicFields.join(',')}&date_preset=${period}&level=campaign`
            );

            if (insights && insights.data && insights.data.length > 0) {
                const data = insights.data[0];
                console.log('✅ Dados encontrados:');
                console.log(`  Spend: ${data.spend || '0'}`);
                console.log(`  Impressions: ${data.impressions || '0'}`);
                console.log(`  Clicks: ${data.clicks || '0'}`);
                console.log(`  Reach: ${data.reach || '0'}`);
                
                const hasData = parseFloat(data.spend || 0) > 0 || parseInt(data.impressions || 0) > 0;
                if (hasData) {
                    console.log(`🎉 Dados significativos encontrados no período: ${period}`);
                    return data;
                }
            }
        } catch (error) {
            console.log(`❌ Erro: ${error.message}`);
        }
    }
    
    console.log('⚠️ Nenhum dado significativo encontrado');
    return null;
}

// Auto-executar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        testarFields();
    }, 4000);
});

window.testarFields = testarFields;
window.testarComCampanhaEspecifica = testarComCampanhaEspecifica;
console.log('🧪 Teste de fields carregado');
