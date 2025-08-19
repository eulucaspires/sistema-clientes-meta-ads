/**
 * Diagnóstico específico para erro 400 Bad Request
 * 
 * Execute: diagnosticarErro400() no console
 */

async function diagnosticarErro400() {
    console.log('🔍 DIAGNÓSTICO ESPECÍFICO PARA ERRO 400');
    console.log('=' .repeat(50));
    
    const accountId = 'act_2848430981963672';
    
    try {
        // 1. Verificar se o token está válido
        console.log('\n1️⃣ VERIFICANDO VALIDADE DO TOKEN');
        console.log('-'.repeat(30));
        
        const meResponse = await fetch(`https://graph.facebook.com/v18.0/me?access_token=${metaAdsAPI.config.accessToken}`);
        const meData = await meResponse.json();
        
        if (meData.error) {
            console.log('❌ Token inválido:', meData.error.message);
            console.log('🔧 Solução: Gere um novo token de acesso');
            return;
        } else {
            console.log('✅ Token válido para usuário:', meData.name);
        }
        
        // 2. Verificar se a conta existe
        console.log('\n2️⃣ VERIFICANDO EXISTÊNCIA DA CONTA');
        console.log('-'.repeat(30));
        
        const accountResponse = await fetch(`https://graph.facebook.com/v18.0/${accountId}?access_token=${metaAdsAPI.config.accessToken}`);
        const accountData = await accountResponse.json();
        
        if (accountData.error) {
            console.log('❌ Erro ao acessar conta:', accountData.error.message);
            console.log('   Código:', accountData.error.code);
            
            if (accountData.error.code === 190) {
                console.log('🔧 Solução: Token expirado ou inválido');
            } else if (accountData.error.code === 10) {
                console.log('🔧 Solução: Sem permissão para acessar esta conta');
            }
            return;
        } else {
            console.log('✅ Conta acessível:', accountData.id);
        }
        
        // 3. Testar requisição mais simples possível
        console.log('\n3️⃣ TESTANDO REQUISIÇÃO MÍNIMA');
        console.log('-'.repeat(30));
        
        const simpleUrl = `https://graph.facebook.com/v18.0/${accountId}/insights?access_token=${metaAdsAPI.config.accessToken}`;
        console.log('🌐 URL mínima:', simpleUrl);
        
        const simpleResponse = await fetch(simpleUrl);
        const simpleData = await simpleResponse.json();
        
        if (simpleData.error) {
            console.log('❌ Erro na requisição mínima:', simpleData.error.message);
            console.log('   Código:', simpleData.error.code);
            console.log('   Subcódigo:', simpleData.error.error_subcode);
            
            // Diagnosticar códigos específicos
            diagnosticarCodigoErro(simpleData.error);
        } else {
            console.log('✅ Requisição mínima funcionou!');
            console.log('   Dados:', simpleData);
        }
        
        // 4. Testar com campos específicos
        console.log('\n4️⃣ TESTANDO CAMPOS ESPECÍFICOS');
        console.log('-'.repeat(30));
        
        const campos = ['spend', 'impressions', 'clicks'];
        
        for (const campo of campos) {
            try {
                const fieldUrl = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=${campo}&access_token=${metaAdsAPI.config.accessToken}`;
                const fieldResponse = await fetch(fieldUrl);
                const fieldData = await fieldResponse.json();
                
                if (fieldData.error) {
                    console.log(`❌ Campo '${campo}': ${fieldData.error.message}`);
                } else {
                    console.log(`✅ Campo '${campo}': OK`);
                }
                
            } catch (error) {
                console.log(`❌ Erro ao testar campo '${campo}':`, error.message);
            }
        }
        
        // 5. Testar diferentes date presets
        console.log('\n5️⃣ TESTANDO DATE PRESETS');
        console.log('-'.repeat(30));
        
        const presets = ['today', 'yesterday', 'last_7_days'];
        
        for (const preset of presets) {
            try {
                const presetUrl = `https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend&date_preset=${preset}&access_token=${metaAdsAPI.config.accessToken}`;
                const presetResponse = await fetch(presetUrl);
                const presetData = await presetResponse.json();
                
                if (presetData.error) {
                    console.log(`❌ Preset '${preset}': ${presetData.error.message}`);
                } else {
                    console.log(`✅ Preset '${preset}': OK`);
                    if (presetData.data && presetData.data.length > 0) {
                        console.log(`   💰 Spend: ${presetData.data[0].spend || 'N/A'}`);
                    }
                }
                
            } catch (error) {
                console.log(`❌ Erro ao testar preset '${preset}':`, error.message);
            }
        }
        
    } catch (error) {
        console.log('❌ Erro geral no diagnóstico:', error.message);
    }
}

function diagnosticarCodigoErro(error) {
    console.log('\n🔧 DIAGNÓSTICO DO CÓDIGO DE ERRO:');
    
    const diagnosticos = {
        1: 'Erro genérico da API',
        2: 'Erro de serviço temporário',
        4: 'Limite de taxa atingido',
        10: 'Sem permissão para realizar esta ação',
        17: 'Usuário precisa aceitar TOS',
        100: 'Parâmetro inválido',
        190: 'Token de acesso inválido',
        200: 'Sem permissão para realizar esta ação',
        613: 'Rate limit atingido'
    };
    
    const diagnostico = diagnosticos[error.code];
    
    if (diagnostico) {
        console.log(`   📋 Código ${error.code}: ${diagnostico}`);
    } else {
        console.log(`   📋 Código ${error.code}: Erro não catalogado`);
    }
    
    // Soluções específicas
    if (error.code === 190) {
        console.log('   🔧 Solução: Regenerar token de acesso no Facebook Developers');
    } else if (error.code === 10 || error.code === 200) {
        console.log('   🔧 Solução: Verificar permissões do app (ads_read, ads_management)');
    } else if (error.code === 4 || error.code === 613) {
        console.log('   🔧 Solução: Aguardar alguns minutos antes de tentar novamente');
    } else if (error.code === 100) {
        console.log('   🔧 Solução: Verificar parâmetros da URL (campos, IDs, etc.)');
    }
}

// Função para regenerar token
function orientacoesToken() {
    console.log(`
🔑 COMO REGENERAR O TOKEN DE ACESSO:

1️⃣ Acesse: https://developers.facebook.com/tools/explorer/
2️⃣ Selecione seu aplicativo
3️⃣ Clique em "Get Token" > "Get User Access Token"
4️⃣ Marque as permissões:
   ✅ ads_read
   ✅ ads_management  
   ✅ business_management
   ✅ read_insights
5️⃣ Clique em "Generate Access Token"
6️⃣ Copie o novo token
7️⃣ Atualize em meta-ads-config.js

⚠️ IMPORTANTE: Tokens expiram em 1-2 horas por padrão.
Para token de longa duração, use: https://developers.facebook.com/docs/facebook-login/access-tokens/refreshing/
    `);
}

// Exportar para console
window.diagnosticoErro400 = {
    diagnosticarErro400,
    orientacoesToken
};
