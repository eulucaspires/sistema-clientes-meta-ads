/**
 * Dados de Exemplo para o Sistema de Controle de Clientes
 * 
 * Execute este código no console do navegador (F12) para adicionar
 * alguns clientes de exemplo ao sistema:
 * 
 * 1. Abra o navegador no sistema
 * 2. Pressione F12 para abrir as ferramentas de desenvolvedor
 * 3. Vá na aba "Console"
 * 4. Cole e execute o código abaixo
 */

// Dados de exemplo para demonstração
const exemploClientes = [
    {
        id: "1701234567890",
        name: "Tech Solutions Ltda",
        niches: ["Tecnologia", "Consultoria", "E-commerce"],
        monthlyBudget: 15000.00,
        metaBalance: 3500.00,
        googleBalance: 4200.00,
        paymentMethod: "PIX",
        manager: "Lucas",
        lastRecharge: "2025-08-10",
        balanceChecked: true,
        comments: [
            {
                id: "1701234567891",
                text: "Cliente muito satisfeito com os resultados. ROI acima de 300% nos últimos 3 meses.",
                date: "2025-08-15T09:30:00.000Z"
            },
            {
                id: "1701234567892",
                text: "Reunião agendada para quarta-feira às 14h para revisar estratégia Q4.",
                date: "2025-08-14T16:45:00.000Z"
            }
        ],
        createdAt: "2025-07-01T10:00:00.000Z"
    },
    {
        id: "1701234567893",
        name: "Bella Vita Estética",
        niches: ["Saúde & Bem-estar", "Moda & Beleza"],
        monthlyBudget: 8500.00,
        metaBalance: 2100.00,
        googleBalance: 1800.00,
        paymentMethod: "Cartão de Crédito",
        manager: "Jhonay",
        lastRecharge: "2025-08-12",
        balanceChecked: false,
        comments: [
            {
                id: "1701234567894",
                text: "Campanha de lançamento do novo tratamento facial está performando muito bem.",
                date: "2025-08-13T11:15:00.000Z"
            }
        ],
        createdAt: "2025-07-15T14:30:00.000Z"
    },
    {
        id: "1701234567895",
        name: "Fitness Pro Academia",
        niches: ["Fitness", "Saúde & Bem-estar"],
        monthlyBudget: 6000.00,
        metaBalance: 1500.00,
        googleBalance: 1200.00,
        paymentMethod: "Boleto",
        manager: "Gabriel",
        lastRecharge: "2025-08-08",
        balanceChecked: true,
        comments: [
            {
                id: "1701234567896",
                text: "Aumento de 45% nas matrículas desde o início da campanha digital.",
                date: "2025-08-12T08:20:00.000Z"
            },
            {
                id: "1701234567897",
                text: "Cliente solicitou foco em campanha para público feminino 25-35 anos.",
                date: "2025-08-10T15:00:00.000Z"
            }
        ],
        createdAt: "2025-06-20T09:45:00.000Z"
    },
    {
        id: "1701234567898",
        name: "Sabores da Terra Restaurante",
        niches: ["Alimentação"],
        monthlyBudget: 4500.00,
        metaBalance: 800.00,
        googleBalance: 1100.00,
        paymentMethod: "PIX",
        manager: "Caio",
        lastRecharge: "2025-08-11",
        balanceChecked: false,
        comments: [
            {
                id: "1701234567899",
                text: "Delivery cresceu 60% com as campanhas no Meta. Cliente muito satisfeito.",
                date: "2025-08-11T19:30:00.000Z"
            }
        ],
        createdAt: "2025-08-01T12:00:00.000Z"
    },
    {
        id: "1701234567900",
        name: "EduTech Cursos Online",
        niches: ["Educação", "Tecnologia"],
        monthlyBudget: 12000.00,
        metaBalance: 2800.00,
        googleBalance: 3500.00,
        paymentMethod: "Cartão de Crédito",
        manager: "Thiago",
        lastRecharge: "2025-08-14",
        balanceChecked: true,
        comments: [
            {
                id: "1701234567901",
                text: "Lançamento do curso de Python está superando expectativas. Vendas 200% acima da meta.",
                date: "2025-08-14T10:45:00.000Z"
            },
            {
                id: "1701234567902",
                text: "Planejando campanha para Black Friday. Reunião marcada para segunda-feira.",
                date: "2025-08-13T14:20:00.000Z"
            }
        ],
        createdAt: "2025-05-10T16:30:00.000Z"
    },
    {
        id: "1701234567903",
        name: "Casa Moderna Decorações",
        niches: ["Casa & Decoração", "E-commerce"],
        monthlyBudget: 7800.00,
        metaBalance: 1900.00,
        googleBalance: 2200.00,
        paymentMethod: "PIX",
        manager: "Lottar",
        lastRecharge: "2025-08-09",
        balanceChecked: false,
        comments: [
            {
                id: "1701234567904",
                text: "Campanha de sala de estar performou muito bem. ROAS de 4.2x.",
                date: "2025-08-12T13:15:00.000Z"
            }
        ],
        createdAt: "2025-07-22T11:20:00.000Z"
    },
    {
        id: "1701234567905",
        name: "PetLove Veterinária",
        niches: ["Pet Shop", "Saúde & Bem-estar"],
        monthlyBudget: 5500.00,
        metaBalance: 1300.00,
        googleBalance: 900.00,
        paymentMethod: "Boleto",
        manager: "Yuri",
        lastRecharge: "2025-08-13",
        balanceChecked: true,
        comments: [
            {
                id: "1701234567906",
                text: "Campanha de vacinação trouxe muitos novos clientes. Agendamentos aumentaram 80%.",
                date: "2025-08-13T16:40:00.000Z"
            },
            {
                id: "1701234567907",
                text: "Cliente quer expandir para serviços de pet shop. Discutir na próxima reunião.",
                date: "2025-08-11T09:10:00.000Z"
            }
        ],
        createdAt: "2025-06-05T14:15:00.000Z"
    },
    {
        id: "1701234567908",
        name: "Advocacia Silva & Associados",
        niches: ["Jurídico", "Consultoria"],
        monthlyBudget: 9200.00,
        metaBalance: 2400.00,
        googleBalance: 2800.00,
        paymentMethod: "Cartão de Crédito",
        manager: "Lucas",
        lastRecharge: "2025-08-15",
        balanceChecked: true,
        comments: [
            {
                id: "1701234567909",
                text: "Excelente performance na área trabalhista. Leads de alta qualidade.",
                date: "2025-08-15T11:30:00.000Z"
            }
        ],
        createdAt: "2025-07-08T10:45:00.000Z"
    }
];

