# 🔧 Configuração da API Meta Ads (Facebook Ads)

Este guia te ajudará a configurar a integração com a API do Meta Ads para sincronizar automaticamente os dados das campanhas dos seus clientes.

## 📋 Pré-requisitos

1. **Conta Meta for Developers**

   - Acesse [developers.facebook.com](https://developers.facebook.com)
   - Faça login com sua conta Facebook/Meta

2. **Conta Business Manager** (recomendado)
   - Configure uma conta no [business.facebook.com](https://business.facebook.com)

## 🚀 Configuração Passo a Passo

### 1. Criar Aplicação no Meta for Developers

1. Acesse [developers.facebook.com/apps](https://developers.facebook.com/apps)
2. Clique em **"Criar App"**
3. Escolha **"Empresa"** como tipo de app
4. Preencha os dados:
   - **Nome do App**: "Sistema Controle Clientes"
   - **E-mail de contato**: Seu e-mail
   - **Conta comercial**: Selecione sua Business Manager (se tiver)

### 2. Configurar Produtos

1. No painel do seu app, clique em **"Adicionar Produto"**
2. Adicione **"Marketing API"**
3. Clique em **"Configurar"**

### 3. Gerar Access Token

1. Vá para **Ferramentas > Graph API Explorer**
2. Selecione seu app no dropdown
3. Clique em **"Gerar Access Token"**
4. Selecione as permissões necessárias:

   - `ads_read` - Ler dados de anúncios
   - `ads_management` - Gerenciar campanhas
   - `business_management` - Gerenciar contas comerciais
   - `read_insights` - Ler insights de performance

5. Clique em **"Gerar Token"**
6. **IMPORTANTE**: Copie e salve o token gerado

### 4. Estender Token (Opcional mas Recomendado)

Para que o token não expire rapidamente:

1. Acesse [developers.facebook.com/tools/debug/accesstoken](https://developers.facebook.com/tools/debug/accesstoken)
2. Cole seu access token
3. Clique em **"Depurar"**
4. Se estiver tudo ok, clique em **"Estender Token de Acesso"**

### 5. Configurar no Sistema

1. Abra o arquivo `meta-ads-config.js`
2. Substitua as seguintes configurações:

```javascript
this.config = {
  // Substitua pelo seu Access Token
  accessToken: "SEU_ACCESS_TOKEN_AQUI",

  // Substitua pelo ID do seu App
  appId: "SEU_APP_ID_AQUI",

  // Substitua pelo App Secret (mantenha seguro!)
  appSecret: "SEU_APP_SECRET_AQUI",

  // Versão da API (pode manter)
  apiVersion: "v18.0",

  // URL base (pode manter)
  baseUrl: "https://graph.facebook.com",
};
```

### 6. Encontrar IDs das Contas de Anúncios

Para cada cliente, você precisará do ID da conta de anúncios:

1. Acesse [business.facebook.com/adsmanager](https://business.facebook.com/adsmanager)
2. Selecione a conta do cliente
3. O ID aparece na URL: `act_1234567890`
4. Use este ID no sistema (com o prefixo `act_`)

## 🔗 Incluir no HTML

Adicione as seguintes linhas no seu arquivo `index.html`, antes da tag `</body>`:

```html
<!-- Meta Ads API -->
<script src="meta-ads-config.js"></script>
<script src="meta-ads-integration.js"></script>
```

## 🎯 Funcionalidades Disponíveis

### 1. Sincronização Automática de Saldos

- Atualiza automaticamente o saldo Meta Ads de todos os clientes
- Botão "Sincronizar Meta Ads" no header

### 2. Visualização de Campanhas

- Veja todas as campanhas ativas do cliente
- Métricas de performance (impressões, cliques, gastos, CTR)
- Link direto para o Gerenciador de Anúncios

### 3. Dados em Tempo Real

- Saldo atual da conta
- Número de campanhas ativas
- Gastos dos últimos 7 dias
- CTR médio

### 4. Integração com Clientes

- Campo para ID da conta Meta Ads em cada cliente
- Dados Meta Ads exibidos no modal do cliente
- Sincronização automática de saldos

## 🔒 Segurança

### Boas Práticas:

1. **Nunca compartilhe seu Access Token**
2. **Use HTTPS em produção**
3. **Configure permissões mínimas necessárias**
4. **Monitore o uso da API**
5. **Renove tokens periodicamente**

### Limitações da API:

- Rate limits: 200 chamadas por hora por usuário
- Tokens expiram (use tokens de longa duração)
- Algumas funcionalidades requerem revisão do Meta

## 🐛 Troubleshooting

### Erro: "Invalid Access Token"

- Verifique se o token foi copiado corretamente
- Confirme se as permissões estão corretas
- Tente gerar um novo token

### Erro: "Account not found"

- Verifique se o ID da conta está correto (formato: act_1234567890)
- Confirme se você tem acesso à conta
- Verifique se a conta está ativa

### Erro: "Rate limit exceeded"

- Aguarde antes de fazer novas requisições
- Implemente cache para reduzir chamadas à API

### Erro de CORS

- Configure seu servidor para permitir requisições à API do Meta
- Em desenvolvimento, pode usar extensões que desabilitam CORS

## 📚 Recursos Adicionais

- [Documentação Meta Marketing API](https://developers.facebook.com/docs/marketing-api)
- [Graph API Explorer](https://developers.facebook.com/tools/explorer)
- [Meta Business Help Center](https://www.facebook.com/business/help)

## 📞 Suporte

Se encontrar problemas:

1. Verifique o console do navegador (F12) para erros
2. Teste suas credenciais no Graph API Explorer
3. Consulte a documentação oficial do Meta

---

**Última atualização**: Agosto 2025
**Versão da API**: v18.0
