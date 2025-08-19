# 🔍 GUIA COMPLETO - DIAGNÓSTICO DE VALORES INCORRETOS

## 🚨 PROBLEMA IDENTIFICADO
**API retorna R$ 30, mas Meta Ads Manager mostra R$ 100+**

## 🎯 TESTES PARA EXECUTAR AGORA

### 1. 🔥 TESTE INTENSIVO (PRINCIPAL):
```javascript
testeValoresIntensivo()
```
**O que faz**: Testa 7 abordagens diferentes para identificar a causa

### 2. 🔗 URLS PARA GRAPH API EXPLORER:
```javascript
gerarUrlGraphExplorer()
```
**O que faz**: Gera URLs para testar diretamente no Facebook sem seu código

### 3. 📊 TESTE DA CONTA ESPECÍFICA:
```javascript
testarContaEspecifica()
```
**O que faz**: Foco na conta act_2848430981963672

## 📋 O QUE O TESTE INTENSIVO VERIFICA

### 1️⃣ Diferentes Versões da API
- v17.0, v18.0, v19.0
- Identifica se versão específica retorna valores diferentes

### 2️⃣ Diferentes Níveis de Agregação  
- account (conta toda)
- campaign (por campanha)
- adset (por conjunto)
- ad (por anúncio)

### 3️⃣ Períodos Customizados
- Compara date_preset vs time_range
- Usa datas exatas em vez de presets

### 4️⃣ Breakdowns e Moedas
- Por país, plataforma
- Verifica conversão de moeda

### 5️⃣ Verificação de Fuso Horário
- Compara fuso da conta vs local
- **CAUSA COMUM**: API usa UTC, Manager usa fuso local

### 6️⃣ Todos os Campos Disponíveis
- Busca campos que podem estar sendo omitidos

### 7️⃣ Activity Stream
- Verifica atividades recentes na conta

## 🔗 TESTE DIRETO NO FACEBOOK

Execute `gerarUrlGraphExplorer()` e use as URLs geradas para:

1. **Acesse**: https://developers.facebook.com/tools/explorer/
2. **Cole** as URLs geradas
3. **Adicione** seu token
4. **Compare** resultados diretos

## ⚠️ PRINCIPAIS SUSPEITAS

### 🕐 1. FUSO HORÁRIO (Mais Provável)
- API: UTC
- Manager: Fuso local (Brasil)
- **Diferença**: 3h pode mudar o período de "últimos 30 dias"

### 💾 2. CACHE DA API
- API tem delay de 15-30 minutos
- Manager pode mostrar dados mais recentes

### 🎛️ 3. FILTROS NO MANAGER
- Manager pode ter filtros aplicados
- API não considera esses filtros

### 💱 4. CONVERSÃO DE MOEDA
- API converte em tempo real
- Manager pode usar taxa fixa

## 🚀 PRÓXIMOS PASSOS

1. **Execute**: `testeValoresIntensivo()`
2. **Execute**: `gerarUrlGraphExplorer()`
3. **Teste** as URLs no Graph API Explorer
4. **Compare** todos os resultados
5. **Informe** quais valores você encontrou

## 📞 SE PERSISTIR

Se após todos os testes os valores ainda estiverem diferentes:

1. **Aguarde 30 minutos** (cache da API)
2. **Verifique filtros** no Meta Ads Manager
3. **Compare período exato** (data/hora de início e fim)
4. **Contate suporte Meta** com evidências dos testes

---

Execute os testes e me informe os resultados! 🎯