// Função para carregar os dados de exemplo
function carregarDadosExemplo() {
    try {
        // Verificar se o sistema existe
        if (typeof clientManager === 'undefined') {
            console.error('❌ Sistema não encontrado! Certifique-se de que a página está carregada.');
            return;
        }

        // Limpar dados existentes (opcional - remova se quiser manter dados existentes)
        const limparDados = confirm('Deseja limpar os dados existentes antes de carregar os exemplos?');
        if (limparDados) {
            clientManager.clients = [];
        }

        // Adicionar clientes de exemplo
        exemploClientes.forEach(cliente => {
            clientManager.clients.push(cliente);
        });

        // Salvar no localStorage
        clientManager.saveToStorage();

        // Atualizar interface
        clientManager.applyFilters();
        clientManager.updateStats();
        clientManager.updateFilters();

        // Mostrar notificação de sucesso
        clientManager.showNotification(`✅ ${exemploClientes.length} clientes de exemplo carregados com sucesso!`);

        console.log(`✅ Dados de exemplo carregados com sucesso!`);
        console.log(`📊 Total de clientes: ${clientManager.clients.length}`);
        console.log(`💰 Orçamento total: R$ ${clientManager.clients.reduce((sum, c) => sum + c.monthlyBudget, 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}`);

    } catch (error) {
        console.error('❌ Erro ao carregar dados de exemplo:', error);
        alert('Erro ao carregar dados de exemplo. Verifique o console para mais detalhes.');
    }
}

// Mensagem de instrução no console
console.log(`
🎯 DADOS DE EXEMPLO - SISTEMA DE CONTROLE DE CLIENTES
=====================================================

Para carregar ${exemploClientes.length} clientes de exemplo, execute:

carregarDadosExemplo()

Os exemplos incluem:
• Diferentes nichos de negócio
• Vários gestores responsáveis
• Comentários realistas
• Métodos de pagamento variados
• Valores diversos de orçamento e saldo

📝 Dica: Após carregar os dados, teste todos os filtros e funcionalidades!
`);

// Disponibilizar função globalmente
window.carregarDadosExemplo = carregarDadosExemplo;
window.exemploClientes = exemploClientes;
