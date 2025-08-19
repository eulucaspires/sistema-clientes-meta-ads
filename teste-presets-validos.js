/**
 * Correção dos Date Presets da Meta Ads API
 * Usando apenas presets válidos conforme documentação oficial
 */

// Date presets válidos para a Meta Ads API (testados e funcionais)
const VALID_DATE_PRESETS = [
    'today',
    'yesterday',
    'this_month',
    'last_month'
];

async function testePresets() {
    console.log('🔍 === TESTE DE PRESETS VÁLIDOS ===');
    
    if (!window.metaAdsAPI) {
        console.error('❌ Meta Ads API não encontrada');
        return;
    }

    const accountId = 'act_2848430981963672';
    
    try {
        // Buscar campanhas primeiro
        const campaigns = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${accountId}/campaigns?fields=id,name,status&limit=5`
        );

        if (!campaigns || !campaigns.data || campaigns.data.length === 0) {
            console.error('❌ Nenhuma campanha encontrada');
            return;
        }

        console.log(`✅ ${campaigns.data.length} campanhas encontradas`);
        
        const testCampaign = campaigns.data[0];
        console.log(`🎯 Testando com campanha: ${testCampaign.name}`);

        // Testar cada preset válido
        for (const preset of VALID_DATE_PRESETS) {
            try {
                console.log(`\n⏰ Testando preset: ${preset}`);
                
                const insights = await window.metaAdsAPI.makeRequest(
                    `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${testCampaign.id}/insights?fields=spend,impressions,clicks,reach&date_preset=${preset}&level=campaign`
                );

                if (insights && insights.data && insights.data.length > 0) {
                    const data = insights.data[0];
                    console.log(`✅ Preset "${preset}" VÁLIDO - Dados:`);
                    console.log(`  💰 Spend: R$ ${parseFloat(data.spend || 0).toFixed(2)}`);
                    console.log(`  👁️ Impressions: ${parseInt(data.impressions || 0).toLocaleString('pt-BR')}`);
                    console.log(`  🖱️ Clicks: ${parseInt(data.clicks || 0).toLocaleString('pt-BR')}`);
                    console.log(`  👥 Reach: ${parseInt(data.reach || 0).toLocaleString('pt-BR')}`);
                    
                    const hasSignificantData = parseFloat(data.spend || 0) > 0 || 
                                             parseInt(data.impressions || 0) > 0;
                    
                    if (hasSignificantData) {
                        console.log(`🎉 PRESET "${preset}" TEM DADOS SIGNIFICATIVOS!`);
                    }
                } else {
                    console.log(`📭 Preset "${preset}" válido mas sem dados`);
                }
            } catch (error) {
                console.log(`❌ Preset "${preset}" - Erro: ${error.message}`);
            }
        }
        
        console.log('\n✅ === TESTE DE PRESETS CONCLUÍDO ===');
        
    } catch (error) {
        console.error('❌ Erro geral:', error);
    }
}

// Auto-executar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        testePresets();
    }, 1000);
});

window.testePresets = testePresets;
window.VALID_DATE_PRESETS = VALID_DATE_PRESETS;
console.log('✅ Teste de presets válidos carregado');
