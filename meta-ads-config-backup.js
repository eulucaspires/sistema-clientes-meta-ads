/**
 * Configuração da Meta Ads API
 *
 * Este arquivo contém todas as configurações necessárias para
 * integrar com a Meta Ads API (Facebook Ads API)
 */

class MetaAdsAPI {
  constructor() {
    // Configurações da API - CREDENCIAIS CONFIGURADAS
    this.config = {
      // Access Token do Meta for Developers (token estendido)
      accessToken: "EAAK5FO9YdTgBPKoyVGrCUyyCGqDrNrq5aMPljJDL7DcsRS6MZA4qxSF8ixwQtG3Yr6wmSojLWIUhknTZAJR54JgBFZAvwLI2x504pw6W7EOiDlhggZA0CfxNDnvIFZC1JFnX76r64fFoY3p6ue2cquNo9nAqKsZAk4M7tA9JUWqf3TIvzs8wQ13gZB4p1nVdpPRfNVZB0AJWwawA",

      // App ID da sua aplicação no Meta for Developers
      appId: "766449519457592",

      // App Secret (mantenha seguro!)
      appSecret: "39cdae01473beadc44fadf2181d73d9c",

      // Versão da API do Facebook
      apiVersion: "v18.0",

      // URL base da API
      baseUrl: "https://graph.facebook.com",
    };

    // URLs dos endpoints principais
    this.endpoints = {
      me: `${this.config.baseUrl}/${this.config.apiVersion}/me`,
      adAccounts: `${this.config.baseUrl}/${this.config.apiVersion}/me/adaccounts`,
      campaigns: (adAccountId) =>
        `${this.config.baseUrl}/${this.config.apiVersion}/${adAccountId}/campaigns`,
      adSets: (adAccountId) =>
        `${this.config.baseUrl}/${this.config.apiVersion}/${adAccountId}/adsets`,
      ads: (adAccountId) =>
        `${this.config.baseUrl}/${this.config.apiVersion}/${adAccountId}/ads`,
      insights: (objectId) =>
        `${this.config.baseUrl}/${this.config.apiVersion}/${objectId}/insights`,
    };

    this.init();
  }

  /**
   * Inicializa a integração com Meta Ads
   */
  init() {
    console.log("🚀 Meta Ads API inicializada");

    // Verificar se as credenciais estão configuradas
    if (this.config.accessToken === "SEU_ACCESS_TOKEN_AQUI") {
      console.warn(
        "⚠️ Configure suas credenciais da Meta Ads API no arquivo meta-ads-config.js"
      );
      this.showConfigurationModal();
    }
  }

  /**
   * Faz uma requisição autenticada para a API do Meta Ads
   */
  async makeRequest(url, options = {}) {
    try {
      const defaultOptions = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      };

      const requestOptions = { ...defaultOptions, ...options };

      // Adicionar access token à URL
      const separator = url.includes("?") ? "&" : "?";
      const urlWithToken = `${url}${separator}access_token=${this.config.accessToken}`;

      console.log(`📡 Fazendo requisição: ${urlWithToken}`);

      const response = await fetch(urlWithToken, requestOptions);
      const data = await response.json();

      // Verificar se há erro na resposta JSON
      if (data.error) {
        console.error('❌ Erro na API Meta Ads:', data.error);
        
        // Tratamento específico para diferentes tipos de erro
        if (data.error.code === 190) {
          console.error('🔑 Token de acesso inválido ou expirado');
          throw new Error(`Token inválido: ${data.error.message}`);
        } else if (data.error.code === 400) {
          console.error('📝 Requisição mal formada ou parâmetros inválidos');
          throw new Error(`Requisição inválida: ${data.error.message}`);
        } else if (data.error.code === 10) {
          console.error('🚫 Sem permissão para acessar este recurso');
          throw new Error(`Sem permissão: ${data.error.message}`);
        }
        
        throw new Error(`Erro na API: ${data.error.code} - ${data.error.message}`);
      }

      // Verificar se a resposta HTTP não é OK
      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
      }

