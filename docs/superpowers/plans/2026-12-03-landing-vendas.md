# Landing page de vendas — Plano de implementação

> Execução: nativa, nesta sessão (o usuário pediu para começar direto).

**Objetivo:** transformar o site da Hoth Solutions em uma página de vendas que faça o dono de pequeno negócio sentir a dor, ver dados oficiais, se diagnosticar, entender a solução e confiar o bastante para chamar no WhatsApp.

**Arquitetura:** mesma base (React 19 + Vite + Tailwind 4 + CSS próprio, GitHub Pages, sem servidor). Sem dependências novas: animações com CSS + IntersectionObserver + requestAnimationFrame. Lógica pura (diagnóstico, calculadora, formatação) em `src/lib` com testes Vitest.

**Spec:** pedido do usuário (sessão de 2026-12-03) + site de referência ControliNow como inspiração de estrutura.

## Regras globais

- **Nada inventado.** Sem clientes, depoimentos, avaliações ou números fictícios (o usuário ainda não tem clientes). Todo dado externo tem fonte e data na página.
- Exemplos ilustrativos (relatório do hero, antes/depois) ficam marcados como "dados fictícios".
- Ofertas só as que já existem: R$ 300/mês nos 3 primeiros meses, até 80 lançamentos, conversa inicial de 20 min sem compromisso, nunca pede senha, contrato com sigilo, não faz contabilidade/impostos.
- Contato só por WhatsApp (`src/lib/contact.ts`).
- `prefers-reduced-motion`: todo conteúdo visível sem animação, contadores já no valor final.
- Sem JavaScript, o conteúdo continua visível (revelação só é ativada pelo script).

## Dados verificados (fontes primárias)

| Dado | Valor | Fonte |
|---|---|---|
| Sobrevivência das empresas empregadoras nascidas em 2017 | 2018: 76,2% · 2019: 59,6% · 2020: 49,4% · 2021: 42,3% · 2022: 37,3% | IBGE, Demografia das Empresas e Estatísticas de Empreendedorismo 2022, divulgada em 05/12/2024 |
| MPEs inadimplentes, dez/2025 (recorde) | 8,5 milhões, R$ 185,4 bi em dívidas (total: 8,9 mi empresas, R$ 213 bi) | Serasa Experian, 01/04/2026 |
| Recuperações judiciais 2025 | 977 processos, maior volume desde 2016 | Serasa Experian, 07/04/2026 |
| Pagam despesas da empresa com conta pessoal | 61% (2025) | Sebrae, Hábitos Financeiros dos Pequenos Negócios (ASN, 07/01/2026) |
| Forma de controle financeiro | Planilha 30% · Caderno 25% · App/sistema 20% · Contador 13% · Nenhum 10% · NS/NR 3% | mesma pesquisa Sebrae |

## Direção visual

- **Hierarquia:** um H1 por página; cada seção tem eyebrow (rótulo curto) → H2 → texto de apoio → conteúdo → CTA quando fizer sentido. Um número-herói por bloco de dados.
- **Paleta (narrativa de cor):** seções de dor em azul-marinho escuro com acento vermelho (`#ff7a70` no escuro / `#b42318` no claro); seções de solução em claro/gelo com acento verde (`#5fd3a5` / `#1c6a50`). Marca: prata/gelo `#d8e2ee`, azul-gelo `#9cc4e8`. Texto sempre em tokens de texto, nunca na cor do dado.
- **Tipografia:** Manrope (títulos, números grandes) + Inter (texto). Números grandes com algarismos proporcionais; `tabular-nums` só em eixos e tabelas.
- **Densidade:** baixa. Muito respiro, números grandes, frases curtas.
- **Gráficos:**
  - Sobrevivência IBGE → gráfico de linha, uma série (sem legenda), linha de 2px que se desenha ao rolar, área a 10%, marcadores de 9px com anel; rótulos só em 100, 49,4% ("mais da metade fechou em 3 anos") e 37,3%; cursor/tooltip por ano; tabela em `<details>`.
  - Inadimplência, recuperação judicial e conta pessoal → blocos de número (stat tiles) com contador animado.
  - Formas de controle Sebrae → barras horizontais (≤ 24px, ponta arredondada de 4px, valor na ponta), ênfase em vermelho para "caderno" e "nenhum", resto em cinza-azulado.

## Estrutura da página (ordem)

