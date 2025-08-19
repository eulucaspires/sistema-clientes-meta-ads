# 📊 Interface de Relatórios Meta Ads - Documentação

## 🎯 Visão Geral

A nova **Interface de Relatórios Meta Ads** adiciona funcionalidades avançadas ao sistema de gestão de clientes, incluindo:

- ✅ **Filtros de período** (últimos 7 dias, 30 dias)
- ✅ **Período customizado** com seleção de datas
- ✅ **Saldo da conta em tempo real**
- ✅ **Relatórios automáticos formatados para WhatsApp**
- ✅ **Integração completa com o sistema existente**

---

## 📁 Arquivos Adicionados

### Principais
- `meta-ads-reports.js` - Interface principal de relatórios
- `meta-ads-reports.css` - Estilos dos controles e modal
- `demo-relatorios.js` - Demonstração e exemplos

### Métodos Adicionados em `meta-ads-config.js`
- `getAccountBalance(accountId)` - Busca saldo da conta
- `getCampaignInsightsCustomPeriod(accountId, startDate, endDate)` - Insights customizados
- `gerarRelatorioUltimosDias(accountId, dias)` - Gera relatório agregado
- `formatarRelatorioTexto(dadosRelatorio, nomeCliente)` - Formata para WhatsApp

---

## 🚀 Como Usar

### 1. Acessar a Interface
1. Abra um cliente no sistema
2. Insira o **ID da Conta de Anúncios** Meta
3. Clique em **"Ver Campanhas Meta"**
4. No modal, você verá a seção **"Relatórios e Filtros"**

### 2. Filtros de Período
```
Botões disponíveis:
• Hoje - Dados do dia atual
• Ontem - Dados do dia anterior  
• Este Mês - Dados do mês corrente
• Mês Passado - Dados do mês anterior
```

### 3. Período Customizado
1. Selecione **data de início** e **data de fim**
2. Clique em **"Aplicar"**
3. As campanhas serão atualizadas com os dados do período

### 4. Saldo da Conta
- O saldo é exibido automaticamente
- Clique em **"Atualizar"** para refrescar
- Valores são formatados em **R$ brasileiros**

### 5. Relatórios Automáticos
- **Últimos 7 Dias** - Relatório da última semana
- **Últimos 30 Dias** - Relatório do último mês
- **Período Customizado** - Baseado nas datas selecionadas

---

## 📱 Formato do Relatório WhatsApp

### Exemplo de Saída:
```
📊 *RELATÓRIO META ADS - Cliente Exemplo*

📅 *Período:* 11/08 a 17/08 (7 dias)

🎯 *CAMPANHAS POR TIPO:*

💰 *CONVERSÃO (2 campanhas):*
• Gasto: R$ 1.245,67
• Impressões: 15.234
• Cliques: 456
• Conversões: 23
• CPC: R$ 2,73
• CPM: R$ 81,75
• CTR: 2,99%

🚗 *TRÁFEGO (1 campanha):*
• Gasto: R$ 567,89
• Impressões: 8.901
• Cliques: 234
• CPC: R$ 2,43
• CPM: R$ 63,78
• CTR: 2,63%

📈 *TOTAIS GERAIS:*
• 💵 Gasto Total: R$ 1.813,56
• 👁️ Impressões: 24.135
• 👆 Cliques: 690
• 🎯 Conversões: 23
• 📊 CTR Médio: 2,86%

---
🤖 Relatório gerado automaticamente
```

---

## 🔧 Integração Técnica

### Fluxo de Funcionamento
1. **Interface** (`meta-ads-reports.js`) detecta interações do usuário
2. **API** (`meta-ads-config.js`) busca dados do Meta Ads
3. **Processamento** agrega métricas por tipo de campanha
4. **Formatação** gera texto otimizado para WhatsApp
5. **Ações** permite copiar ou enviar diretamente

### Comunicação Entre Componentes
```javascript
// Configurar conta atual
metaAdsReports.setCurrentAccount(accountId, clientName);

// Gerar relatório programaticamente
const relatorio = await metaAdsAPI.gerarRelatorioUltimosDias(accountId, 7);

// Formatar para WhatsApp
const texto = metaAdsAPI.formatarRelatorioTexto(relatorio, 'Cliente X');
```

---

## 🎨 Personalização Visual

### Classes CSS Principais
- `.meta-reports-controls` - Container principal
- `.period-buttons` - Botões de período
- `.custom-period` - Seleção de datas
- `.account-balance` - Exibição de saldo
- `.report-buttons` - Botões de relatório
- `.report-modal-content` - Modal do relatório

### Responsividade
- **Desktop**: Layout em grid completo
- **Mobile**: Layout adaptativo em coluna
- **Tablets**: Interface híbrida otimizada

---

## 📊 Métricas Disponíveis

### Por Campanha
- **Gasto** (spend)
- **Impressões** (impressions)
- **Cliques** (clicks)
- **Conversões** (actions - purchases)
- **CPC** (cost_per_click)
- **CPM** (cpm)
- **CTR** (ctr)

### Agregações
- **Por Tipo** (Conversão, Tráfego, etc.)
- **Totais Gerais** (soma de todas as campanhas)
- **Médias** (CTR médio, CPC médio)

---

## 🔍 Resolução de Problemas

### Interface Não Aparece
1. Verificar se `meta-ads-reports.js` está carregado
2. Verificar se `meta-ads-reports.css` está incluído
3. Aguardar inicialização completa do sistema

### Dados Não Carregam
1. Verificar token de acesso válido
2. Confirmar permissões da conta de anúncios
3. Verificar ID da conta (formato: `act_123456789`)

### Relatório Vazio
1. Verificar se há campanhas ativas no período
2. Confirmar se as campanhas têm dados de insights
3. Testar com período mais amplo

### Console de Debug
Abra o **DevTools (F12)** e verifique:
```javascript
// Verificar se componentes estão carregados
console.log(window.metaAdsAPI);        // API principal
console.log(window.metaAdsReports);    // Interface de relatórios
console.log(window.metaAdsIntegration); // Sistema principal

// Testar API diretamente
metaAdsAPI.getAccountBalance('act_123456789');
```

---

## 🚀 Próximas Melhorias

### Planejadas
- [ ] Export de relatórios em PDF
- [ ] Gráficos visuais de performance  
- [ ] Comparações período sobre período
- [ ] Alertas automáticos de performance
- [ ] Integração com Google Analytics

### Sugestões de Uso
1. **Relatórios semanais** - Use filtro "Últimos 7 dias"
2. **Análise mensal** - Use filtro "Últimos 30 dias"  
3. **Períodos específicos** - Use datas customizadas
4. **Acompanhamento diário** - Verifique saldo da conta
5. **Cliente reports** - Gere e envie via WhatsApp

---

## ✨ Créditos

**Sistema desenvolvido para gestão completa de campanhas Meta Ads com:**
- Interface intuitiva e responsiva
- Relatórios automáticos formatados
- Integração nativa com WhatsApp
- Controle de períodos flexível
- Métricas detalhadas por tipo de campanha

**Versão:** 2.0 - Interface de Relatórios
**Data:** Agosto 2024
**Compatibilidade:** Meta Marketing API v18.0+
