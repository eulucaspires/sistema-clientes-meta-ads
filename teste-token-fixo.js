/**
 * Teste específico para verificar o token atual
 */

console.log('🔍 VERIFICANDO TOKEN ATUAL...');

// Função para testar o token imediatamente
async function testarTokenAgora() {
    console.clear();
    console.log('🚀 TESTE DO TOKEN - INICIANDO');
    console.log('='.repeat(40));
    
    // Token do arquivo meta-ads-config.js
    const token = "EAAK5FO9YdTgBPKoyVGrCUyyCGqDrNrq5aMPljJDL7DcsRS6MZA4qxSF8ixwQtG3Yr6wmSojLWIUhknTZAJR54JgBFZAvwLI2x504pw6W7EOiDlhggZA0CfxNDnvIFZC1JFnX76r64fFoY3p6ue2cquNo9nAqKsZAk4M7tA9JUWqf3TIvzs8wQ13gZB4p1nVdpPRfNVZB0AJWwawA";
    
    console.log('🔑 Token:', token.substring(0, 20) + '...' + token.substring(token.length - 10));
    console.log('📏 Tamanho:', token.length, 'caracteres');
    
    try {
        // Teste 1: Token básico
        console.log('\n1️⃣ TESTANDO TOKEN BÁSICO');
        console.log('-'.repeat(30));
        
        const response = await fetch(`https://graph.facebook.com/v18.0/me?access_token=${token}`);
        const data = await response.json();
        
        if (data.error) {
            console.log('❌ ERRO NO TOKEN!');
            console.log(`   Código: ${data.error.code}`);
            console.log(`   Mensagem: ${data.error.message}`);
            
            if (data.error.code === 190) {
                console.log('\n🚨 TOKEN EXPIRADO!');
                console.log('🔧 COMO RENOVAR:');
                console.log('   1. Acesse: https://developers.facebook.com/tools/explorer/');
                console.log('   2. Selecione seu app: App ID 766449519457592');
                console.log('   3. Get Token > Get User Access Token');
                console.log('   4. Marque as permissões:');
                console.log('      ✅ ads_read');
                console.log('      ✅ ads_management');
                console.log('      ✅ business_management');
                console.log('      ✅ read_insights');
                console.log('   5. Generate Access Token');
                console.log('   6. COPIE o novo token');
                console.log('   7. COLE na linha 13 do meta-ads-config.js');
                return false;
            }
            return false;
        }
        
        console.log('✅ TOKEN VÁLIDO!');
        console.log(`   👤 Usuário: ${data.name}`);
        console.log(`   🆔 ID: ${data.id}`);
        
        // Teste 2: Conta específica
        console.log('\n2️⃣ TESTANDO CONTA act_2848430981963672');
        console.log('-'.repeat(30));
        
        const accountId = 'act_2848430981963672';
        const accountResponse = await fetch(`https://graph.facebook.com/v18.0/${accountId}?fields=id,name,account_status,amount_spent,currency&access_token=${token}`);
        const accountData = await accountResponse.json();
        
        if (accountData.error) {
            console.log('❌ ERRO NA CONTA!');
            console.log(`   Código: ${accountData.error.code}`);
            console.log(`   Mensagem: ${accountData.error.message}`);
            return false;
        }
        
        console.log('✅ CONTA ACESSÍVEL!');
        console.log(`   📛 Nome: ${accountData.name}`);
        console.log(`   📊 Status: ${accountData.account_status}`);
        console.log(`   💰 Gasto total: ${accountData.amount_spent ? (accountData.amount_spent / 100).toFixed(2) : 'N/A'} ${accountData.currency}`);
        
        // Teste 3: Insights básicos
        console.log('\n3️⃣ TESTANDO INSIGHTS BÁSICOS');
        console.log('-'.repeat(30));
        
        const insightsResponse = await fetch(`https://graph.facebook.com/v18.0/${accountId}/insights?fields=spend&date_preset=last_30_days&access_token=${token}`);
        const insightsData = await insightsResponse.json();
        
        if (insightsData.error) {
            console.log('❌ ERRO NOS INSIGHTS!');
            console.log(`   Código: ${insightsData.error.code}`);
            console.log(`   Mensagem: ${insightsData.error.message}`);
            return false;
        }
        
        if (insightsData.data && insightsData.data.length > 0) {
            const spend = parseFloat(insightsData.data[0].spend || 0);
            console.log('✅ INSIGHTS OK!');
            console.log(`   💰 Gasto (últimos 30 dias): R$ ${spend.toFixed(2)}`);
            
            // Verificar se o valor está correto
            if (spend < 50) {
                console.log('\n⚠️ VALOR BAIXO DETECTADO!');
                console.log('   O gasto está muito baixo comparado ao esperado (R$ 100+)');
                console.log('   Possíveis causas:');
                console.log('   • Cache da API (aguarde 30 minutos)');
                console.log('   • Fuso horário diferente');
                console.log('   • Filtros no Meta Ads Manager');
            }
        } else {
            console.log('ℹ️ Nenhum insight disponível');
        }
        
        console.log('\n🎉 TESTE CONCLUÍDO!');
        console.log('   Token funcionando corretamente');
        
        return true;
        
    } catch (error) {
        console.log('❌ ERRO DURANTE O TESTE:', error.message);
        return false;
    }
}

// Executar automaticamente em 2 segundos
setTimeout(() => {
    console.log('🚀 Executando teste automático...');
    testarTokenAgora();
}, 2000);

// Disponibilizar função globalmente
window.testarTokenAgora = testarTokenAgora;

console.log('💡 Função disponível: testarTokenAgora()');