1. **Hero** — "Você trabalha o mês inteiro. Sabe quanto sobrou?" + relatório de exemplo animado (donut, contadores, avisos flutuantes, leve inclinação 3D com o mouse) + CTAs (diagnóstico / WhatsApp) + selos de confiança.
2. **O risco é real** (`#realidade`) — gráfico IBGE + 3 números + barras Sebrae + frase-ponte "A economia você não controla. O seu caixa, sim."
3. **Diagnóstico** (`#diagnostico`) — checklist de 8 sintomas, medidor e veredito; botão envia o diagnóstico pelo WhatsApp com os itens marcados.
4. **Quanto custa o seu tempo** — calculadora (horas/semana × valor da hora) comparada ao plano.
5. **Antes × Depois** — comparador arrastável (input range acessível) + lista textual equivalente.
6. **O que eu faço** (`#servico`) — 4 pilares + ritmo (toda semana / antes de vencer / todo mês) + nota "não faço contabilidade".
7. **Quem cuida** (`#quem`) — Hugo, experiência real, Hoth Finance com métricas animadas, e "Por que contratar quem está começando".
8. **Seu dinheiro continua na sua mão** — 4 garantias reais.
9. **Preço** (`#preco`) — Plano Essencial, "≈ R$ 10 por dia", incluído, escopo.
10. **Como começamos** — 3 passos com linha animada.
11. **Dúvidas** (`#duvidas`) — FAQ ampliado.
12. **Fechamento** — CTA final, fontes com links, rodapé.

Efeitos globais: barra de progresso de leitura, revelação ao rolar com escalonamento, brilho animado no hero, CTA fixo no celular.

## Arquivos

- `src/lib/format.ts` — `formatBRL(value: number, decimals?: number): string`, `formatNumber(value: number, decimals?: number): string` (pt-BR).
- `src/lib/diagnosis.ts` — `PAINS: readonly string[]` (8 itens), `diagnose(count: number): Diagnosis` com `level: "vazio" | "amarelo" | "atencao" | "vermelho"`, `buildDiagnosisMessage(selected: string[], total: number): string`.
- `src/lib/calculator.ts` — `PLAN_PRICE = 300`, `timeCost(hoursPerWeek: number, hourValue: number): { hoursPerMonth: number; costPerMonth: number; planMultiple: number }` (mês = 52/12 semanas, horas arredondadas para inteiro).
- `src/lib/stats.ts` — séries e fontes da tabela acima.
- `src/hooks/use-reveal.ts`, `src/hooks/use-in-view.ts`, `src/components/count-up.tsx`, `src/components/survival-chart.tsx`, `src/components/control-bars.tsx`, `src/components/before-after.tsx`, `src/components/hero-report.tsx`.
- `src/sections/*.tsx` — uma seção por arquivo; `src/App.tsx` compõe. `src/SiteSections.tsx` sai.
- CSS: `src/index.css` (tokens, base, header, hero, utilitários) e `src/site-sections.css` (seções).

## Tarefas

1. **Lógica com testes primeiro** — `format`, `diagnosis`, `calculator` (teste falha → implementa → passa). Script `npm test` = `vitest run`.
   - `diagnose(0).level === "vazio"`, `diagnose(2).level === "amarelo"`, `diagnose(3).level === "atencao"`, `diagnose(6).level === "vermelho"`; contagem fora de 0..8 é limitada.
   - `buildDiagnosisMessage` lista os itens marcados e diz "marquei X de 8"; com nenhum item, mensagem genérica.
   - `timeCost(6, 60)` → 26 h/mês, R$ 1.560, 5,2× o plano; entradas negativas/NaN viram 0.
   - `formatBRL(1560)` → "R$ 1.560"; `formatNumber(8.5, 1)` → "8,5".
2. **Infra de movimento** — revelação ao rolar, contador, progresso de leitura.
3. **Hero + header**.
4. **Seção de dados** (gráfico de linha, números, barras).
5. **Diagnóstico + calculadora**.
6. **Antes/depois, serviço, quem cuida, garantias, preço, passos, FAQ, fechamento**.
7. **SEO** — título, descrição, Open Graph com imagem absoluta.
8. **Verificação** — `npm test`, `npm run lint`, `npm run build`, navegador em 1440px e 375px, teclado, `prefers-reduced-motion`, contraste.

## Pontos de atenção na revisão

- Conteúdo some se o IntersectionObserver não disparar (ex.: âncora direta para uma seção no meio da página).
- Contador animado lido em pedaços por leitor de tela.
- Comparador antes/depois sem teclado ou sem rótulo acessível.
- Mensagem do WhatsApp com acentos ou quebras mal codificadas.
- Sobreposição de rótulos no gráfico em telas de 320–375px.
