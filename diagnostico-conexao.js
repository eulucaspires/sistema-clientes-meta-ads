/**
 * Diagnóstico de Conexão - Meta Ads API
 * Execute este script no console para identificar problemas de conectividade
 */

console.log('🔍 DIAGNÓSTICO DE CONEXÃO META ADS API');
console.log('=====================================');

class MetaApiDiagnostico {
    constructor() {
        this.baseUrl = 'https://graph.facebook.com';
        this.apiVersion = 'v18.0';
    }

    /**
     * Teste 1: Verificar se o token de acesso é válido
     */
    async testarToken(accessToken) {
        console.log('\n1️⃣ TESTE: Validação do Token de Acesso');
        console.log('Token testado:', accessToken.substring(0, 20) + '...');
        
        try {
            const response = await fetch(`${this.baseUrl}/${this.apiVersion}/me?access_token=${accessToken}`);
            const data = await response.json();
            
            if (response.ok && data.id) {
                console.log('✅ Token VÁLIDO');
                console.log('Usuário/App:', data.name || data.id);
                return { valid: true, data };
            } else {
                console.log('❌ Token INVÁLIDO');
                console.log('Erro:', data.error?.message || 'Token expirado ou inválido');
                return { valid: false, error: data.error };
            }
        } catch (error) {
            console.log('❌ Erro na requisição de token:', error);
            return { valid: false, error: error.message };
        }
    }

    /**
     * Teste 2: Verificar permissões do token
     */
    async testarPermissoes(accessToken) {
        console.log('\n2️⃣ TESTE: Permissões do Token');
        
        try {
            const response = await fetch(`${this.baseUrl}/${this.apiVersion}/me/permissions?access_token=${accessToken}`);
            const data = await response.json();
            
            if (response.ok && data.data) {
                console.log('✅ Permissões obtidas com sucesso:');
                
                const permissoesRelevantes = ['ads_read', 'ads_management', 'business_management'];
                const permissoesEncontradas = data.data.filter(p => p.status === 'granted');
                
                permissoesRelevantes.forEach(perm => {
                    const encontrada = permissoesEncontradas.find(p => p.permission === perm);
                    if (encontrada) {
                        console.log(`  ✅ ${perm} - CONCEDIDA`);
                    } else {
                        console.log(`  ❌ ${perm} - NÃO CONCEDIDA`);
                    }
                });
                
                return { valid: true, permissions: permissoesEncontradas };
            } else {
                console.log('❌ Erro ao obter permissões:', data.error?.message);
                return { valid: false, error: data.error };
            }
        } catch (error) {
            console.log('❌ Erro na requisição de permissões:', error);
            return { valid: false, error: error.message };
        }
    }

    /**
     * Teste 3: Verificar contas de anúncio acessíveis
     */
    async testarContasAnuncio(accessToken) {
        console.log('\n3️⃣ TESTE: Contas de Anúncio Acessíveis');
        
        try {
            const response = await fetch(`${this.baseUrl}/${this.apiVersion}/me/adaccounts?fields=id,name,account_status,currency&access_token=${accessToken}`);
            const data = await response.json();
            
            if (response.ok && data.data) {
                console.log(`✅ Encontradas ${data.data.length} conta(s) de anúncio:`);
                
                data.data.forEach((account, index) => {
                    console.log(`  ${index + 1}. ${account.name}`);
                    console.log(`     ID: ${account.id}`);
                    console.log(`     Status: ${account.account_status}`);
                    console.log(`     Moeda: ${account.currency}`);
                    console.log('');
                });
                
                return { valid: true, accounts: data.data };
            } else {
                console.log('❌ Erro ao obter contas:', data.error?.message);
                return { valid: false, error: data.error };
            }
        } catch (error) {
            console.log('❌ Erro na requisição de contas:', error);
            return { valid: false, error: error.message };
        }
    }

