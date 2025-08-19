# 🎯 Sistema de Gerenciamento de Clientes com Meta Ads

Um sistema completo de gerenciamento de clientes integrado com a Meta Ads API (Facebook Ads) para agências digitais e profissionais de marketing.

## 🚀 Funcionalidades Principais

### 📊 Gerenciamento de Clientes
- ✅ Cadastro e edição de clientes
- ✅ Sistema de filtros avançados
- ✅ Ordenação por múltiplos critérios
- ✅ Interface responsiva e moderna

### � Integração Meta Ads
- ✅ Conectividade completa com Meta Ads API
- ✅ Relatórios personalizados por período
- ✅ Métricas específicas por tipo de campanha
- ✅ Filtros de 7 dias, 30 dias e período customizado
- ✅ Visualização de gastos e orçamentos

### 🎨 Interface Moderna

### 🎨 Interface Moderna
- ✅ Design dark theme profissional
- ✅ Ícones e animações suaves
- ✅ Interface totalmente responsiva
- ✅ UX otimizada para produtividade

### 🔧 Ferramentas de Diagnóstico
- ✅ Teste automático de conectividade
- ✅ Validação de tokens
- ✅ Diagnóstico de erros de API
- ✅ Configuração assistida

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **API**: Meta Ads API v18.0
- **Estilo**: CSS Grid, Flexbox, CSS Variables
- **Ícones**: Emoji e símbolos Unicode

## 📋 Pré-requisitos

1. **Conta Meta for Developers**
   - Acesse: https://developers.facebook.com/
   - Crie uma aplicação
   - Obtenha o Access Token

2. **Permissões Necessárias**
   - `ads_read` - Para ler dados de campanhas
   - `ads_management` - Para gerenciar anúncios (opcional)

3. **Navegador Moderno**
   - Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## ⚡ Instalação Rápida

### 1. Clone o Repositório
```bash
git clone https://github.com/seu-usuario/sistema-clientes-meta-ads.git
cd sistema-clientes-meta-ads
```

### 2. Configure o Token
Edite o arquivo `meta-ads-config.js`:

```javascript
// Linha 13 - Substitua pelo seu token
accessToken: "SEU_ACCESS_TOKEN_AQUI",

// Linha 21 - Substitua pelo ID da sua conta (opcional)
adAccountId: "act_SEU_ID_AQUI"
```

### 3. Execute o Sistema
```bash
# Opção 1: Servidor Python
python -m http.server 8000

# Opção 2: Servidor Node.js
npx http-server -p 8000

# Opção 3: Live Server (VS Code)
# Instale a extensão Live Server e clique com botão direito em index.html
```

### 4. Acesse no Navegador
```
http://localhost:8000
```

## 🎯 Como Usar

### 1. Primeira Execução
1. Abra o console do navegador (F12)
2. Execute: `testeConectividadeBasico()`
3. Verifique se a conexão está OK

### 2. Configurar Token (se necessário)
```javascript
// No console do navegador
configurarNovoToken("SEU_NOVO_TOKEN")
```

### 3. Adicionar Clientes
1. Clique em "+ Adicionar Cliente"
2. Preencha os dados
3. Salve

### 4. Gerar Relatórios Meta Ads
1. Selecione um cliente
2. Clique em "Ver Campanhas Meta Ads"
3. Escolha o período (7 dias, 30 dias, customizado)
4. Visualize métricas e relatórios

## 📁 Estrutura do Projeto

```
sistema-clientes-meta-ads/
├── 📄 index.html                    # Página principal
├── 🎨 style.css                     # Estilos gerais
├── ⚙️ script.js                     # Lógica principal
├── 📊 dados-exemplo.js              # Dados de exemplo
│
├── 🔌 Meta Ads Integration/
│   ├── meta-ads-config.js           # Configuração da API
│   ├── meta-ads-integration-fixed.js # Integração UI
│   ├── meta-ads-reports.js          # Interface de relatórios
│   └── meta-ads-reports.css         # Estilos dos relatórios
│
├── 🔧 Ferramentas de Diagnóstico/
│   ├── teste-conectividade.js       # Teste de conectividade
│   ├── configurar-token.js          # Configuração de token
│   ├── diagnostico-conexao.js       # Diagnósticos avançados
│   └── teste-correcoes.js           # Suite de testes
│
├── 📚 Documentação/
│   ├── README.md                    # Este arquivo
│   ├── INSTALACAO.md                # Guia de instalação
│   ├── DOCUMENTACAO-RELATORIOS.md   # Documentação dos relatórios
│   └── META-ADS-SETUP.md            # Setup da Meta Ads API
│
└── 🧪 Testes/
    ├── teste-*.js                   # Vários arquivos de teste
    └── demo-*.js                    # Arquivos de demonstração
```

