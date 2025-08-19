# 📤 Guia para Enviar ao GitHub

## 🚀 Passo a Passo Completo

### 1. **Preparar o Git**
Abra o terminal no diretório do projeto e execute:

```powershell
# Navegar para o diretório
cd C:\Users\User\Desktop\data-client-main

# Inicializar repositório git
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "🎯 Initial commit - Sistema completo com Meta Ads API"
```

### 2. **Criar Repositório no GitHub**

1. **Acesse**: https://github.com/new
2. **Nome do repositório**: `sistema-clientes-meta-ads`
3. **Descrição**: `Sistema de gerenciamento de clientes com integração Meta Ads API`
4. **Visibilidade**: 
   - 🔒 **Private** (recomendado - contém tokens)
   - 🌍 **Public** (se quiser compartilhar)
5. **NÃO** marque "Add a README file" (já temos um)
6. **Clique em "Create repository"**

### 3. **Conectar e Enviar**

Após criar o repositório, execute no terminal:

```powershell
# Conectar ao repositório remoto (SUBSTITUA pelo seu usuário)
git remote add origin https://github.com/SEU_USUARIO/sistema-clientes-meta-ads.git

# Renomear branch principal para 'main'
git branch -M main

# Enviar arquivos para o GitHub
git push -u origin main
```

### 4. **Comandos Completos (Copie e Cole)**

```powershell
# Navegue até a pasta
cd C:\Users\User\Desktop\data-client-main

# Configure git (se ainda não configurou)
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"

# Inicialize e prepare
git init
git add .
git commit -m "🎯 Sistema completo com Meta Ads - v2.0"

# APÓS criar o repo no GitHub, execute:
# git remote add origin https://github.com/SEU_USUARIO/sistema-clientes-meta-ads.git
# git branch -M main
# git push -u origin main
```

## 🔒 **IMPORTANTE - Segurança**

### ⚠️ **REMOVER TOKENS ANTES DE ENVIAR**

**NUNCA** envie tokens reais para repositórios públicos!

1. **Edite o arquivo** `meta-ads-config.js`:
```javascript
// LINHA 13 - Substitua por:
accessToken: "SEU_ACCESS_TOKEN_AQUI",

// LINHA 16 - Substitua por:
appId: "SEU_APP_ID_AQUI",

// LINHA 19 - Substitua por:
appSecret: "SEU_APP_SECRET_AQUI",
```

2. **Edite o arquivo** `teste-conectividade.js`:
```javascript
// LINHA 11 - Substitua por:
const token = "SEU_ACCESS_TOKEN_AQUI";
```

### 🛡️ **Arquivos Sensíveis (.gitignore)**

O arquivo `.gitignore` já está configurado para proteger:
- ✅ Tokens e senhas
- ✅ Arquivos de backup
- ✅ Configurações locais
- ✅ Cache e logs

## 📁 **Estrutura Final no GitHub**

Seu repositório terá:

```
sistema-clientes-meta-ads/
├── 📄 README.md                     # Documentação principal
├── 📝 .gitignore                    # Arquivos ignorados
├── 🏠 index.html                    # Página principal
├── 🎨 style.css                     # Estilos
├── ⚙️ script.js                     # Lógica principal
├── 📊 dados-exemplo.js              # Dados de exemplo
├── 🔌 meta-ads-config.js            # Config API (SEM TOKENS)
├── 🔌 meta-ads-integration-fixed.js # Integração
├── 📊 meta-ads-reports.js           # Relatórios
├── 🎨 meta-ads-reports.css          # Estilos relatórios
├── 🔧 teste-conectividade.js        # Testes
├── 🔧 configurar-token.js           # Configuração
├── 🔧 diagnostico-conexao.js        # Diagnósticos
├── 📚 INSTALACAO.md                 # Guia instalação
├── 📚 DOCUMENTACAO-RELATORIOS.md    # Docs relatórios
├── 📚 META-ADS-SETUP.md             # Setup API
└── 🧪 teste-*.js                   # Arquivos de teste
```

## 🎯 **Recursos do GitHub**

### **Issues** - Para bugs e melhorias
- Use templates para reportar problemas
- Labels para organizar

### **Wiki** - Documentação extra
- Tutoriais avançados
- Exemplos de uso
- FAQ

### **Releases** - Versões
- Marque versões importantes
- Changelog detalhado
- Downloads específicos

## 🌟 **Dicas Extras**

### **Commits Organizados**
```powershell
# Exemplos de commits bem formatados:
git commit -m "✨ Add: Nova funcionalidade de relatórios"
git commit -m "🐛 Fix: Correção no filtro de período"
git commit -m "📚 Docs: Atualização do README"
git commit -m "🎨 Style: Melhoria na interface dark"
git commit -m "🔧 Config: Nova configuração de API"
```

### **Branching Strategy**
```powershell
# Para novas funcionalidades:
git checkout -b feature/nova-funcionalidade
git commit -m "✨ Nova funcionalidade"
git checkout main
git merge feature/nova-funcionalidade

# Para correções:
git checkout -b fix/correcao-bug
git commit -m "🐛 Correção do bug"
git checkout main
git merge fix/correcao-bug
```

### **Colaboração**
```powershell
# Manter atualizado:
git pull origin main

# Enviar mudanças:
git add .
git commit -m "📝 Sua mensagem"
git push origin main
```

## ✅ **Checklist Final**

- [ ] Tokens removidos dos arquivos
- [ ] Git inicializado
- [ ] Repositório criado no GitHub
- [ ] Remote origin configurado
- [ ] Primeiro push realizado
- [ ] README.md visível no GitHub
- [ ] .gitignore funcionando

---

**🎉 Pronto! Seu projeto está no GitHub!**

Compartilhe o link: `https://github.com/SEU_USUARIO/sistema-clientes-meta-ads`
