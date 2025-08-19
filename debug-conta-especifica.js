/**
 * Debug específico para a conta act_2848430981963672
 * Investigar métricas zeradas e detecção de tipo
 */

async function debugContaEspecifica() {
    console.log('🔍 === DEBUG CONTA ESPECÍFICA ===');
    console.log('🎯 Conta: act_2848430981963672');
    
    if (!window.metaAdsAPI) {
        console.error('❌ Meta Ads API não encontrada');
        return;
    }

    try {
        // Forçar usar a conta específica
        const accountId = 'act_2848430981963672';
        console.log('📡 Testando acesso à conta específica...');
        
        // Testar diferentes períodos de tempo (apenas presets básicos e funcionais)
        const periods = [
            'today',          // hoje
            'yesterday',      // ontem
            'this_month',     // este mês
            'last_month'      // mês passado
        ];

        // Buscar campanhas da conta
        const campaigns = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${accountId}/campaigns?fields=name,status,objective,created_time,updated_time&limit=50`
        );

        if (!campaigns || !campaigns.data) {
            console.error('❌ Não foi possível buscar campanhas');
            return;
        }

        console.log(`✅ ${campaigns.data.length} campanhas encontradas`);

        for (const campaign of campaigns.data) {
            console.log(`\n🎯 === CAMPANHA: ${campaign.name} ===`);
            console.log('📊 Status:', campaign.status);
            console.log('🎪 Objetivo:', campaign.objective);
            console.log('📅 Criada:', campaign.created_time);
            console.log('🔄 Atualizada:', campaign.updated_time);

            // Testar detecção de tipo
            const campaignName = campaign.name.toUpperCase();
            const tipoMensagens = ['MENSAGENS', 'DIRECT', 'WHATSAPP'].some(palavra => 
                campaignName.includes(palavra)
            );
            const tipoCaptacao = ['CAPT', 'SEGUIDORES', 'SEGUI'].some(palavra => 
                campaignName.includes(palavra)
            );

            console.log('🔍 Nome em maiúsculo:', campaignName);
            console.log('📱 Tipo Mensagens detectado:', tipoMensagens);
            console.log('👥 Tipo Captação detectado:', tipoCaptacao);

            // Testar cada período
            let insightsEncontrados = false;
            
            for (const period of periods) {
                console.log(`\n⏰ Testando período: ${period}`);
                
                try {
                    // Testar com campos básicos primeiro
                    const basicFields = ['spend', 'impressions', 'clicks', 'reach'];
                    
                    const insights = await window.metaAdsAPI.makeRequest(
                        `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${campaign.id}/insights?fields=${basicFields.join(',')}&date_preset=${period}&level=campaign`
                    );

                    if (insights && insights.data && insights.data.length > 0) {
                        const data = insights.data[0];
                        console.log(`✅ Dados encontrados para ${period}:`);
                        console.log('  💰 Spend:', data.spend || '0');
                        console.log('  👁️ Impressions:', data.impressions || '0');
                        console.log('  🖱️ Clicks:', data.clicks || '0');
                        console.log('  👥 Reach:', data.reach || '0');
                        
                        if (parseFloat(data.spend || 0) > 0) {
                            insightsEncontrados = true;
                            console.log(`🎉 PERÍODO COM DADOS: ${period}`);
                            
                            // Agora testar com campos avançados
                            console.log('\n🔍 Buscando campos avançados...');
                            const advancedFields = [
                                'spend', 'impressions', 'clicks', 'reach', 'cpc', 'cpm', 'ctr',
                                'actions', 'cost_per_action_type', 'action_values'
                            ];
                            
                            const advancedInsights = await window.metaAdsAPI.makeRequest(
                                `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${campaign.id}/insights?fields=${advancedFields.join(',')}&date_preset=${period}&level=campaign`
                            );
                            
                            if (advancedInsights && advancedInsights.data && advancedInsights.data.length > 0) {
                                const advData = advancedInsights.data[0];
                                
                                console.log('📊 AÇÕES DISPONÍVEIS:');
                                if (advData.actions) {
                                    advData.actions.forEach(action => {
                                        console.log(`  - ${action.action_type}: ${action.value}`);
                                    });
                                } else {
                                    console.log('  ⚠️ Nenhuma ação encontrada');
                                }
                                
                                console.log('💰 CUSTOS POR AÇÃO:');
                                if (advData.cost_per_action_type) {
                                    advData.cost_per_action_type.forEach(cost => {
                                        console.log(`  - ${cost.action_type}: R$ ${cost.value}`);
                                    });
                                } else {
                                    console.log('  ⚠️ Nenhum custo por ação encontrado');
                                }
                            }
                            
                            break; // Parar no primeiro período com dados
                        }
                    } else {
                        console.log(`  ⚠️ Sem dados para ${period}`);
                    }
                } catch (error) {
                    console.log(`  ❌ Erro no período ${period}:`, error.message);
                }
            }
            
            if (!insightsEncontrados) {
                console.log('⚠️ Nenhum dado encontrado em nenhum período para esta campanha');
            }
        }
        
        console.log('\n✅ Debug concluído');
        
    } catch (error) {
        console.error('❌ Erro no debug:', error);
        console.error('Stack:', error.stack);
    }
}

// Auto-executar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        debugContaEspecifica();
    }, 3000); // Aguardar 3 segundos
});

window.debugContaEspecifica = debugContaEspecifica;
console.log('🔍 Debug conta específica carregado');
