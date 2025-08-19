# 🔍 GUIA DE DIAGNÓSTICO - Meta Ads API

## � ERRO IDENTIFICADO: 400 Bad Request

Baseado no erro que você está enfrentando:
```
GET https://graph.facebook.com/v18.0/act_2848430981963672/insights?fields=spend,impressions,clicks,ctr&date_preset=last_7_days&access_token=... 400 (Bad Request)
```

## 🎯 DIAGNÓSTICO ESPECÍFICO

### � Possíveis Causas do Erro 400:
1. **Token expirado** (mais provável)
2. **Permissões insuficientes**
3. **Parâmetros inválidos**
4. **Rate limit atingido**

## � SOLUÇÃO IMEDIATA

### 1. Execute o Diagnóstico Específico:
```javascript
// Abra o console (F12) e execute:
diagnosticarErro400()
```

### 2. Se for Token Expirado:
```javascript
// Execute para ver como regenerar:
orientacoesToken()
```

## 📝 COMO REGENERAR O TOKEN

1. **Acesse**: https://developers.facebook.com/tools/explorer/
2. **Selecione** seu aplicativo
3. **Clique** em "Get Token" > "Get User Access Token"
4. **Marque as permissões**:
   - ✅ `ads_read`
   - ✅ `ads_management`
   - ✅ `business_management`
   - ✅ `read_insights`
5. **Clique** em "Generate Access Token"
6. **Copie** o novo token
7. **Atualize** em `meta-ads-config.js`

## 🚀 SCRIPTS DE TESTE DISPONÍVEIS

### 1. Diagnóstico do Erro 400:
```javascript
diagnosticarErro400()
```

### 2. Teste Completo de Permissões:
```javascript
testePermissoesCompleto()
```

### 3. Teste da Conta Específica:
```javascript
testarContaEspecifica()
```

## 🔑 Permissões Necessárias

Seu token precisa ter estas permissões:
- `ads_read` - Para ler dados de anúncios
- `ads_management` - Para gerenciar campanhas
- `business_management` - Para acessar contas comerciais
- `read_insights` - Para acessar insights/relatórios

## 🕐 Possíveis Causas da Diferença nos Valores

### 1. **Fuso Horário**
- API pode usar UTC enquanto interface usa fuso local
- Solução: Verificar timezone_name da conta

### 2. **Cache da API**
- Meta Ads API pode ter delay de 15-30 minutos
- Solução: Aguardar e testar novamente

### 3. **Filtros da Interface**
- Meta Ads Manager pode ter filtros aplicados
- Solução: Verificar se há filtros ativos

### 4. **Conversão de Moeda**
- Valores podem estar em moedas diferentes
- Solução: Verificar campo currency

### 5. **Permissões Limitadas**
- Token pode não ter acesso completo
- Solução: Regenerar token com todas as permissões

### 6. **Período de Dados**
- API e interface podem usar períodos diferentes
- Solução: Usar date_preset específico

## 🛠️ Próximos Passos Recomendados

1. **Execute o teste completo**: `testePermissoesCompleto()`
2. **Verifique as permissões** mostradas no console
3. **Compare com Graph API Explorer** usando o link fornecido
4. **Se persistir**, aguarde 30 minutos e teste novamente
5. **Contate o suporte Meta** se necessário

## 📞 Links Úteis

- [Graph API Explorer](https://developers.facebook.com/tools/explorer/)
- [Documentação Meta Marketing API](https://developers.facebook.com/docs/marketing-apis/)
- [Troubleshooting Insights](https://developers.facebook.com/docs/marketing-api/insights/troubleshooting/)

## 🎯 Status Atual

| Componente | Status |
|------------|--------|
| Design/CSS | ✅ Corrigido |
| Permissões | 🔍 Investigando |
| Logs/Debug | ✅ Implementado |
| Testes | ✅ Criados |
| Dados | ⚠️ Em análise |

Execute os testes e me informe os resultados para continuarmos o diagnóstico! 🚀
