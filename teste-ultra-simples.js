/**
 * Teste Ultra Simples - Apenas Parâmetros Básicos
 * Usa apenas os parâmetros mais fundamentais da API
 */

async function testeUltraSimples() {
    console.log('🔥 === TESTE ULTRA SIMPLES ===');
    
    if (!window.metaAdsAPI) {
        console.error('❌ Meta Ads API não encontrada');
        return;
    }

    const accountId = 'act_2848430981963672';
    
    try {
        console.log('1️⃣ Testando acesso básico à conta...');
        
        // Teste básico de conta
        const account = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${accountId}?fields=name,account_status`
        );

        if (account) {
            console.log(`✅ Conta acessada: ${account.name || 'Nome não disponível'}`);
            console.log(`   Status: ${account.account_status || 'Status não disponível'}`);
        }

        console.log('\n2️⃣ Buscando campanhas básicas...');
        
        // Buscar campanhas com fields mínimos
        const campaigns = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${accountId}/campaigns?fields=id,name,status&limit=5`
        );

        if (!campaigns || !campaigns.data || campaigns.data.length === 0) {
            console.error('❌ Nenhuma campanha encontrada');
            return;
        }

        console.log(`✅ ${campaigns.data.length} campanhas encontradas:`);
        campaigns.data.forEach((campaign, index) => {
            console.log(`  ${index + 1}. ${campaign.name} (${campaign.status})`);
            
            // Testar detecção de tipo
            const name = campaign.name.toUpperCase();
            const tipoMensagens = ['MENSAGENS', 'DIRECT', 'WHATSAPP'].some(palavra => name.includes(palavra));
            const tipoCaptacao = ['CAPT', 'SEGUIDORES', 'SEGUI'].some(palavra => name.includes(palavra));
            
            if (tipoMensagens) {
                console.log(`     🔍 TIPO: Mensagens/WhatsApp`);
            } else if (tipoCaptacao) {
                console.log(`     🔍 TIPO: Captação de Seguidores`);
            } else {
                console.log(`     🔍 TIPO: Padrão`);
            }
        });

        console.log('\n3️⃣ Testando insights com parâmetros mínimos...');
        
        const testCampaign = campaigns.data[0];
        console.log(`🧪 Testando com: ${testCampaign.name}`);
        
        // Testar apenas com spend primeiro
        console.log('💰 Testando apenas campo "spend"...');
        
        const spendOnly = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${testCampaign.id}/insights?fields=spend&date_preset=today&level=campaign`
        );

        if (spendOnly && spendOnly.data) {
            console.log('✅ Campo "spend" funcionou!');
            if (spendOnly.data.length > 0) {
                console.log(`   Valor hoje: R$ ${parseFloat(spendOnly.data[0].spend || 0).toFixed(2)}`);
            } else {
                console.log('   Sem dados para hoje');
            }
        }

        // Testar com impressions
        console.log('\n👁️ Testando apenas campo "impressions"...');
        
        const impressionsOnly = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${testCampaign.id}/insights?fields=impressions&date_preset=yesterday&level=campaign`
        );

        if (impressionsOnly && impressionsOnly.data) {
            console.log('✅ Campo "impressions" funcionou!');
            if (impressionsOnly.data.length > 0) {
                console.log(`   Impressões ontem: ${parseInt(impressionsOnly.data[0].impressions || 0).toLocaleString('pt-BR')}`);
            } else {
                console.log('   Sem dados para ontem');
            }
        }

        // Testar combinação básica
        console.log('\n📊 Testando combinação básica (spend + impressions)...');
        
        const basicCombo = await window.metaAdsAPI.makeRequest(
            `${window.metaAdsAPI.config.baseUrl}/${window.metaAdsAPI.config.apiVersion}/${testCampaign.id}/insights?fields=spend,impressions&date_preset=this_month&level=campaign`
        );

        if (basicCombo && basicCombo.data) {
            console.log('✅ Combinação básica funcionou!');
            if (basicCombo.data.length > 0) {
                const data = basicCombo.data[0];
                console.log(`   Gasto este mês: R$ ${parseFloat(data.spend || 0).toFixed(2)}`);
                console.log(`   Impressões este mês: ${parseInt(data.impressions || 0).toLocaleString('pt-BR')}`);
                
                if (parseFloat(data.spend || 0) > 0 || parseInt(data.impressions || 0) > 0) {
                    console.log('🎉 SUCESSO! Encontramos dados reais da campanha!');
                }
            } else {
                console.log('   Sem dados para este mês');
            }
        }

        console.log('\n4️⃣ Testando função do sistema...');
        
        // Testar nossa função getCampaignInsights
        const systemResult = await window.metaAdsAPI.getCampaignInsights(testCampaign.id);
        
        if (systemResult) {
            console.log('✅ getCampaignInsights funcionou!');
            console.log(`   Nome: ${systemResult.campaign_name}`);
            console.log(`   Tipo: ${systemResult.campaign_type}`);
            console.log(`   Período: ${systemResult.date_range_used}`);
            console.log(`   Gasto: R$ ${parseFloat(systemResult.spend || 0).toFixed(2)}`);
            console.log(`   Impressões: ${parseInt(systemResult.impressions || 0).toLocaleString('pt-BR')}`);
        } else {
            console.log('❌ getCampaignInsights retornou null');
        }

        console.log('\n✅ === TESTE ULTRA SIMPLES CONCLUÍDO ===');
        console.log('🎯 Se você viu dados acima, a API está funcionando corretamente!');
        
    } catch (error) {
        console.error('❌ Erro no teste:', error);
    }
}

// Executar após outros scripts carregarem
setTimeout(() => {
    testeUltraSimples();
}, 3000);

window.testeUltraSimples = testeUltraSimples;
console.log('🔥 Teste ultra simples carregado');
