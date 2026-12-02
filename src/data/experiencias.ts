// ============================================================
// 1. EXPERIÊNCIA E FORMAÇÃO
// Fonte: docs/CONTENT.md ("Experiência (publicado)" e "Sobre").
// Atividades além destas aguardam confirmação.
// ============================================================
export type Experiencia = {
  readonly periodo: string;
  readonly cargo: string;
  readonly organizacao: string;
  readonly local: string;
  readonly atividades: readonly string[];
};

export const experiencias: readonly Experiencia[] = [
  {
    periodo: "jul. 2026 — dez. 2026",
    cargo: "Estagiário de desenvolvimento",
    organizacao: "Transroni",
    local: "Taquarituba, SP",
    atividades: [
      "Criação e manutenção de APIs REST em NestJS com TypeORM e MySQL.",
      "Telas em React com TypeScript.",
      "Automações no n8n, integrando APIs e webhooks.",
    ],
  },
  {
    periodo: "abr. 2026 — jun. 2026",
    cargo: "Auxiliar de Escritório",
    organizacao: "Lógica Consultoria",
    local: "Taquarituba, SP",
    atividades: [
      "Suporte técnico a clientes.",
      "Tratativa de contestações de faturas.",
      "Organização de dados em planilhas Excel.",
    ],
  },
  {
    periodo: "out. 2025 — jan. 2026",
    cargo: "Empacotador",
    organizacao: "Papelotti E-commerce",
    local: "Taquarituba, SP",
    atividades: [
      "Organização de pedidos, coletas e devoluções.",
      "Operação nos marketplaces Mercado Livre, Shopee e Amazon.",
    ],
  },
  {
    periodo: "fev. 2023 — set. 2025",
    cargo: "Auxiliar de Escritório",
    organizacao: "MLC Comércio de Peças Agrícolas",
    local: "Taquarituba, SP",
    atividades: [
      "Controle de boletos e notas fiscais.",
      "Cotações com fornecedores.",
      "Atendimento a clientes.",
    ],
  },
  {
    periodo: "conclusão prevista em dez. 2026",
    cargo: "Análise e Desenvolvimento de Sistemas",
    organizacao: "UNEDUVALE",
    local: "Avaré, SP",
    atividades: ["Graduação em andamento."],
  },
];
