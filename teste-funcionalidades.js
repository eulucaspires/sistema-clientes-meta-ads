/**
 * Teste das Novas Funcionalidades de Relatório
 * Execute este arquivo no console do navegador
 */

console.log('🧪 Testando Novas Funcionalidades de Relatório');
console.log('============================================');

// Teste 1: Verificar se os arquivos foram carregados
function testarArquivosCarregados() {
    console.log('\n1️⃣ TESTE: Arquivos Carregados');
    
    const arquivos = [
        { nome: 'meta-ads-config.js', obj: 'metaAdsAPI' },
        { nome: 'meta-ads-integration-fixed.js', obj: 'metaAdsIntegration' },
        { nome: 'meta-ads-reports.js', obj: 'metaAdsReports' }
    ];
    
    arquivos.forEach(arquivo => {
        if (window[arquivo.obj]) {
            console.log(`✅ ${arquivo.nome} - CARREGADO`);
        } else {
            console.log(`❌ ${arquivo.nome} - NÃO ENCONTRADO`);
        }
    });
}

// Teste 2: Verificar métodos adicionados à API
function testarMetodosAPI() {
    console.log('\n2️⃣ TESTE: Métodos da API');
    
    if (!window.metaAdsAPI) {
        console.log('❌ metaAdsAPI não encontrada');
        return;
    }
    
    const metodos = [
        'getAccountBalance',
        'getCampaignInsightsCustomPeriod', 
        'gerarRelatorioUltimosDias',
        'formatarRelatorioTexto'
    ];
    
    metodos.forEach(metodo => {
        if (typeof window.metaAdsAPI[metodo] === 'function') {
            console.log(`✅ ${metodo}() - DISPONÍVEL`);
        } else {
            console.log(`❌ ${metodo}() - NÃO ENCONTRADO`);
        }
    });
}

// Teste 3: Verificar CSS carregado
function testarCSS() {
    console.log('\n3️⃣ TESTE: CSS dos Relatórios');
    
    const testElement = document.createElement('div');
    testElement.className = 'meta-reports-controls';
    testElement.style.display = 'none';
    document.body.appendChild(testElement);
    
    const styles = window.getComputedStyle(testElement);
    
    if (styles.background && styles.background !== 'rgba(0, 0, 0, 0)') {
        console.log('✅ CSS meta-ads-reports.css - CARREGADO');
    } else {
        console.log('❌ CSS meta-ads-reports.css - NÃO ENCONTRADO');
    }
    
    document.body.removeChild(testElement);
}

// Teste 4: Simular abertura do modal
function testarModal() {
    console.log('\n4️⃣ TESTE: Interface no Modal');
    
    // Simular dados de cliente
    const clientNameInput = document.getElementById('client-name');
    const accountIdInput = document.getElementById('meta-ad-account-id');
    
    if (clientNameInput) clientNameInput.value = 'Cliente Teste';
    if (accountIdInput) accountIdInput.value = 'act_123456789';
    
    console.log('💡 Para testar completamente:');
    console.log('1. Adicione um cliente');
    console.log('2. Preencha o campo "ID Conta Meta Ads"');
    console.log('3. Clique em "Ver Campanhas Meta"');
    console.log('4. Procure pela seção "Relatórios e Filtros"');
}

// Executar todos os testes
function executarTodosOsTestes() {
    testarArquivosCarregados();
    testarMetodosAPI();
    testarCSS();
    testarModal();
    
    console.log('\n🎯 RESUMO DOS TESTES:');
    console.log('Se todos os itens estão ✅, as funcionalidades foram implementadas com sucesso!');
    console.log('\n📋 PRÓXIMOS PASSOS:');
    console.log('1. Adicione um cliente no sistema');
    console.log('2. Configure o ID da conta Meta Ads');
    console.log('3. Configure o token de acesso no meta-ads-config.js');
    console.log('4. Teste as novas funcionalidades!');
}

// Executar automaticamente
executarTodosOsTestes();

// Disponibilizar função global para teste manual
window.testarRelatorios = executarTodosOsTestes;