## 🔧 Solução de Problemas

### Erro de Token
```
❌ ERRO 190 - Token de acesso inválido
```
**Solução**: Gere um novo token em https://developers.facebook.com/tools/explorer/

### Sem Permissões
```
❌ ERRO 200 - Permissão negada
```
**Solução**: Configure permissão `ads_read` no token

### Executar Testes
```javascript
// No console do navegador
testeConectividadeBasico()
configurarNovoToken("SEU_TOKEN")
```

## 🤝 Como Contribuir

1. Faça um Fork do projeto
2. Crie uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📞 Suporte

- **Issues**: Use o sistema de Issues do GitHub
- **Documentação**: Veja os arquivos .md na pasta do projeto
- **API Meta Ads**: https://developers.facebook.com/docs/marketing-api/

---

**Desenvolvido com ❤️ para agências digitais**

⭐ Se este projeto te ajudou, considere dar uma estrela!
- Animações suaves e transições fluidas
- Layout responsivo que se adapta a todas as resoluções
- Ícones FontAwesome para todas as ações
- Interface sem containers, ocupando 100% da tela

### 📋 Gestão Completa de Clientes

Cada cliente possui os seguintes dados:

- **Nome**: Identificação do cliente
- **Nichos**: Seleção múltipla entre 20 nichos populares predefinidos
- **Orçamento Mensal**: Valor em reais (R$)
- **Saldo Meta Ads**: Saldo atual para anúncios no Meta
- **Saldo Google Ads**: Saldo atual para anúncios no Google
- **Método de Pagamento**: PIX, Boleto ou Cartão de Crédito
- **Gestor Responsável**: 7 gestores padrão + possibilidade de adicionar novos
- **Data da Última Recarga**: Com seletor de calendário
- **Comentários**: Sistema completo com adição, edição e exclusão
- **Saldo Conferido Hoje**: Checkbox que reseta automaticamente a cada dia

### 🧠 Funcionalidades Avançadas

#### ✅ CRUD Completo

- **Adicionar**: Modal popup para criação de novos clientes
- **Visualizar**: Cards organizados em grid responsivo
- **Editar**: Todos os campos editáveis via modal
- **Excluir**: Com confirmação de segurança

#### 🔍 Sistema de Filtros

- **Busca por nome**: Filtro em tempo real
- **Ordenação**: Nome (A-Z/Z-A) e Orçamento (Maior/Menor)
- **Filtro por método de pagamento**
- **Filtro por gestor responsável**
- **Filtro por nicho**
- **Botão para limpar todos os filtros**

#### 📄 Paginação Inteligente

- 20 clientes por página
- Navegação entre páginas
- Contador de itens exibidos
- Informações de paginação em tempo real

#### 💾 Persistência de Dados

- Armazenamento no LocalStorage
- Dados mantidos entre sessões
- Reset automático diário do campo "saldo conferido"

#### 💬 Sistema de Comentários

- Adicionar comentários com data/hora
- Editar comentários existentes
- Excluir comentários com confirmação
- Visualização em formato de chat

#### 👥 Gestão de Gestores

- 7 gestores padrão: Lucas, Jhonay, Gabriel, Caio, Thiago, Lottar, Yuri
- Adicionar novos gestores via modal
- Gestores aparecem automaticamente nas opções

#### 🔗 Integração Meta Ads (Facebook Ads)

