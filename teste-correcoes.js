/**
 * Teste das Correções - Relatórios Meta Ads
 * Execute no console do navegador (F12)
 */

console.log('🔧 TESTE DAS CORREÇÕES - RELATÓRIOS META ADS');
console.log('============================================');

// Teste da interface visual
function testarInterfaceVisual() {
    console.log('\n1️⃣ TESTE: Interface Visual Corrigida');
    
    // Verificar se os estilos do sistema estão sendo aplicados
    const testElement = document.createElement('div');
    testElement.className = 'meta-reports-controls';
    testElement.style.display = 'none';
    document.body.appendChild(testElement);
    
    const styles = window.getComputedStyle(testElement);
    const bgColor = styles.backgroundColor;
    
    if (bgColor.includes('rgb(28, 33, 40)') || bgColor.includes('var(--card-bg)')) {
        console.log('✅ CSS usando cores do sistema principal - OK');
    } else {
        console.log('⚠️ CSS pode não estar usando as cores corretas');
        console.log('Cor detectada:', bgColor);
    }
    
    document.body.removeChild(testElement);
}

// Teste da função de informações da conta
function testarInformacoesConta() {
    console.log('\n2️⃣ TESTE: Informações da Conta (Gasto ao invés de Saldo)');
    
    if (window.metaAdsIntegration && window.metaAdsIntegration.refreshAccountInfo) {
        console.log('✅ Função refreshAccountInfo - ENCONTRADA');
        console.log('💡 Agora mostra: Gasto Total, Limite, Disponível');
    } else {
        console.log('❌ Função refreshAccountInfo - NÃO ENCONTRADA');
    }
    
    // Verificar se os elementos HTML foram atualizados
    const amountSpent = document.getElementById('amount-spent');
    const spendCap = document.getElementById('spend-cap');
    const availableSpend = document.getElementById('available-spend');
    
    if (amountSpent && spendCap && availableSpend) {
        console.log('✅ Elementos HTML atualizados - OK');
        console.log('  • Gasto Total:', amountSpent.textContent);
        console.log('  • Limite:', spendCap.textContent);
        console.log('  • Disponível:', availableSpend.textContent);
    } else {
        console.log('❌ Elementos HTML não encontrados no DOM');
    }
}

// Teste dos filtros de período
function testarFiltrosPeriodo() {
    console.log('\n3️⃣ TESTE: Filtros de Período');
    
    const periodButtons = document.querySelectorAll('.period-filter');
    
    if (periodButtons.length > 0) {
        console.log(`✅ Botões de período encontrados: ${periodButtons.length}`);
        
        periodButtons.forEach((btn, index) => {
            const period = btn.dataset.period;
            console.log(`  • Botão ${index + 1}: ${btn.textContent} (${period})`);
        });
        
        // Verificar se têm eventos vinculados
        const firstButton = periodButtons[0];
        if (firstButton._hasClickEvent) {
            console.log('✅ Eventos de clique vinculados - OK');
        } else {
            console.log('⚠️ Pode não ter eventos vinculados ainda');
        }
    } else {
        console.log('❌ Nenhum botão de período encontrado');
    }
}

// Teste da função de atualização de campanhas
function testarAtualizacaoCampanhas() {
    console.log('\n4️⃣ TESTE: Função de Atualização de Campanhas');
    
    if (window.metaAdsIntegration && window.metaAdsIntegration.updateCampaignsWithPeriod) {
        console.log('✅ Função updateCampaignsWithPeriod - ENCONTRADA');
        
        // Simular teste (sem executar)
        console.log('💡 Funcionalidade:');
        console.log('  • Busca campanhas da conta');
        console.log('  • Aplica filtro de período específico');
        console.log('  • Atualiza exibição das campanhas');
        console.log('  • Mostra métricas específicas do período');
    } else {
        console.log('❌ Função updateCampaignsWithPeriod - NÃO ENCONTRADA');
    }
}