    /**
     * Teste 4: Testar uma conta específica
     */
    async testarContaEspecifica(accessToken, accountId) {
        console.log(`\n4️⃣ TESTE: Conta Específica - ${accountId}`);
        
        try {
            const response = await fetch(`${this.baseUrl}/${this.apiVersion}/${accountId}?fields=id,name,account_status,currency,amount_spent,spend_cap&access_token=${accessToken}`);
            const data = await response.json();
            
            if (response.ok && data.id) {
                console.log('✅ Conta acessível:');
                console.log(`  Nome: ${data.name}`);
                console.log(`  Status: ${data.account_status}`);
                console.log(`  Moeda: ${data.currency}`);
                console.log(`  Gasto: R$ ${data.amount_spent ? (parseFloat(data.amount_spent) / 100).toFixed(2) : '0.00'}`);
                console.log(`  Limite: ${data.spend_cap ? `R$ ${(parseFloat(data.spend_cap) / 100).toFixed(2)}` : 'Sem limite'}`);
                
                return { valid: true, account: data };
            } else {
                console.log('❌ Erro ao acessar conta:', data.error?.message);
                console.log('💡 Possíveis causas:');
                console.log('  • ID da conta incorreto');
                console.log('  • Falta de permissão para a conta');
                console.log('  • Conta desabilitada ou suspensa');
                
                return { valid: false, error: data.error };
            }
        } catch (error) {
            console.log('❌ Erro na requisição da conta:', error);
            return { valid: false, error: error.message };
        }
    }

    /**
     * Teste 5: Campanhas da conta
     */
    async testarCampanhas(accessToken, accountId) {
        console.log(`\n5️⃣ TESTE: Campanhas da Conta - ${accountId}`);
        
        try {
            const response = await fetch(`${this.baseUrl}/${this.apiVersion}/${accountId}/campaigns?fields=id,name,status,objective&limit=5&access_token=${accessToken}`);
            const data = await response.json();
            
            if (response.ok && data.data) {
                console.log(`✅ Encontradas ${data.data.length} campanha(s):`);
                
                data.data.forEach((campaign, index) => {
                    console.log(`  ${index + 1}. ${campaign.name}`);
                    console.log(`     ID: ${campaign.id}`);
                    console.log(`     Status: ${campaign.status}`);
                    console.log(`     Objetivo: ${campaign.objective}`);
                    console.log('');
                });
                
                return { valid: true, campaigns: data.data };
            } else {
                console.log('❌ Erro ao obter campanhas:', data.error?.message);
                return { valid: false, error: data.error };
            }
        } catch (error) {
            console.log('❌ Erro na requisição de campanhas:', error);
            return { valid: false, error: error.message };
        }
    }

    /**
     * Teste completo de diagnóstico
     */
    async executarDiagnosticoCompleto(accessToken, accountId = null) {
        console.log(`🚀 Iniciando diagnóstico completo...`);
        console.log(`Timestamp: ${new Date().toLocaleString()}`);
        
        const resultados = {};
        
        // Teste 1: Token
        resultados.token = await this.testarToken(accessToken);
        if (!resultados.token.valid) {
            console.log('\n🛑 DIAGNÓSTICO INTERROMPIDO - Token inválido');
            return resultados;
        }
        
        // Teste 2: Permissões
        resultados.permissions = await this.testarPermissoes(accessToken);
        
        // Teste 3: Contas
        resultados.accounts = await this.testarContasAnuncio(accessToken);
        
        // Teste 4: Conta específica (se fornecida)
        if (accountId && resultados.accounts.valid) {
            resultados.specificAccount = await this.testarContaEspecifica(accessToken, accountId);
            
            // Teste 5: Campanhas (se conta válida)
            if (resultados.specificAccount.valid) {
                resultados.campaigns = await this.testarCampanhas(accessToken, accountId);
            }
        }
        
        // Resumo final
        this.exibirResumo(resultados);
        
        return resultados;
    }