- **Sincronização automática** de saldos das contas Meta Ads
- **Visualização de campanhas** ativas com métricas de performance
- **Dados em tempo real**: impressões, cliques, gastos, CTR
- **Link direto** para o Gerenciador de Anúncios do Meta
- **Campo específico** para ID da conta de anúncios de cada cliente
- **API oficial** do Meta for Developers

## 📁 Estrutura do Projeto

```
data-client-main/
├── index.html                # Estrutura HTML principal
├── style.css                 # Estilos CSS com design moderno
├── script.js                 # Lógica JavaScript completa
├── meta-ads-config.js        # Configuração da API Meta Ads
├── meta-ads-integration.js   # Integração Meta Ads com o sistema
├── meta-ads-examples.js      # Exemplos e testes da API
├── META-ADS-SETUP.md        # Guia de configuração Meta Ads
├── dados-exemplo.js         # Dados de exemplo para testes
└── README.md                # Esta documentação
```

## 🛠️ Como Usar

### Instalação

1. Faça o download dos arquivos do projeto
2. Abra o arquivo `index.html` no navegador
3. O sistema estará pronto para uso!

### Adicionando um Cliente

1. Clique no botão "Adicionar Cliente" no cabeçalho
2. Preencha todos os campos obrigatórios
3. Selecione pelo menos um nicho
4. Adicione comentários se necessário
5. Clique em "Salvar Cliente"

### Editando um Cliente

1. Clique no ícone de editar (✏️) no card do cliente
2. Modifique os campos desejados
3. Edite, adicione ou remova comentários
4. Clique em "Atualizar Cliente"

### Usando Filtros

1. Use a barra de busca para localizar clientes por nome
2. Selecione critérios de ordenação no dropdown
3. Filtre por método de pagamento, gestor ou nicho
4. Use "Limpar Filtros" para resetar todas as seleções

### Gerenciando Comentários

- **Adicionar**: Digite o texto e clique em "Adicionar"
- **Editar**: Clique no ícone de editar (✏️) ao lado do comentário
- **Excluir**: Clique no ícone de lixeira (🗑️) e confirme a exclusão

### Adicionando Gestores

1. No modal de cliente, clique em "Novo Gestor"
2. Digite o nome do gestor
3. Clique em "Adicionar Gestor"
4. O novo gestor aparecerá automaticamente nas opções

### 🔗 Configurando Meta Ads API

1. **Configure as credenciais**:

   - Siga o guia completo em `META-ADS-SETUP.md`
   - Obtenha Access Token no Meta for Developers
   - Configure App ID e App Secret

2. **Conectar contas de clientes**:

   - No modal de cada cliente, adicione o ID da conta Meta Ads
   - Formato: `act_1234567890`
   - Encontre o ID no Gerenciador de Anúncios

3. **Sincronizar dados**:

   - Clique em "Sincronizar Meta Ads" no header
   - Visualize campanhas ativas no modal do cliente
   - Saldos são atualizados automaticamente

4. **Testar integração**:
   - Abra o console (F12) e carregue `meta-ads-examples.js`
   - Execute `metaAdsExemplos.verificarConfiguracao()`
   - Teste com `metaAdsExemplos.exemploCompleto()`

## 🎯 Funcionalidades Técnicas

### Armazenamento

- **LocalStorage**: Todos os dados são salvos automaticamente
- **Persistência**: Dados mantidos mesmo após fechar o navegador
- **Reset Diário**: Checkbox de "saldo conferido" reseta automaticamente

### Responsividade

- **Desktop**: Grid de cards otimizado para telas grandes
- **Tablet**: Layout adaptativo com menos colunas
- **Mobile**: Layout de coluna única com interface otimizada

### Performance

- **Paginação**: Apenas 20 clientes carregados por vez
- **Filtros em Tempo Real**: Busca instantânea sem reload
- **Animações Otimizadas**: Transições CSS3 para performance suave

### Validações

- **Campos obrigatórios**: Validação de formulário
- **Seleção de nichos**: Pelo menos um nicho deve ser selecionado
- **Confirmações**: Modais de confirmação para ações destrutivas
- **Escapar HTML**: Proteção contra XSS em comentários e textos

## 🚀 Recursos Extras

### Estatísticas em Tempo Real

