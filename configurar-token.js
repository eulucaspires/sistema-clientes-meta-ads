/**
 * Configuração de Token Meta Ads - Guia Rápido
 * Para resolver problemas de conexão com a API
 */

console.log('🔑 CONFIGURAÇÃO DE TOKEN META ADS');
console.log('==================================');

// Função para configurar novo token
function configurarNovoToken(novoToken) {
    if (!novoToken || novoToken.length < 50) {
        console.log('❌ Token inválido - deve ter pelo menos 50 caracteres');
        return false;
    }
    
    if (window.metaAdsAPI) {
        console.log('🔧 Atualizando token na configuração...');
        window.metaAdsAPI.config.accessToken = novoToken;
        console.log('✅ Token atualizado com sucesso!');
        console.log('Token atual:', novoToken.substring(0, 20) + '...');
        
        // Testar novo token
        setTimeout(() => {
            console.log('🧪 Testando novo token...');
            testarConfiguracaoAtual();
        }, 500);
        
        return true;
    } else {
        console.log('❌ Sistema Meta Ads não carregado');
        return false;
    }
}

// Função para obter token de um URL do Graph API Explorer
function extrairTokenDeUrl(url) {
    try {
        const match = url.match(/access_token=([^&]+)/);
        if (match && match[1]) {
            const token = decodeURIComponent(match[1]);
            console.log('🎯 Token extraído da URL:', token.substring(0, 20) + '...');
            return token;
        } else {
            console.log('❌ Nenhum token encontrado na URL');
            return null;
        }
    } catch (error) {
        console.log('❌ Erro ao extrair token:', error);
        return null;
    }
}

// Função para testar rapidamente um token
async function testeRapidoToken(token) {
    console.log('⚡ TESTE RÁPIDO DE TOKEN');
    console.log('Token:', token.substring(0, 20) + '...');
    
    try {
        const response = await fetch(`https://graph.facebook.com/v18.0/me?access_token=${token}`);
        const data = await response.json();
        
        if (response.ok && data.id) {
            console.log('✅ TOKEN VÁLIDO!');
            console.log('ID/Nome:', data.name || data.id);
            return true;
        } else {
            console.log('❌ TOKEN INVÁLIDO');
            console.log('Erro:', data.error?.message || 'Token expirado');
            return false;
        }
    } catch (error) {
        console.log('❌ Erro na requisição:', error);
        return false;
    }
}

// Instruções passo a passo
function mostrarInstrucoes() {
    console.log('\n📋 COMO OBTER UM NOVO TOKEN:');
    console.log('============================');
    
    console.log('\n1️⃣ ACESSE O GRAPH API EXPLORER:');
    console.log('   🔗 https://developers.facebook.com/tools/explorer/');
    
    console.log('\n2️⃣ CONFIGURE O EXPLORER:');
    console.log('   • Selecione seu App ID na lista superior direita');
    console.log('   • Ou use o App ID: 766449519457592');
    
    console.log('\n3️⃣ GERE O TOKEN:');
    console.log('   • Clique em "Generate Access Token"');
    console.log('   • Faça login com sua conta Facebook/Meta');
    console.log('   • Autorize as permissões solicitadas');
    
    console.log('\n4️⃣ CONFIGURE AS PERMISSÕES:');
    console.log('   • Clique em "Add a Permission"');
    console.log('   • Adicione: ads_read');
    console.log('   • Adicione: ads_management (opcional)');
    console.log('   • Clique em "Generate Access Token" novamente');
    
    console.log('\n5️⃣ COPIE E CONFIGURE:');
    console.log('   • Copie o token gerado');
    console.log('   • Use: configurarNovoToken("SEU_TOKEN_AQUI")');
    
    console.log('\n⚡ TESTE ALTERNATIVO - USER ACCESS TOKEN:');
    console.log('   1. Vá em: https://developers.facebook.com/tools/accesstoken/');
    console.log('   2. Copie seu "User Access Token"');
    console.log('   3. Use: configurarNovoToken("TOKEN_COPIADO")');
    
    console.log('\n🔧 COMANDOS ÚTEIS:');
    console.log('   • configurarNovoToken("TOKEN") - Configurar novo token');
    console.log('   • testeRapidoToken("TOKEN") - Testar token rapidamente');
    console.log('   • extrairTokenDeUrl("URL") - Extrair token de URL');
    console.log('   • testarConfiguracaoAtual() - Testar config atual');
}

// Verificar se há problemas comuns
function verificarProblemasComuns() {
    console.log('\n🔍 VERIFICANDO PROBLEMAS COMUNS:');
    console.log('================================');
    
    // Verificar se o sistema está carregado
    if (!window.metaAdsAPI) {
        console.log('❌ Sistema Meta Ads não carregado');
        console.log('💡 Recarregue a página (F5)');
        return;
    }
    
    const config = window.metaAdsAPI.config;
    
    // Verificar token
    if (!config.accessToken || config.accessToken.length < 50) {
        console.log('❌ Token de acesso inválido ou muito curto');
        console.log('💡 Configure um novo token');
        return;
    }
    
    // Verificar se token não é placeholder
    if (config.accessToken.includes('EAAK5FO9YdTg')) {
        console.log('⚠️ Usando token de exemplo - pode estar expirado');
        console.log('💡 Configure um token atual');
    }
    
    // Verificar App ID
    if (!config.appId || config.appId === 'SEU_APP_ID_AQUI') {
        console.log('❌ App ID não configurado');
        console.log('💡 Configure o App ID correto');
    }
    
    console.log('✅ Verificação básica concluída');
}

// Executar verificações automaticamente
console.log('🚀 Executando verificações automáticas...');
setTimeout(() => {
    verificarProblemasComuns();
    mostrarInstrucoes();
}, 1000);

// Disponibilizar funções globalmente
window.configurarNovoToken = configurarNovoToken;
window.testeRapidoToken = testeRapidoToken;
window.extrairTokenDeUrl = extrairTokenDeUrl;
window.mostrarInstrucoes = mostrarInstrucoes;

console.log('\n💡 COMANDOS DISPONÍVEIS:');
console.log('• configurarNovoToken("TOKEN") - Configurar novo token');
console.log('• testeRapidoToken("TOKEN") - Teste rápido');
console.log('• mostrarInstrucoes() - Ver instruções completas');
console.log('• testarConfiguracaoAtual() - Diagnóstico completo');
