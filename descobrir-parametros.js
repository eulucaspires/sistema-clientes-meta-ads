/**
 * Descobrir Parâmetros Válidos da Meta Ads API
 * Testa automaticamente presets e fields para encontrar os válidos
 */

async function descobrirParametrosValidos() {
    console.log('🔍 === DESCOBRINDO PARÂMETROS VÁLIDOS DA META ADS API ===');
    
    if (!window.metaAdsAPI) {
        console.error('❌ Meta Ads API não encontrada');
        return;
    }

    const accountId = 'act_2848430981963672';
    
    // Presets para testar (baseado na documentação oficial v21.0)
    const presetsParaTestar = [
        'today',
        'yesterday', 
        'this_month',
        'last_month',
        'this_quarter',
        'last_quarter',
        'this_year',
        'last_year',
        'last_30_days',    // formato alternativo
        'last_90_days',    // formato alternativo
        'maximum'          // período máximo disponível
    ];

    // Fields básicos para testar
    const fieldsParaTestar = [
        ['spend'],                                    // apenas gasto
        ['impressions'],                              // apenas impressões
        ['clicks'],                                   // apenas cliques
        ['reach'],                                    // apenas alcance
        ['spend', 'impressions'],                     // combinação básica
        ['spend', 'impressions', 'clicks'],           // combinação comum
        ['spend', 'impressions', 'clicks', 'reach'], // combinação completa básica
        ['cpc'],                                      // custo por clique
        ['cpm'],                                      // custo por mil impressões
        ['ctr'],                                      // taxa de cliques
        ['actions'],                                  // ações
        ['cost_per_action_type'],                     // custo por ação
        ['inline_link_clicks'],                       // cliques inline
        ['outbound_clicks']                           // cliques externos
    ];

    try {
        console.log('1️⃣ Buscando campainha para teste...');
        
        const campaigns = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${accountId}/campaigns?fields=id,name,status&limit=3`
        );

        if (!campaigns || !campaigns.data || campaigns.data.length === 0) {
            console.error('❌ Nenhuma campanha encontrada');
            return;
        }

        const testCampaign = campaigns.data[0];
        console.log(`✅ Usando campanha para teste: ${testCampaign.name}`);

        // TESTAR PRESETS
        console.log('\n2️⃣ === TESTANDO DATE PRESETS ===');
        const presetsValidos = [];
        
        for (const preset of presetsParaTestar) {
            try {
                console.log(`⏰ Testando preset: ${preset}`);
                
                const result = await window.metaAdsAPI.makeRequest(
                    `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${testCampaign.id}/insights?fields=spend&date_preset=${preset}&level=campaign`
                );

                if (result && result.data !== undefined) {
                    console.log(`✅ PRESET VÁLIDO: ${preset}`);
                    presetsValidos.push(preset);
                }
            } catch (error) {
                console.log(`❌ Preset inválido: ${preset} - ${error.message}`);
            }
        }

        // TESTAR FIELDS
        console.log('\n3️⃣ === TESTANDO FIELDS ===');
        const fieldsValidos = [];
        
        // Usar um preset válido encontrado
        const presetValido = presetsValidos[0] || 'today';
        console.log(`🎯 Usando preset "${presetValido}" para testar fields`);
        
        for (const fieldSet of fieldsParaTestar) {
            try {
                const fieldsStr = fieldSet.join(',');
                console.log(`📊 Testando fields: ${fieldsStr}`);
                
                const result = await window.metaAdsAPI.makeRequest(
                    `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${testCampaign.id}/insights?fields=${fieldsStr}&date_preset=${presetValido}&level=campaign`
                );

                if (result && result.data !== undefined) {
                    console.log(`✅ FIELDS VÁLIDOS: ${fieldsStr}`);
                    fieldsValidos.push(...fieldSet);
                }
            } catch (error) {
                console.log(`❌ Fields inválidos: ${fieldSet.join(',')} - ${error.message}`);
            }
        }

        // RESUMO DOS RESULTADOS
        console.log('\n4️⃣ === RESUMO DOS PARÂMETROS VÁLIDOS ===');
        
        console.log('✅ PRESETS VÁLIDOS:');
        presetsValidos.forEach(preset => {
            console.log(`  - ${preset}`);
        });
        
        console.log('\n✅ FIELDS VÁLIDOS:');
        const fieldsUnicos = [...new Set(fieldsValidos)];
        fieldsUnicos.forEach(field => {
            console.log(`  - ${field}`);
        });

        // TESTAR COMBINAÇÃO FUNCIONAL
        console.log('\n5️⃣ === TESTE COM COMBINAÇÃO FUNCIONAL ===');
        
        if (presetsValidos.length > 0 && fieldsUnicos.length > 0) {
            const melhorPreset = presetsValidos[0];
            const camposBasicos = fieldsUnicos.slice(0, 4).join(','); // pegar os 4 primeiros campos válidos
            
            console.log(`🧪 Testando: preset="${melhorPreset}" fields="${camposBasicos}"`);
            
            try {
                const finalTest = await window.metaAdsAPI.makeRequest(
                    `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${testCampaign.id}/insights?fields=${camposBasicos}&date_preset=${melhorPreset}&level=campaign`
                );

                if (finalTest && finalTest.data && finalTest.data.length > 0) {
                    const data = finalTest.data[0];
                    console.log('🎉 SUCESSO! Dados obtidos:');
                    Object.entries(data).forEach(([key, value]) => {
                        console.log(`  ${key}: ${value}`);
                    });
                }
            } catch (error) {
                console.log(`❌ Erro no teste final: ${error.message}`);
            }
        }
        
        console.log('\n✅ === DESCOBERTA CONCLUÍDA ===');
        
        // Salvar resultados no window para uso posterior
        window.META_ADS_VALID_PARAMS = {
            presets: presetsValidos,
            fields: fieldsUnicos
        };
        
    } catch (error) {
        console.error('❌ Erro na descoberta:', error);
    }
}

// Auto-executar
setTimeout(() => {
    descobrirParametrosValidos();
}, 1000);

window.descobrirParametrosValidos = descobrirParametrosValidos;
console.log('🔍 Script de descoberta carregado');
