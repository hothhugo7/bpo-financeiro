export interface Source {
  id: string
  org: string
  title: string
  date: string
  url: string
}

export const SOURCES = {
  ibge: {
    id: "fonte-ibge",
    org: "IBGE",
    title: "Demografia das Empresas e Estatísticas de Empreendedorismo 2022",
    date: "divulgada em 05/12/2024",
    url: "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/42109-taxa-de-nascimento-de-empresas-empregadoras-chega-a-15-3-e-e-a-maior-desde-2017",
  },
  serasaInadimplencia: {
    id: "fonte-serasa-inadimplencia",
    org: "Serasa Experian",
    title: "Recorde histórico: empresas encerraram 2025 com R$ 213 bilhões em dívidas",
    date: "publicado em 01/04/2026",
    url: "https://www.serasaexperian.com.br/sala-de-imprensa/indicadores/recorde-historico-empresas-encerraram-2025-com-rdollar-213-bilhoes-em-dividas-e-inadimplencia-no-maior-patamar-ja-registrado-aponta-serasa-experian/",
  },
  serasaRecuperacao: {
    id: "fonte-serasa-rj",
    org: "Serasa Experian",
    title: "Recuperações judiciais atingem 2,5 mil empresas em 2025, maior nível da série",
    date: "publicado em 07/04/2026",
    url: "https://www.serasaexperian.com.br/sala-de-imprensa/indicadores/recuperacoes-judiciais-avancam-no-brasil-e-atingem-25-mil-empresas-em-2025-maior-nivel-da-serie-aponta-serasa-experian/",
  },
  sebrae: {
    id: "fonte-sebrae",
    org: "Sebrae",
    title: "Hábitos Financeiros dos Pequenos Negócios 2025",
    date: "Agência Sebrae, 07/01/2026",
    url: "https://agenciasebrae.com.br/cultura-empreendedora/61-dos-empreendedores-brasileiros-fazem-pagamentos-da-empresa-com-a-conta-pessoal/",
  },
} satisfies Record<string, Source>

/** Empresas empregadoras nascidas em 2017: % ainda ativas em cada ano (IBGE). */
export const SURVIVAL = [
  { year: 2017, value: 100 },
  { year: 2018, value: 76.2 },
  { year: 2019, value: 59.6 },
  { year: 2020, value: 49.4 },
  { year: 2021, value: 42.3 },
  { year: 2022, value: 37.3 },
] as const

/** Como os pequenos negócios controlam o dinheiro (Sebrae 2025). */
export const CONTROL_METHODS = [
  { label: "Planilha no computador", value: 30, risk: false },
  { label: "Anotações no caderno", value: 25, risk: true },
  { label: "Aplicativo ou sistema", value: 20, risk: false },
  { label: "Deixa com o contador", value: 13, risk: false },
  { label: "Nenhum controle", value: 10, risk: true },
  { label: "Não sabe ou não respondeu", value: 3, risk: false },
] as const