- Contador total de clientes no header
- Soma total dos orçamentos mensais
- Atualizações automáticas após modificações

### Notificações

- Feedback visual para todas as ações
- Mensagens de sucesso e erro
- Animações de entrada e saída

### Atalhos de Teclado

- **ESC**: Fecha modais abertos
- **Ctrl + Enter**: Salva comentário em edição

### Estados Visuais

- Cards com hover effects e animações
- Loading states para ações assíncronas
- Empty states quando não há dados

## 🎨 Personalização

### Cores (CSS Variables)

```css
--primary-bg: #0d1117; /* Fundo principal */
--secondary-bg: #161b22; /* Fundo secundário */
--accent-blue: #0969da; /* Azul de destaque */
--text-primary: #e6edf3; /* Texto principal */
```

### Configurações JavaScript

```javascript
this.itemsPerPage = 20;     // Itens por página
this.defaultNiches = [...]; // Nichos padrão
this.defaultManagers = [...]; // Gestores padrão
```

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica moderna
- **CSS3**: Variáveis CSS, Grid, Flexbox, Animações
- **JavaScript ES6+**: Classes, Arrow Functions, Destructuring
- **FontAwesome**: Biblioteca de ícones
- **Google Fonts**: Fonte Inter para tipografia

## 📱 Compatibilidade

### Navegadores Suportados

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

### Dispositivos

- ✅ Desktop (1920x1080+)
- ✅ Laptop (1366x768+)
- ✅ Tablet (768px+)
- ✅ Mobile (320px+)

## 📊 Estrutura de Dados

### Cliente

```javascript
{
  id: "timestamp",
  name: "Nome do Cliente",
  niches: ["Nicho1", "Nicho2"],
  monthlyBudget: 5000.00,
  metaBalance: 1500.00,
  googleBalance: 2000.00,
  paymentMethod: "PIX",
  manager: "Lucas",
  lastRecharge: "2025-01-15",
  balanceChecked: false,
  comments: [
    {
      id: "timestamp",
      text: "Comentário",
      date: "2025-01-15T10:30:00.000Z"
    }
  ],
  createdAt: "2025-01-15T10:30:00.000Z"
}
```

## 🎯 Casos de Uso

### Agências de Marketing Digital

- Controle de saldos de anúncios por cliente
- Gestão de múltiplos gestores de conta
- Acompanhamento de orçamentos mensais

### Freelancers

- Organização de carteira de clientes
- Controle de pagamentos recebidos
- Histórico de interações via comentários

### Empresas de Consultoria

- Segmentação por nichos de atuação
- Gestão de equipes (gestores)
- Relatórios visuais de performance

## 🔄 Backup e Restore

### Backup Manual

Os dados são automaticamente salvos no LocalStorage, mas você pode:

1. Abrir as ferramentas de desenvolvedor (F12)
2. Ir na aba "Application" > "Local Storage"
3. Copiar os dados de `clientManager_clients` e `clientManager_managers`

### Restore

1. Cole os dados copiados de volta no LocalStorage
2. Recarregue a página
3. Os dados serão carregados automaticamente

## 🚀 Deploy

### Hospedagem Local

O projeto roda diretamente no navegador sem necessidade de servidor.

### Hospedagem Web

Pode ser hospedado em qualquer servidor web estático:

- GitHub Pages
- Netlify
- Vercel
- Qualquer hosting tradicional

## 📈 Melhorias Futuras

- [ ] Export/Import de dados em JSON
- [ ] Relatórios em PDF
- [ ] Gráficos de performance
- [ ] Integração com APIs externas
- [ ] Sistema de backup na nuvem
- [ ] Modo escuro/claro
- [ ] Atalhos de teclado avançados

## 🐛 Suporte

Para reportar bugs ou solicitar melhorias, utilize as ferramentas de desenvolvedor do navegador para identificar erros no console.

## 📄 Licença

Este projeto é de domínio público e pode ser utilizado livremente para fins pessoais ou comerciais.

---

**Desenvolvido com ❤️ usando JavaScript Vanilla**

_Sistema completo, moderno e funcional para controle de clientes_
