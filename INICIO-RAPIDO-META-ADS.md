# 🚀 Meta Ads API - Início Rápido

## ✅ Status: CONFIGURADO E PRONTO!

**Suas credenciais foram configuradas com sucesso:**
- **App ID**: 766449519457592 ✅
- **Access Token**: Configurado (token estendido) ✅  
- **App Secret**: Configurado e seguro ✅
- **Permissões**: ads_read, ads_management, business_management ✅

## ✅ O que foi configurado

Sua integração Meta Ads foi configurada com sucesso! Os seguintes arquivos foram adicionados:

- **`meta-ads-config.js`** - Configuração principal da API
- **`meta-ads-integration.js`** - Integração com seu sistema
- **`meta-ads-styles.css`** - Estilos visuais
- **`meta-ads-examples.js`** - Exemplos e testes
- **`META-ADS-SETUP.md`** - Guia detalhado de configuração

## 🔧 Próximos Passos

### 1. ✅ Credenciais Configuradas!

**Suas credenciais já foram configuradas automaticamente:**

- **App ID**: 766449519457592
- **Access Token**: Configurado (token estendido)
- **App Secret**: Configurado e seguro

### 2. Teste a Configuração

1. Abra seu sistema no navegador
2. Pressione **F12** para abrir o console
3. Execute: `metaAdsExemplos.verificarConfiguracao()`

Agora você deve ver: ✅ Configuração parece estar ok!

### 3. Conecte Contas de Clientes

Para cada cliente:

1. **Abra o modal** de adicionar/editar cliente
2. **Localize a seção "Meta Ads"** (nova seção azul)
3. **Digite o ID da conta** no formato: `act_1234567890`
4. **Salve o cliente**

_Como encontrar o ID da conta:_

- Acesse [business.facebook.com/adsmanager](https://business.facebook.com/adsmanager)
- Selecione a conta do cliente
- O ID aparece na URL (ex: `act_1234567890`)

### 4. Use as Funcionalidades

#### Sincronizar Saldos

- Clique no botão **"Sincronizar Meta Ads"** no header
- Todos os saldos Meta dos clientes serão atualizados automaticamente

#### Ver Campanhas

- No modal do cliente, com conta Meta configurada
- Dados aparecerão automaticamente na seção Meta Ads
- Clique em **"Ver Campanhas"** para detalhes completos

#### Métricas Disponíveis

- **Saldo atual** da conta
- **Campanhas ativas**
- **Gastos dos últimos 7 dias**
- **CTR médio**
- **Impressões, cliques, conversões**

## 🧪 Testes Rápidos

Execute no console (F12):

```javascript
// 1. Verificar configuração (deve mostrar ✅)
metaAdsExemplos.verificarConfiguracao();

// 2. Testar com suas credenciais reais
metaAdsTesteReal.testarMinhaAPI();

// 3. Adicionar cliente exemplo configurado
metaAdsTesteReal.adicionarClienteMetaExemplo();

// 4. Ver próximos passos
metaAdsTesteReal.proximosPassos();

// 5. Listar suas contas (para pegar IDs)
metaAdsExemplos.listarContas();
```

**Dica**: O teste `testarMinhaAPI()` vai mostrar suas contas reais e você pode copiar os IDs para usar nos clientes!

## 🔒 Segurança

**IMPORTANTE**: Nunca compartilhe seu Access Token!

- ✅ Use apenas em ambiente seguro
- ✅ Configure HTTPS em produção
- ✅ Renove tokens periodicamente
- ❌ Não commite tokens no Git
- ❌ Não compartilhe em chat/email

## 🆘 Problemas Comuns

### "Invalid Access Token"

- Verifique se copiou o token corretamente
- Confirme as permissões da aplicação
- Tente gerar um novo token

### "Account not found"

- Verifique se o ID está no formato `act_1234567890`
- Confirme se você tem acesso à conta
- Teste no Graph API Explorer

### Erro de CORS

- Configure HTTPS para produção
- Em desenvolvimento, use extensão que desabilita CORS

## 📚 Documentação Completa

- **Configuração detalhada**: `META-ADS-SETUP.md`
- **Documentação Meta**: [developers.facebook.com/docs/marketing-api](https://developers.facebook.com/docs/marketing-api)
- **Graph API Explorer**: [developers.facebook.com/tools/explorer](https://developers.facebook.com/tools/explorer)

## 🎉 Parabéns!

Sua integração Meta Ads está pronta! Com ela você pode:

- ✅ Sincronizar saldos automaticamente
- ✅ Monitorar performance das campanhas
- ✅ Visualizar métricas em tempo real
- ✅ Acessar insights detalhados
- ✅ Link direto para Gerenciador de Anúncios

---

**Precisa de ajuda?** Consulte o arquivo `META-ADS-SETUP.md` para instruções detalhadas.