    /**
     * Exibir resumo dos resultados
     */
    exibirResumo(resultados) {
        console.log('\n📋 RESUMO DO DIAGNÓSTICO');
        console.log('========================');
        
        console.log(`Token: ${resultados.token?.valid ? '✅ Válido' : '❌ Inválido'}`);
        console.log(`Permissões: ${resultados.permissions?.valid ? '✅ OK' : '❌ Problema'}`);
        console.log(`Contas: ${resultados.accounts?.valid ? `✅ ${resultados.accounts.accounts?.length || 0} encontradas` : '❌ Não acessível'}`);
        
        if (resultados.specificAccount) {
            console.log(`Conta específica: ${resultados.specificAccount.valid ? '✅ Acessível' : '❌ Inacessível'}`);
        }
        
        if (resultados.campaigns) {
            console.log(`Campanhas: ${resultados.campaigns.valid ? `✅ ${resultados.campaigns.campaigns?.length || 0} encontradas` : '❌ Não acessível'}`);
        }
        
        // Sugestões baseadas nos resultados
        console.log('\n💡 SUGESTÕES DE CORREÇÃO:');
        
        if (!resultados.token.valid) {
            console.log('🔧 TOKEN: Gere um novo token de acesso no Meta for Developers');
            console.log('   1. Vá em https://developers.facebook.com/tools/explorer/');
            console.log('   2. Selecione seu app');
            console.log('   3. Gere um token com permissões ads_read');
        }
        
        if (resultados.permissions && !resultados.permissions.valid) {
            console.log('🔧 PERMISSÕES: Configure as permissões necessárias');
            console.log('   • ads_read - Para ler campanhas e insights');
            console.log('   • ads_management - Para gerenciar campanhas (opcional)');
        }
        
        if (resultados.accounts && !resultados.accounts.valid) {
            console.log('🔧 CONTAS: Verifique acesso às contas de anúncio');
            console.log('   • Confirme que você tem acesso às contas no Business Manager');
            console.log('   • Verifique se as contas estão ativas');
        }
    }
}

// Função principal para executar o diagnóstico
async function diagnosticarMetaAds(accessToken = null, accountId = null) {
    const diagnostico = new MetaApiDiagnostico();
    
    // Se não fornecido, usar token da configuração atual
    if (!accessToken && window.metaAdsAPI) {
        accessToken = window.metaAdsAPI.config.accessToken;
    }
    
    if (!accessToken) {
        console.log('❌ Token de acesso não fornecido');
        console.log('💡 Use: diagnosticarMetaAds("SEU_TOKEN_AQUI")');
        return;
    }
    
    return await diagnostico.executarDiagnosticoCompleto(accessToken, accountId);
}

// Função para testar com configuração atual do sistema
async function testarConfiguracaoAtual() {
    console.log('🔧 TESTANDO CONFIGURAÇÃO ATUAL DO SISTEMA');
    console.log('=========================================');
    
    if (!window.metaAdsAPI) {
        console.log('❌ metaAdsAPI não encontrada');
        console.log('💡 Certifique-se de que o sistema está carregado');
        return;
    }
    
    const config = window.metaAdsAPI.config;
    console.log('📋 Configuração encontrada:');
    console.log(`  Token: ${config.accessToken.substring(0, 20)}...`);
    console.log(`  App ID: ${config.appId}`);
    console.log(`  API Version: ${config.apiVersion}`);
    
    return await diagnosticarMetaAds(config.accessToken);
}

// Executar teste automático se possível
if (window.metaAdsAPI) {
    console.log('🎯 Executando diagnóstico automático...');
    setTimeout(() => {
        testarConfiguracaoAtual();
    }, 1000);
} else {
    console.log('⚠️ Sistema Meta Ads não detectado');
    console.log('💡 Comandos disponíveis:');
    console.log('  • diagnosticarMetaAds("SEU_TOKEN") - Testar token específico');
    console.log('  • testarConfiguracaoAtual() - Testar config do sistema');
}

// Disponibilizar globalmente
window.diagnosticarMetaAds = diagnosticarMetaAds;
window.testarConfiguracaoAtual = testarConfiguracaoAtual;