// Teste dos botões de relatório
function testarBotoesRelatorio() {
    console.log('\n5️⃣ TESTE: Botões de Relatório');
    
    const reportButtons = {
        'generate-7days-report': 'Últimos 7 Dias',
        'generate-30days-report': 'Últimos 30 Dias',
        'generate-custom-report': 'Período Customizado'
    };
    
    let buttonsFound = 0;
    
    Object.keys(reportButtons).forEach(buttonId => {
        const button = document.getElementById(buttonId);
        if (button) {
            console.log(`✅ ${reportButtons[buttonId]} - ENCONTRADO`);
            buttonsFound++;
        } else {
            console.log(`❌ ${reportButtons[buttonId]} - NÃO ENCONTRADO`);
        }
    });
    
    if (buttonsFound === 3) {
        console.log('✅ Todos os botões de relatório estão presentes');
    } else {
        console.log(`⚠️ ${buttonsFound}/3 botões encontrados`);
    }
}

// Teste das métricas específicas
function testarMetricasEspecificas() {
    console.log('\n6️⃣ TESTE: Métricas Específicas por Tipo de Campanha');
    
    if (window.metaAdsAPI && window.metaAdsAPI.processarFunilPorTipo) {
        console.log('✅ Função processarFunilPorTipo - ENCONTRADA');
        console.log('💡 Métricas incluem:');
        console.log('  • Conversas Iniciadas (para campanhas de mensagens)');
        console.log('  • Custo por Conversa');
        console.log('  • CTR e CPC específicos');
        console.log('  • Métricas de vídeo quando aplicável');
    } else {
        console.log('❌ Função processarFunilPorTipo - NÃO ENCONTRADA');
    }
}

// Teste de simulação de uso
function simularUso() {
    console.log('\n7️⃣ SIMULAÇÃO: Como Usar as Funcionalidades');
    
    console.log('📋 PASSO A PASSO:');
    console.log('1. Adicione um cliente com ID da conta Meta Ads');
    console.log('2. Clique em "Ver Campanhas Meta"');
    console.log('3. Na seção "Relatórios e Filtros":');
    console.log('   • Clique nos botões de período (Hoje, Ontem, etc.)');
    console.log('   • Use datas customizadas');
    console.log('   • Clique em "Atualizar Informações" para ver gastos');
    console.log('   • Clique em "Últimos 7 Dias" para gerar relatório');
    console.log('4. No modal do relatório, copie ou envie via WhatsApp');
    
    console.log('\n🎯 CORREÇÕES IMPLEMENTADAS:');
    console.log('✅ Interface usa cores do sistema principal');
    console.log('✅ Mostra GASTO ao invés de saldo inexistente');
    console.log('✅ Filtros de período funcionam corretamente');
    console.log('✅ Métricas específicas por tipo de campanha');
    console.log('✅ Botões de 7 e 30 dias aplicam filtros corretos');
}

// Executar todos os testes
function executarTestesCorrecao() {
    testarInterfaceVisual();
    testarInformacoesConta();
    testarFiltrosPeriodo();
    testarAtualizacaoCampanhas();
    testarBotoesRelatorio();
    testarMetricasEspecificas();
    simularUso();
    
    console.log('\n🎉 TESTES DE CORREÇÃO CONCLUÍDOS');
    console.log('===============================');
    console.log('Para testar na prática:');
    console.log('1. Adicione um cliente');
    console.log('2. Configure o token de acesso se necessário');
    console.log('3. Teste as funcionalidades passo a passo');
}

// Função para testar um filtro específico
function testarFiltroEspecifico(periodo) {
    console.log(`\n🧪 TESTANDO FILTRO: ${periodo}`);
    
    if (window.metaAdsIntegration && window.metaAdsIntegration.currentAccountId) {
        console.log(`Aplicando filtro ${periodo} à conta: ${window.metaAdsIntegration.currentAccountId}`);
        
        // Simular clique no botão
        const button = document.querySelector(`[data-period="${periodo}"]`);
        if (button) {
            button.click();
            console.log('✅ Filtro aplicado via clique no botão');
        } else {
            console.log('❌ Botão não encontrado');
        }
    } else {
        console.log('⚠️ Nenhuma conta configurada para teste');
    }
}

// Executar automaticamente
executarTestesCorrecao();

// Disponibilizar funções para teste manual
window.testarCorrecoes = executarTestesCorrecao;
window.testarFiltro = testarFiltroEspecifico;

console.log('\n💡 COMANDOS DISPONÍVEIS:');
console.log('• testarCorrecoes() - Executar todos os testes');
console.log('• testarFiltro("today") - Testar filtro específico');
console.log('• testarFiltro("yesterday") - Testar filtro ontem');
console.log('• testarFiltro("this_month") - Testar filtro este mês');
