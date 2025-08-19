/**
 * Teste Final - Presets Corretos e Detecção de Tipo
 * Script simples para validar as correções
 */

async function testeFinal() {
    console.log('🚀 === TESTE FINAL COM PRESETS CORRETOS ===');
    
    if (!window.metaAdsAPI) {
        console.error('❌ Meta Ads API não encontrada');
        return;
    }

    const accountId = 'act_2848430981963672';
    
    try {
        console.log('1️⃣ Buscando campanhas da conta...');
        
        const campaigns = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${accountId}/campaigns?fields=id,name,status,objective&limit=10`
        );

        if (!campaigns || !campaigns.data || campaigns.data.length === 0) {
            console.error('❌ Nenhuma campanha encontrada');
            return;
        }

        console.log(`✅ ${campaigns.data.length} campanhas encontradas:`);
        campaigns.data.forEach((campaign, index) => {
            console.log(`  ${index + 1}. ${campaign.name} (${campaign.status})`);
        });

        console.log('\n2️⃣ Testando detecção de tipo e insights...');
        
        for (let i = 0; i < Math.min(campaigns.data.length, 3); i++) {
            const campaign = campaigns.data[i];
            console.log(`\n🎯 === CAMPANHA ${i + 1}: ${campaign.name} ===`);
            
            // Testar detecção de tipo
            const campaignName = campaign.name.toUpperCase();
            const tipoMensagens = ['MENSAGENS', 'DIRECT', 'WHATSAPP'].some(palavra => 
                campaignName.includes(palavra)
            );
            const tipoCaptacao = ['CAPT', 'SEGUIDORES', 'SEGUI'].some(palavra => 
                campaignName.includes(palavra)
            );

            console.log(`📋 Nome: ${campaign.name}`);
            console.log(`🔍 Nome maiúsculo: ${campaignName}`);
            console.log(`📱 Tipo Mensagens: ${tipoMensagens}`);
            console.log(`👥 Tipo Captação: ${tipoCaptacao}`);
            
            if (tipoMensagens) {
                console.log('✅ DETECTADO: Campanha de MENSAGENS/WHATSAPP');
            } else if (tipoCaptacao) {
                console.log('✅ DETECTADO: Campanha de CAPTAÇÃO SEGUIDORES');
            } else {
                console.log('ℹ️ DETECTADO: Campanha PADRÃO');
            }

            // Testar insights com presets corretos (apenas os básicos que funcionam)
            const presetsParaTestar = ['today', 'yesterday', 'this_month'];
            let encontrouDados = false;

            for (const preset of presetsParaTestar) {
                try {
                    console.log(`⏰ Testando período: ${preset}`);
                    
                    const insights = await window.metaAdsAPI.makeRequest(
                        `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${campaign.id}/insights?fields=spend,impressions,clicks,reach&date_preset=${preset}&level=campaign`
                    );

                    if (insights && insights.data && insights.data.length > 0) {
                        const data = insights.data[0];
                        const hasData = parseFloat(data.spend || 0) > 0 || 
                                       parseInt(data.impressions || 0) > 0;

                        if (hasData) {
                            console.log(`🎉 DADOS ENCONTRADOS no período ${preset}:`);
                            console.log(`  💰 Gasto: R$ ${parseFloat(data.spend || 0).toFixed(2)}`);
                            console.log(`  👁️ Impressões: ${parseInt(data.impressions || 0).toLocaleString('pt-BR')}`);
                            console.log(`  🖱️ Cliques: ${parseInt(data.clicks || 0).toLocaleString('pt-BR')}`);
                            console.log(`  👥 Alcance: ${parseInt(data.reach || 0).toLocaleString('pt-BR')}`);
                            encontrouDados = true;
                            break;
                        } else {
                            console.log(`  📊 Período ${preset}: dados zerados`);
                        }
                    } else {
                        console.log(`  📭 Período ${preset}: sem dados`);
                    }
                } catch (error) {
                    console.log(`  ❌ Período ${preset}: erro - ${error.message}`);
                }
            }

            if (!encontrouDados) {
                console.log('⚠️ Nenhum dado significativo encontrado para esta campanha');
            }
        }

        console.log('\n3️⃣ Testando função getCampaignInsights do sistema...');
        
        const testCampaign = campaigns.data[0];
        console.log(`🧪 Testando getCampaignInsights com: ${testCampaign.name}`);
        
        const systemInsights = await window.metaAdsAPI.getCampaignInsights(testCampaign.id);
        
        if (systemInsights) {
            console.log('✅ getCampaignInsights funcionou!');
            console.log(`  Tipo detectado: ${systemInsights.campaign_type}`);
            console.log(`  Período usado: ${systemInsights.date_range_used}`);
            console.log(`  Gasto: R$ ${parseFloat(systemInsights.spend || 0).toFixed(2)}`);
            
            if (systemInsights.funil_data) {
                console.log('🔄 Dados do funil disponíveis!');
                console.log(`  Tipo do funil: ${systemInsights.funil_data.tipo}`);
            } else {
                console.log('⚠️ Dados do funil não disponíveis');
            }
        } else {
            console.log('❌ getCampaignInsights retornou null');
        }

        console.log('\n✅ === TESTE FINAL CONCLUÍDO ===');
        console.log('Se você viu dados acima, o problema dos presets foi RESOLVIDO! 🎉');
        
    } catch (error) {
        console.error('❌ Erro no teste final:', error);
    }
}

// Executar em 2 segundos para dar tempo dos outros scripts carregarem
setTimeout(() => {
    testeFinal();
}, 2000);

window.testeFinal = testeFinal;
console.log('🚀 Teste final carregado - executará automaticamente');
