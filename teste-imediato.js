// Script simples que executa imediatamente

(function() {
    console.log('🔍 VERIFICADOR AUTOMÁTICO CARREGADO');
    
    // Aguardar um pouco e executar
    setTimeout(() => {
        console.log('\n🚀 Iniciando verificação automática...');
        
        // Usar função global se disponível, senão executar inline
        if (typeof verificarToken === 'function') {
            verificarToken();
        } else {
            console.log('❌ Função verificarToken não encontrada');
            console.log('   Execute manualmente: verificarToken()');
        }
    }, 3000);
    
    // Criar função de teste super simples
    window.testeSimples = async function() {
        console.clear();
        console.log('🔍 TESTE SIMPLES');
        console.log('='.repeat(30));
        
        const token = "EAAK5FO9YdTgBPKoyVGrCUyyCGqDrNrq5aMPljJDL7DcsRS6MZA4qxSF8ixwQtG3Yr6wmSojLWIUhknTZAJR54JgBFZAvwLI2x504pw6W7EOiDlhggZA0CfxNDnvIFZC1JFnX76r64fFoY3p6ue2cquNo9nAqKsZAk4M7tA9JUWqf3TIvzs8wQ13gZB4p1nVdpPRfNVZB0AJWwawA";
        
        try {
            console.log('📡 Testando token...');
            const response = await fetch(`https://graph.facebook.com/v18.0/me?access_token=${token}`);
            const data = await response.json();
            
            if (data.error) {
                console.log('❌ TOKEN INVÁLIDO:', data.error.message);
                if (data.error.code === 190) {
                    console.log('🔧 TOKEN EXPIRADO - Regenere em: https://developers.facebook.com/tools/explorer/');
                }
            } else {
                console.log('✅ TOKEN OK:', data.name);
            }
        } catch (error) {
            console.log('❌ ERRO:', error.message);
        }
    };
    
    console.log('💡 Comandos disponíveis:');
    console.log('   - verificarToken()');
    console.log('   - testeSimples()');
    
})();