      console.log('✅ Requisição bem-sucedida');
      return data;
    } catch (error) {
      console.error("❌ Erro na requisição Meta Ads API:", error);
      
      // Se for erro de token, não tentar mais requisições
      if (error.message.includes('Token inválido')) {
        console.error('🛑 Parando execução devido a token inválido');
      }
      
      throw error;
    }
  }

  /**
   * Obtém informações básicas do usuário
   */
  async getUserInfo() {
    try {
      const userInfo = await this.makeRequest(
        `${this.endpoints.me}?fields=id,name,email`
      );
      console.log("ℹ️ Informações do usuário:", userInfo);
      return userInfo;
    } catch (error) {
      console.error("Erro ao obter informações do usuário:", error);
      return null;
    }
  }

  /**
   * Obtém todas as contas de anúncios
   */
  async getAdAccounts() {
    try {
      const response = await this.makeRequest(
        `${this.endpoints.adAccounts}?fields=id,name,account_status,balance,currency,timezone_name`
      );
      console.log("📊 Contas de anúncios:", response.data);
      return response.data || [];
    } catch (error) {
      console.error("Erro ao obter contas de anúncios:", error);
      return [];
    }
  }

  /**
   * Obtém informações da conta de anúncios (incluindo gasto atual)
   */
  async getAccountBalance(adAccountId) {
    try {
      console.log(`💰 Buscando dados da conta: ${adAccountId}`);
      
      const response = await this.makeRequest(
        `${this.config.baseUrl}/${this.config.apiVersion}/${adAccountId}?fields=name,account_status,balance,spend_cap,amount_spent,currency,account_id`
      );
      
      console.log('📊 Dados da conta recebidos:', response);
      
      // Meta Ads não fornece "saldo" real da conta - apenas gastos e limites
      // O campo "balance" geralmente não está disponível para contas de anúncios
      return {
        name: response.name,
        account_id: response.account_id,
        status: response.account_status,
        // Não há saldo real - apenas informações de gasto
        balance: null, // Sempre null pois Meta não fornece saldo da conta
        spendCap: response.spend_cap ? parseFloat(response.spend_cap) / 100 : null,
        amountSpent: response.amount_spent ? parseFloat(response.amount_spent) / 100 : 0,
        currency: response.currency || 'BRL',
        // Campos calculados
        spendCapFormatted: response.spend_cap ? `R$ ${(parseFloat(response.spend_cap) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : 'Sem limite',
        amountSpentFormatted: `R$ ${(response.amount_spent ? parseFloat(response.amount_spent) / 100 : 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
        availableSpend: response.spend_cap ? (parseFloat(response.spend_cap) / 100) - (response.amount_spent ? parseFloat(response.amount_spent) / 100 : 0) : null
      };
    } catch (error) {
      console.error("❌ Erro ao obter dados da conta:", error);
      return null;
    }
  }

  /**
   * Obtém insights de campanhas com período customizado
   */
  async getCampaignInsightsCustomPeriod(adAccountId, startDate, endDate) {
    try {
      console.log(`🔍 Buscando insights customizado para conta: ${adAccountId}`);
      console.log(`📅 Período: ${startDate} até ${endDate}`);
      
      // Primeiro, buscar todas as campanhas da conta
      const campaigns = await this.getCampaigns(adAccountId);
      if (!campaigns || campaigns.length === 0) {
        console.log('⚠️ Nenhuma campanha encontrada para a conta');
        return [];
      }
      
      const insightsResults = [];
      
      // Campos específicos que queremos buscar
      const fields = [
        'spend',
        'impressions', 
        'clicks',
        'reach',
        'ctr',
        'cpm',
        'cpc',
        'actions',
        'cost_per_action_type',
        'video_plays',
        'video_p25_watched_actions',
        'video_p50_watched_actions',
        'video_p75_watched_actions',
        'video_p100_watched_actions',
        'date_start',
        'date_stop'
      ];
      
      // Buscar insights para cada campanha no período específico
      for (const campaign of campaigns) {
        try {
          console.log(`📊 Processando campanha: ${campaign.name}`);
          
          const response = await this.makeRequest(
            `${this.config.baseUrl}/${this.config.apiVersion}/${campaign.id}/insights?fields=${fields.join(",")}&time_range={'since':'${startDate}','until':'${endDate}'}&level=campaign`
          );
          
          if (response.data && response.data.length > 0) {
            const insights = response.data[0];
            
            // Adicionar informações da campanha
            insights.campaign_id = campaign.id;
            insights.campaign_name = campaign.name;
            insights.campaign_objective = campaign.objective;
            insights.campaign_status = campaign.status;
            
            // Processar funil específico por tipo de campanha
            const processedInsights = this.processarFunilPorTipo(insights);
            
            insightsResults.push(processedInsights);
            
            console.log(`✅ Insights processados para: ${campaign.name}`);
          } else {
            console.log(`⚠️ Sem dados para campanha: ${campaign.name}`);
          }
          
        } catch (error) {
          console.error(`❌ Erro ao buscar insights para campanha ${campaign.name}:`, error);
        }
      }
      
      return insightsResults;
      
    } catch (error) {
      console.error("❌ Erro ao obter insights customizados:", error);
      return [];
    }
  }
  
  /**
   * Obtém insights de campanhas com preset de período
   */
  async getCampaignInsightsByPreset(adAccountId, datePreset) {
    try {
      console.log(`🔍 Buscando insights para conta: ${adAccountId}`);
      console.log(`📅 Período preset: ${datePreset}`);
      
      // Primeiro, buscar todas as campanhas da conta
      const campaigns = await this.getCampaigns(adAccountId);
      if (!campaigns || campaigns.length === 0) {
        console.log('⚠️ Nenhuma campanha encontrada para a conta');
        return [];
      }
      
      const insightsResults = [];
      
      // Campos específicos que queremos buscar
      const fields = [
        'spend',
        'impressions', 
        'clicks',
        'reach',
        'ctr',
        'cpm',
        'cpc',
        'actions',
        'cost_per_action_type',
        'video_plays',
        'video_p25_watched_actions',
        'video_p50_watched_actions',
        'video_p75_watched_actions',
        'video_p100_watched_actions',
        'date_start',
        'date_stop'
      ];
      
      // Buscar insights para cada campanha com o preset
      for (const campaign of campaigns) {
        try {
          console.log(`📊 Processando campanha: ${campaign.name}`);
          
          const response = await this.makeRequest(
            `${this.config.baseUrl}/${this.config.apiVersion}/${campaign.id}/insights?fields=${fields.join(",")}&date_preset=${datePreset}&level=campaign`
          );
          
          if (response.data && response.data.length > 0) {
            const insights = response.data[0];
            
            // Adicionar informações da campanha
            insights.campaign_id = campaign.id;
            insights.campaign_name = campaign.name;
            insights.campaign_objective = campaign.objective;
            insights.campaign_status = campaign.status;
            insights.date_preset_used = datePreset;
            
            // Processar funil específico por tipo de campanha
            const processedInsights = this.processarFunilPorTipo(insights);
            
            insightsResults.push(processedInsights);
            
            console.log(`✅ Insights processados para: ${campaign.name}`);
          } else {
            console.log(`⚠️ Sem dados para campanha: ${campaign.name} no período ${datePreset}`);
          }
          
        } catch (error) {
          console.error(`❌ Erro ao buscar insights para campanha ${campaign.name}:`, error);
        }
      }
      
      return insightsResults;
      
    } catch (error) {
      console.error("❌ Erro ao obter insights por preset:", error);
      return [];
    }
  }
    try {
      // Primeiro, obter informações básicas da campanha
      const campaignInfo = await this.makeRequest(
        `${this.config.baseUrl}/${this.config.apiVersion}/${campaignId}?fields=name,objective,status,created_time,updated_time`
      );

      if (!campaignInfo || !campaignInfo.name) {
        console.log(`⚠️ Não foi possível obter informações da campanha ${campaignId}`);
        return null;
      }

      console.log(`🔍 Buscando insights customizado para: ${campaignInfo.name}`);
      console.log(`📅 Período: ${startDate} até ${endDate}`);

      const campaignName = campaignInfo.name.toUpperCase();
      
      // Identificar tipo de campanha
      const tipoMensagens = ['MENSAGENS', 'DIRECT', 'WHATSAPP'].some(palavra => 
        campaignName.includes(palavra)
      );
      
      const tipoCaptacao = ['CAPT', 'SEGUIDORES', 'SEGUI'].some(palavra => 
        campaignName.includes(palavra)
      );

      // Fields básicos que funcionam
      const fields = [
        'spend',
        'clicks', 
        'cpc',
        'reach',
        'impressions',
        'ctr',
        'actions',
        'cost_per_action_type'
      ];

      console.log(`📊 Tipo: ${tipoMensagens ? 'MENSAGENS/WHATSAPP' : tipoCaptacao ? 'CAPTAÇÃO SEGUIDORES' : 'PADRÃO'}`);

      const response = await this.makeRequest(
        `${this.config.baseUrl}/${this.config.apiVersion}/${campaignId}/insights?fields=${fields.join(",")}&time_range[since]=${startDate}&time_range[until]=${endDate}&level=campaign`
      );

      if (response.data && response.data.length > 0) {
        const insights = response.data[0];
        
        // Adicionar informações da campanha
        insights.campaign_name = campaignInfo.name;
        insights.campaign_objective = campaignInfo.objective;
        insights.campaign_status = campaignInfo.status;
        insights.campaign_type = tipoMensagens ? 'MENSAGENS' : tipoCaptacao ? 'CAPTAÇÃO' : 'PADRÃO';
        insights.date_range_used = `${startDate}_to_${endDate}`;

        // Processar dados do funil
        if (tipoMensagens) {
          insights.funil_data = this.processarFunilMensagens(insights);
        } else if (tipoCaptacao) {
          insights.funil_data = this.processarFunilCaptacao(insights);
        }

        console.log('✅ Insights customizado obtido com sucesso');
        return insights;
      } else {
        console.log('📭 Nenhum dado encontrado para o período especificado');
        return null;
      }
    } catch (error) {
      console.error(`❌ Erro ao obter insights customizado da campanha ${campaignId}:`, error);
      return null;
    }
  }

  /**
   * Obtém campanhas de uma conta específica
   */
  async getCampaigns(
    adAccountId,
    fields = "id,name,status,objective,daily_budget,lifetime_budget"
  ) {
    try {
      const response = await this.makeRequest(
        `${this.endpoints.campaigns(adAccountId)}?fields=${fields}`
      );
      return response.data || [];
    } catch (error) {
      console.error("Erro ao obter campanhas:", error);
      return [];
    }
  }

  /**
   * Formata relatório para texto/WhatsApp
   */
  formatarRelatorioTexto(relatorio, nomeCliente = 'Cliente') {
    if (!relatorio) return 'Erro ao gerar relatório.';
    
    const { periodo, conta, resumo } = relatorio;
    
    let texto = `Boa tarde ${nomeCliente}, tudo bem?\n\n`;
    texto += `Passando para deixar os dados dos últimos ${periodo.dias} dias (de ${periodo.descricao}).\n\n`;
    
    // Valor total investido
    texto += `VALOR TOTAL INVESTIDO: R$ ${resumo.valorTotalInvestido.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
    
    // Saldo da conta (se disponível)
    if (conta && conta.balance !== undefined) {
      texto += `SALDO ATUAL DA CONTA: R$ ${conta.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n`;
    }
    
    // Campanhas de mensagens
    if (resumo.campanhasMensagens.quantidade > 0) {
      texto += `*CAMPANHA DE MENSAGENS:*\n`;
      texto += `➡ Mensagens: ${resumo.campanhasMensagens.mensagens}\n`;
      texto += `➡ Investimento: R$ ${resumo.campanhasMensagens.investimento.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n`;
      texto += `➡ Alcance: ${resumo.campanhasMensagens.alcance.toLocaleString('pt-BR')}\n`;
      texto += `➡ Cliques no link: ${resumo.campanhasMensagens.cliques.toLocaleString('pt-BR')}\n`;
      texto += `➡ CTR: ${resumo.campanhasMensagens.ctr}%\n\n`;
    }
    
    // Campanhas de captação
    if (resumo.campanhasCaptacao.quantidade > 0) {
      texto += `*CAMPANHA DE CAPTAÇÃO DE SEGUIDORES:*\n`;
      texto += `➡ Valor investido: R$ ${resumo.campanhasCaptacao.investimento.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n`;
      texto += `➡ Alcance: ${resumo.campanhasCaptacao.alcance.toLocaleString('pt-BR')}\n`;
      texto += `➡ Visitas ao perfil do Instagram: ${resumo.campanhasCaptacao.visitasPerfil}\n`;
      texto += `➡ Novos seguidores: ${resumo.campanhasCaptacao.novosSeguidores}\n\n`;
    }
    
    texto += `✅ Dúvidas, estou à disposição!`;
    
    return texto;
  }

  /**
   * Obtém insights detalhados de uma campanha com métricas específicas baseadas no tipo
   */
  async getCampaignInsights(campaignId, dateRange = "last_30_days") {
    try {
      console.log(`🔍 === INICIANDO ANÁLISE DA CAMPANHA ${campaignId} ===`);
      
      // Primeiro, obter informações básicas da campanha
      const campaignInfo = await this.makeRequest(
        `${this.config.baseUrl}/${this.config.apiVersion}/${campaignId}?fields=name,objective,status,created_time,updated_time`
      );

      if (!campaignInfo || !campaignInfo.name) {
        console.log(`⚠️ Não foi possível obter informações da campanha ${campaignId}`);
        return null;
      }

      console.log(`📋 Campanha: ${campaignInfo.name}`);
      console.log(`📊 Status: ${campaignInfo.status}`);
      console.log(`🎯 Objetivo: ${campaignInfo.objective}`);

      const campaignName = campaignInfo.name.toUpperCase();
      
      // Identificar tipo de campanha baseado na nomenclatura
      const tipoMensagens = ['MENSAGENS', 'DIRECT', 'WHATSAPP'].some(palavra => 
        campaignName.includes(palavra)
      );
      
      const tipoCaptacao = ['CAPT', 'SEGUIDORES', 'SEGUI'].some(palavra => 
        campaignName.includes(palavra)
      );

      console.log(`🔍 Nome em maiúsculo: ${campaignName}`);
      console.log(`📱 Tipo Mensagens detectado: ${tipoMensagens}`);
      console.log(`👥 Tipo Captação detectado: ${tipoCaptacao}`);

      let fields = [];

      if (tipoMensagens) {
        // Métricas para campanhas de mensagens/WhatsApp (apenas fields básicos válidos)
        fields = [
          'spend',                    // Valor usado
          'clicks',                   // Cliques
          'cpc',                      // CPC
          'reach',                    // Alcance
          'impressions',              // Impressões
          'actions',                  // Ações (para conversas iniciadas)
          'cost_per_action_type'      // Custo por ação
        ];
      } else if (tipoCaptacao) {
        // Métricas para campanhas de captação de seguidores
        fields = [
          'spend',                    // Valor usado
          'clicks',                   // Cliques
          'cpc',                      // CPC
          'reach',                    // Alcance
          'impressions',              // Impressões
          'actions',                  // Ações (para visitas ao perfil)
          'cost_per_action_type'      // Custo por ação
        ];
      } else {
        // Métricas padrão para outras campanhas (apenas fields básicos)
        fields = [
          'spend',
          'impressions',
          'clicks',
          'reach',
          'cpc',
          'ctr'
        ];
      }

      console.log(`📊 Tipo identificado: ${tipoMensagens ? 'MENSAGENS/WHATSAPP' : tipoCaptacao ? 'CAPTAÇÃO SEGUIDORES' : 'PADRÃO'}`);
      console.log(`🎯 Campos a buscar: ${fields.join(', ')}`);

      // Tentar múltiplos períodos para garantir dados (apenas presets VÁLIDOS testados)
      const dateRanges = [
        'today',          // hoje
        'yesterday',      // ontem  
        'this_month',     // este mês
        'last_month'      // mês passado
      ];
      
      for (const range of dateRanges) {
        try {
          console.log(`⏰ Testando período: ${range}`);
          
          const response = await this.makeRequest(
            `${this.config.baseUrl}/${this.config.apiVersion}/${campaignId}/insights?fields=${fields.join(",")}&date_preset=${range}&level=campaign`
          );

          if (response.data && response.data.length > 0) {
            const insights = response.data[0];
            
            console.log(`✅ Dados encontrados para período ${range}:`);
            console.log(`  💰 Spend: ${insights.spend || '0'}`);
            console.log(`  👁️ Impressions: ${insights.impressions || '0'}`);
            console.log(`  🖱️ Clicks: ${insights.clicks || '0'}`);
            console.log(`  👥 Reach: ${insights.reach || '0'}`);
            
            // Verificar se há dados significativos
            const hasSignificantData = parseFloat(insights.spend || 0) > 0 || 
                                     parseInt(insights.impressions || 0) > 0 || 
                                     parseInt(insights.clicks || 0) > 0;
            
            if (hasSignificantData) {
              console.log(`🎉 Dados significativos encontrados no período: ${range}`);
              
              // Adicionar informações da campanha aos insights
              insights.campaign_name = campaignInfo.name;
              insights.campaign_objective = campaignInfo.objective;
              insights.campaign_status = campaignInfo.status;
              insights.campaign_type = tipoMensagens ? 'MENSAGENS' : tipoCaptacao ? 'CAPTAÇÃO' : 'PADRÃO';
              insights.date_range_used = range;

              // Debug das actions se existirem
              if (insights.actions) {
                console.log('🔍 Actions encontradas:');
                insights.actions.forEach(action => {
                  console.log(`  - ${action.action_type}: ${action.value}`);
                });
              }

              if (insights.cost_per_action_type) {
                console.log('💰 Custos por ação encontrados:');
                insights.cost_per_action_type.forEach(cost => {
                  console.log(`  - ${cost.action_type}: R$ ${cost.value}`);
                });
              }

              // Processar métricas específicas do funil
              if (tipoMensagens) {
                insights.funil_data = this.processarFunilMensagens(insights);
              } else if (tipoCaptacao) {
                insights.funil_data = this.processarFunilCaptacao(insights);
              }

              console.log('✅ Insights processados com sucesso');
              return insights;
            } else {
              console.log(`⚠️ Dados encontrados mas sem valores significativos no período ${range}`);
            }
          } else {
            console.log(`  📭 Sem dados para ${range}`);
          }
        } catch (rangeError) {
          console.warn(`❌ Erro com período ${range}:`, rangeError.message);
          continue;
        }
      }

      console.log('⚠️ Nenhum insight com dados significativos encontrado em nenhum período');
      
      // Retornar estrutura básica mesmo sem dados
      return {
        campaign_name: campaignInfo.name,
        campaign_objective: campaignInfo.objective,
        campaign_status: campaignInfo.status,
        campaign_type: tipoMensagens ? 'MENSAGENS' : tipoCaptacao ? 'CAPTAÇÃO' : 'PADRÃO',
        spend: '0',
        impressions: '0',
        clicks: '0',
        reach: '0',
        date_range_used: 'no_data_found',
        funil_data: null
      };
      
    } catch (error) {
      console.error(`❌ Erro ao obter insights da campanha ${campaignId}:`, error);
      return null;
    }
  }

  /**
   * Processa dados do funil para campanhas de mensagens/WhatsApp
   */
  processarFunilMensagens(insights) {
    const spend = parseFloat(insights.spend || 0);
    const alcance = parseInt(insights.reach || 0);
    const cliques = parseInt(insights.link_clicks || insights.clicks || 0);
    const cpc = parseFloat(insights.cpc || 0);

    // Buscar conversas iniciadas nas actions
    let conversas = 0;
    let custoConversa = 0;
    
    if (insights.actions) {
      insights.actions.forEach(action => {
        if (action.action_type === 'onsite_conversion.messaging_conversation_started_7d' || 
            action.action_type === 'messaging_conversation_started_7d') {
          conversas += parseInt(action.value || 0);
        }
      });
    }

    if (insights.cost_per_action_type) {
      insights.cost_per_action_type.forEach(cost => {
        if (cost.action_type === 'onsite_conversion.messaging_conversation_started_7d' || 
            cost.action_type === 'messaging_conversation_started_7d') {
          custoConversa = parseFloat(cost.value || 0);
        }
      });
    }

    return {
      tipo: 'MENSAGENS/WHATSAPP',
      funil: {
        '1_alcance': {
          valor: alcance,
          label: 'Pessoas Alcançadas',
          percentual: 100
        },
        '2_cliques': {
          valor: cliques,
          label: 'Cliques no Link',
          percentual: alcance > 0 ? ((cliques / alcance) * 100).toFixed(2) : 0
        },
        '3_conversas': {
          valor: conversas,
          label: 'Conversas Iniciadas',
          percentual: cliques > 0 ? ((conversas / cliques) * 100).toFixed(2) : 0
        }
      },
      metricas: {
        valor_gasto: `R$ ${spend.toFixed(2)}`,
        conversas_iniciadas: conversas,
        custo_por_conversa: custoConversa > 0 ? `R$ ${custoConversa.toFixed(2)}` : 'R$ 0,00',
        cpc: `R$ ${cpc.toFixed(2)}`,
        cliques_link: cliques,
        alcance: alcance.toLocaleString('pt-BR')
      }
    };
  }

  /**
   * Processa dados do funil para campanhas de captação de seguidores
   */
  processarFunilCaptacao(insights) {
    const spend = parseFloat(insights.spend || 0);
    const alcance = parseInt(insights.reach || 0);
    const cliques = parseInt(insights.link_clicks || insights.clicks || 0);
    const cpc = parseFloat(insights.cpc || 0);

    // Buscar visitas ao perfil nas actions
    let visitasPerfil = 0;
    let custoVisita = 0;
    
    if (insights.actions) {
      insights.actions.forEach(action => {
        if (action.action_type === 'offsite_conversion.fb_pixel_view_content' ||
            action.action_type === 'link_click' ||
            action.action_type === 'landing_page_view') {
          visitasPerfil += parseInt(action.value || 0);
        }
      });
    }

    if (insights.cost_per_action_type) {
      insights.cost_per_action_type.forEach(cost => {
        if (cost.action_type === 'offsite_conversion.fb_pixel_view_content' ||
            cost.action_type === 'link_click' ||
            cost.action_type === 'landing_page_view') {
          custoVisita = parseFloat(cost.value || 0);
        }
      });
    }

    return {
      tipo: 'CAPTAÇÃO SEGUIDORES',
      funil: {
        '1_alcance': {
          valor: alcance,
          label: 'Pessoas Alcançadas',
          percentual: 100
        },
        '2_cliques': {
          valor: cliques,
          label: 'Cliques no Link',
          percentual: alcance > 0 ? ((cliques / alcance) * 100).toFixed(2) : 0
        },
        '3_visitas': {
          valor: visitasPerfil,
          label: 'Visitas ao Perfil',
          percentual: cliques > 0 ? ((visitasPerfil / cliques) * 100).toFixed(2) : 0
        }
      },
      metricas: {
        valor_gasto: `R$ ${spend.toFixed(2)}`,
        visitas_perfil: visitasPerfil,
        custo_por_visita: custoVisita > 0 ? `R$ ${custoVisita.toFixed(2)}` : 'R$ 0,00',
        cpc: `R$ ${cpc.toFixed(2)}`,
        cliques_link: cliques,
        alcance: alcance.toLocaleString('pt-BR')
      }
    };
  }

  /**
   * Obtém insights agregados de uma conta com logs detalhados
   */
  async getAccountInsights(adAccountId, dateRange = "last_30_days") {
    try {
      const fields = [
        "impressions",
        "clicks", 
        "spend",
        "reach",
        "cpm",
        "cpc",
        "ctr",
        "conversions"
      ].join(",");

      const url = `${this.config.baseUrl}/${this.config.apiVersion}/${adAccountId}/insights?fields=${fields}&date_preset=${dateRange}&level=account`;
      
      console.log(`🔍 Buscando insights para ${adAccountId} (${dateRange})`);
      console.log(`📡 URL: ${url}`);

      const response = await this.makeRequest(url);

      console.log('📊 Resposta da API (insights):', response);

      if (response.data && response.data.length > 0) {
        const insights = response.data[0];
        console.log('💰 Dados processados:', {
          spend: insights.spend,
          impressions: insights.impressions,
          clicks: insights.clicks,
          ctr: insights.ctr
        });
        return insights;
      }

      console.log('ℹ️ Nenhum insight disponível para este período');
      return null;
    } catch (error) {
      console.error("❌ Erro ao obter insights da conta:", error);
      return null;
    }
  }

  /**
   * Obtém o saldo atual de uma conta de anúncios
   */
  async getAccountBalance(adAccountId) {
    try {
      const response = await this.makeRequest(
        `${this.config.baseUrl}/${this.config.apiVersion}/${adAccountId}?fields=balance,currency`
      );

      if (response.balance) {
        return {
          balance: parseFloat(response.balance) / 100, // Balance vem em centavos
          currency: response.currency,
        };
      }

      return null;
    } catch (error) {
      console.error("Erro ao obter saldo da conta:", error);
      return null;
    }
  }

  /**
   * Cria uma nova campanha
   */
  async createCampaign(adAccountId, campaignData) {
    try {
      const response = await this.makeRequest(
        this.endpoints.campaigns(adAccountId),
        {
          method: "POST",
          body: JSON.stringify(campaignData),
        }
      );

      console.log("✅ Campanha criada:", response);
      return response;
    } catch (error) {
      console.error("Erro ao criar campanha:", error);
      throw error;
    }
  }

  /**
   * Atualiza uma campanha existente
   */
  async updateCampaign(campaignId, updateData) {
    try {
      const response = await this.makeRequest(
        `${this.config.baseUrl}/${this.config.apiVersion}/${campaignId}`,
        {
          method: "POST",
          body: JSON.stringify(updateData),
        }
      );

      console.log("✅ Campanha atualizada:", response);
      return response;
    } catch (error) {
      console.error("Erro ao atualizar campanha:", error);
      throw error;
    }
  }

  /**
   * Obtém dados consolidados para um cliente
   */
  async getClientData(adAccountId) {
    try {
      const [adAccount, campaigns, accountInsights] = await Promise.all([
        this.getAccountBalance(adAccountId),
        this.getCampaigns(adAccountId),
        this.getAccountInsights(adAccountId, "last_30_days")
      ]);

      // Buscar insights de todas as campanhas
      const campaignsWithInsights = await Promise.all(
        campaigns.map(async (campaign) => {
          const insights = await this.getCampaignInsights(campaign.id, "last_30_days");
          return {
            ...campaign,
            insights,
          };
        })
      );

      return {
        account: adAccount,
        campaigns: campaignsWithInsights,
        accountInsights: accountInsights, // Insights da conta inteira
        summary: this.calculateSummary(campaignsWithInsights, accountInsights),
      };
    } catch (error) {
      console.error("Erro ao obter dados do cliente:", error);
      return null;
    }
  }

  /**
   * Calcula resumo dos dados de campanha
   */
  calculateSummary(campaigns, accountInsights = null) {
    const summary = {
      totalSpend: 0,
      totalImpressions: 0,
      totalClicks: 0,
      totalConversions: 0,
      avgCTR: 0,
      avgCPC: 0,
    };

    // Se temos insights da conta, usar esses dados (mais precisos)
    if (accountInsights) {
      summary.totalSpend = parseFloat(accountInsights.spend || 0);
      summary.totalImpressions = parseInt(accountInsights.impressions || 0);
      summary.totalClicks = parseInt(accountInsights.clicks || 0);
      summary.totalConversions = parseInt(accountInsights.conversions || 0);
      
      if (summary.totalImpressions > 0) {
        summary.avgCTR = ((summary.totalClicks / summary.totalImpressions) * 100).toFixed(2);
      }
      if (summary.totalClicks > 0) {
        summary.avgCPC = (summary.totalSpend / summary.totalClicks).toFixed(2);
      }
    } else {
      // Fallback: somar dados das campanhas
      let validCampaigns = 0;

      campaigns.forEach((campaign) => {
        if (campaign.insights) {
          const insights = campaign.insights;
          summary.totalSpend += parseFloat(insights.spend || 0);
          summary.totalImpressions += parseInt(insights.impressions || 0);
          summary.totalClicks += parseInt(insights.clicks || 0);
          summary.totalConversions += parseInt(insights.conversions || 0);
          validCampaigns++;
        }
      });

      if (validCampaigns > 0 && summary.totalImpressions > 0) {
        summary.avgCTR = ((summary.totalClicks / summary.totalImpressions) * 100).toFixed(2);
        summary.avgCPC = summary.totalClicks > 0 ? (summary.totalSpend / summary.totalClicks).toFixed(2) : 0;
      }
    }

    return summary;
  }

  /**
   * Exibe modal de configuração
   */
  showConfigurationModal() {
    const modalHTML = `
            <div id="meta-ads-config-modal" class="modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>🔧 Configurar Meta Ads API</h2>
                        <button type="button" class="modal-close" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="config-steps">
                            <h3>📋 Passos para configurar:</h3>
                            <ol>
                                <li>Acesse <a href="https://developers.facebook.com/" target="_blank">Facebook for Developers</a></li>
                                <li>Crie uma nova aplicação ou use uma existente</li>
                                <li>Adicione o produto "Marketing API"</li>
                                <li>Gere um Access Token com as permissões necessárias</li>
                                <li>Configure as credenciais no arquivo <code>meta-ads-config.js</code></li>
                            </ol>
                            
                            <h3>🔑 Permissões necessárias:</h3>
                            <ul>
                                <li><code>ads_read</code> - Ler dados de anúncios</li>
                                <li><code>ads_management</code> - Gerenciar campanhas</li>
                                <li><code>business_management</code> - Gerenciar contas comerciais</li>
                            </ul>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').style.display='none'">
                            Fechar
                        </button>
                        <a href="https://developers.facebook.com/docs/marketing-api/get-started" target="_blank" class="btn btn-primary">
                            📖 Ver Documentação
                        </a>
                    </div>
                </div>
            </div>
        `;

    // Adicionar modal ao DOM se não existir
    if (!document.getElementById("meta-ads-config-modal")) {
      document.body.insertAdjacentHTML("beforeend", modalHTML);
    }

    // Exibir modal
    document.getElementById("meta-ads-config-modal").style.display = "block";
  }
}

// Instanciar a API
window.metaAdsAPI = new MetaAdsAPI();
