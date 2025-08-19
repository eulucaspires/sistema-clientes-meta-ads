/**
 * Teste do Sistema de Funil por Tipo de Campanha
 * Verifica se a identificação de tipos e métricas estão funcionando
 */

async function testarFunilPorTipo() {
    console.log('🧪 === TESTE DE FUNIL POR TIPO DE CAMPANHA ===');
    
    if (!window.metaAdsAPI) {
        console.error('❌ Meta Ads API não encontrada');
        return;
    }

    try {
        console.log('📡 Testando conexão com API...');
        
        // Testar conta
        const account = await window.metaAdsAPI.getAdAccount();
        if (!account) {
            console.error('❌ Não foi possível acessar a conta');
            return;
        }
        
        console.log('✅ Conta acessada:', account.name);
        console.log('💰 Spend total da conta: R$', parseFloat(account.spend || 0).toFixed(2));
        
        // Buscar campanhas
        console.log('\n📋 Buscando campanhas...');
        const campaigns = await window.metaAdsAPI.getCampaigns();
        
        if (!campaigns || campaigns.length === 0) {
            console.log('⚠️ Nenhuma campanha encontrada');
            return;
        }
        
        console.log(`✅ ${campaigns.length} campanhas encontradas\n`);
        
        // Testar cada campanha
        for (let i = 0; i < Math.min(campaigns.length, 5); i++) {
            const campaign = campaigns[i];
            console.log(`\n🎯 === CAMPANHA ${i + 1}: ${campaign.name} ===`);
            
            // Testar identificação de tipo
            const campaignName = campaign.name.toUpperCase();
            const tipoMensagens = ['MENSAGENS', 'DIRECT', 'WHATSAPP'].some(palavra => 
                campaignName.includes(palavra)
            );
            const tipoCaptacao = ['CAPT', 'SEGUIDORES', 'SEGUI'].some(palavra => 
                campaignName.includes(palavra)
            );
            
            if (tipoMensagens) {
                console.log('📱 Tipo identificado: MENSAGENS/WHATSAPP');
            } else if (tipoCaptacao) {
                console.log('👥 Tipo identificado: CAPTAÇÃO SEGUIDORES');
            } else {
                console.log('📊 Tipo identificado: PADRÃO');
            }
            
            // Buscar insights da campanha
            console.log('📈 Buscando insights...');
            const insights = await window.metaAdsAPI.getCampaignInsights(campaign.id);
            
            if (!insights) {
                console.log('⚠️ Insights não disponíveis');
                continue;
            }
            
            console.log('✅ Insights obtidos!');
            console.log('💵 Valor gasto: R$', parseFloat(insights.spend || 0).toFixed(2));
            console.log('👁️ Alcance:', parseInt(insights.reach || 0).toLocaleString('pt-BR'));
            console.log('🖱️ Cliques:', parseInt(insights.clicks || 0).toLocaleString('pt-BR'));
            console.log('📅 Período usado:', insights.date_range_used || 'N/A');
            console.log('🎯 Tipo campanha:', insights.campaign_type || 'N/A');
            
            // Verificar se temos dados do funil
            if (insights.funil_data) {
                console.log('\n🔄 DADOS DO FUNIL:');
                console.log('📊 Tipo:', insights.funil_data.tipo);
                
                Object.entries(insights.funil_data.funil).forEach(([key, stage]) => {
                    console.log(`  ${stage.label}: ${stage.valor.toLocaleString('pt-BR')} (${stage.percentual}%)`);
                });
                
                console.log('\n📋 MÉTRICAS ESPECÍFICAS:');
                Object.entries(insights.funil_data.metricas).forEach(([key, value]) => {
                    console.log(`  ${key.replace(/_/g, ' ')}: ${value}`);
                });
            } else {
                console.log('⚠️ Dados do funil não disponíveis');
            }
        }
        
        console.log('\n✅ === TESTE CONCLUÍDO COM SUCESSO ===');
        
    } catch (error) {
        console.error('❌ Erro durante o teste:', error);
        console.error('Stack:', error.stack);
    }
}

// Auto-executar o teste quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔄 Aguardando carregamento dos scripts...');
    
    setTimeout(() => {
        testarFunilPorTipo();
    }, 2000); // Aguardar 2 segundos para garantir que tudo carregou
});

// Também permitir execução manual
window.testarFunilPorTipo = testarFunilPorTipo;

console.log('🧪 Script de teste de funil carregado. Execute testarFunilPorTipo() ou aguarde execução automática.');
