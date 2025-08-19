/**
 * Demonstração da Interface de Relatórios Meta Ads
 * Como usar as novas funcionalidades
 */

console.log('📋 Demo: Interface de Relatórios Meta Ads');

// Aguardar carregamento completo
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        demoRelatórios();
    }, 2000);
});

function demoRelatórios() {
    console.log('\n🎯 NOVA FUNCIONALIDADE: Interface de Relatórios Meta Ads');
    console.log('===================================================');
    
    console.log('\n✨ RECURSOS ADICIONADOS:');
    console.log('• Filtros de período (Hoje, Ontem, Este Mês, Mês Passado)');
    console.log('• Período customizado com seleção de datas');
    console.log('• Exibição de saldo da conta em tempo real');
    console.log('• Botões para gerar relatórios (7 dias, 30 dias, customizado)');
    console.log('• Formatação de relatórios no estilo WhatsApp');
    console.log('• Integração com campanhas existentes');
    
    console.log('\n📱 COMO USAR:');
    console.log('1. Abra um cliente e vá para "Ver Campanhas Meta"');
    console.log('2. No modal, você verá a nova seção "Relatórios e Filtros"');
    console.log('3. Use os filtros de período para ver dados específicos');
    console.log('4. Clique em "Atualizar" para ver o saldo atual da conta');
    console.log('5. Clique nos botões de relatório para gerar feedback');
    
    console.log('\n🎨 INTERFACE:');
    console.log('• Filtros de período com botões visuais');
    console.log('• Seleção de datas customizadas');
    console.log('• Exibição do saldo com formatação BR');
    console.log('• Botões de relatório com ícones');
    console.log('• Modal de relatório com ações (Copiar/WhatsApp)');
    
    console.log('\n📊 RELATÓRIOS GERADOS:');
    console.log('• Métricas por tipo de campanha (Conversão, Tráfego, etc.)');
    console.log('• Totais agregados (gasto, impressões, cliques, conversões)');
    console.log('• Formatação para WhatsApp com emojis');
    console.log('• Período automático (exclui hoje para dados completos)');
    
    console.log('\n🔧 ARQUIVOS ADICIONADOS:');
    console.log('• meta-ads-reports.js - Interface principal');
    console.log('• meta-ads-reports.css - Estilos dos controles');
    console.log('• Integração com meta-ads-integration-fixed.js');
    console.log('• Novos métodos em meta-ads-config.js');
    
    console.log('\n💡 FUNCIONALIDADES TÉCNICAS:');
    
    if (window.metaAdsAPI) {
        console.log('✅ API Meta Ads carregada');
        console.log('  • getAccountBalance() - Busca saldo da conta');
        console.log('  • getCampaignInsightsCustomPeriod() - Insights customizados');
        console.log('  • gerarRelatorioUltimosDias() - Gera relatório agregado');
        console.log('  • formatarRelatorioTexto() - Formata para WhatsApp');
    }
    
    if (window.metaAdsReports) {
        console.log('✅ Interface de Relatórios carregada');
        console.log('  • Filtros de período funcionais');
        console.log('  • Geração de relatórios ativa');
        console.log('  • Integração com sistema principal');
    } else {
        console.log('⚠️ Interface de Relatórios aguardando inicialização');
    }
    
    console.log('\n🚀 PRÓXIMOS PASSOS:');
    console.log('1. Teste os filtros de período');
    console.log('2. Verifique o saldo da conta');
    console.log('3. Gere um relatório de 7 dias');
    console.log('4. Copie e cole no WhatsApp');
    console.log('5. Experimente períodos customizados');
    
    // Demonstrar chamadas da API se disponível
    if (window.metaAdsAPI && window.metaAdsAPI.accountId) {
        console.log('\n🧪 TESTE RÁPIDO DE API:');
        testQuickAPI();
    }
}

async function testQuickAPI() {
    const accountId = window.metaAdsAPI.accountId;
    
    if (!accountId) {
        console.log('❌ Nenhuma conta configurada para teste');
        return;
    }
    
    try {
        console.log(`🔍 Testando com conta: ${accountId}`);
        
        // Testar saldo da conta
        console.log('💰 Buscando saldo da conta...');
        const balance = await window.metaAdsAPI.getAccountBalance(accountId);
        if (balance) {
            console.log(`✅ Saldo encontrado: R$ ${balance.balance.toFixed(2)}`);
        }
        
        // Testar relatório rápido
        console.log('📊 Gerando relatório de teste (3 dias)...');
        const relatorio = await window.metaAdsAPI.gerarRelatorioUltimosDias(accountId, 3);
        if (relatorio) {
            console.log('✅ Relatório gerado com sucesso!');
            console.log(`• Campanhas processadas: ${relatorio.campanhas_processadas}`);
            console.log(`• Gasto total: R$ ${relatorio.totais.spend.toFixed(2)}`);
            
            // Mostrar texto formatado
            const textoFormatado = window.metaAdsAPI.formatarRelatorioTexto(relatorio, 'Cliente Teste');
            console.log('\n📱 PRÉVIA DO RELATÓRIO WHATSAPP:');
            console.log('=====================================');
            console.log(textoFormatado);
        }
        
    } catch (error) {
        console.log('❌ Erro no teste:', error.message);
    }
}

// Função para demonstrar uso prático
function exemploUso() {
    console.log('\n📝 EXEMPLO PRÁTICO DE USO:');
    console.log('=========================');
    
    const codigo = `
// 1. Inicializar interface de relatórios
const reports = new MetaAdsReports(metaAdsAPI);

// 2. Configurar conta do cliente
reports.setCurrentAccount('act_123456789', 'Nome do Cliente');

// 3. Gerar relatório programaticamente
const relatorio = await metaAdsAPI.gerarRelatorioUltimosDias('act_123456789', 7);

// 4. Formatar para WhatsApp
const texto = metaAdsAPI.formatarRelatorioTexto(relatorio, 'Cliente X');

// 5. Usar o texto (copiar ou enviar)
await navigator.clipboard.writeText(texto);
    `;
    
    console.log(codigo);
}

// Executar exemplo se solicitado
if (location.search.includes('demo=true')) {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(exemploUso, 3000);
    });
}

console.log('📋 Demo de relatórios carregada - Para ver exemplo completo, adicione ?demo=true na URL');
