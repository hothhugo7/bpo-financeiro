export const PAINS = [
  "Já paguei juros ou multa porque um boleto venceu sem ninguém ver.",
  "O mês fecha e eu não sei se tive lucro ou só fiz o dinheiro girar.",
  "A conta da empresa e a minha conta pessoal estão misturadas.",
  "Não sei quanto vou ter em caixa daqui a 30 dias.",
  "Cliente atrasa o pagamento e eu só percebo quando o dinheiro faz falta.",
  "Perco noites ou fins de semana organizando extrato e papelada.",
  "O contador pede documentos e eu não sei onde estão.",
  "Decido compras e contratações no feeling, sem olhar números.",
] as const

export type DiagnosisLevel = "vazio" | "amarelo" | "atencao" | "vermelho"

export interface Diagnosis {
  level: DiagnosisLevel
  count: number
  ratio: number
  title: string
  text: string
}

const LEVELS: Record<DiagnosisLevel, { title: string; text: string }> = {
  vazio: {
    title: "Marque o que acontece com você",
    text: "Seja sincero. Ninguém vê suas respostas: elas só servem para você enxergar onde o dinheiro escapa.",
  },
  amarelo: {
    title: "Sinal amarelo",
    text: "Ainda é pouco, e é justamente agora que resolver sai barato. Pequenos descuidos no caixa viram bola de neve.",
  },
  atencao: {
    title: "Seu financeiro está pedindo atenção",
    text: "Esses sintomas juntos costumam significar dinheiro escapando todo mês sem você ver: juros, atrasos e decisões no escuro.",
  },
  vermelho: {
    title: "Alerta vermelho",
    text: "Seu negócio está funcionando no escuro. É exatamente esse cenário que eu organizo, semana a semana, até você ter clareza de novo.",
  },
}

function clampCount(count: number) {
  if (!Number.isFinite(count)) return 0
  return Math.min(PAINS.length, Math.max(0, Math.round(count)))
}

export function diagnose(rawCount: number): Diagnosis {
  const count = clampCount(rawCount)
  const level: DiagnosisLevel =
    count === 0 ? "vazio" : count <= 2 ? "amarelo" : count <= 5 ? "atencao" : "vermelho"
  return { level, count, ratio: count / PAINS.length, ...LEVELS[level] }
}

export function buildDiagnosisMessage(selected: readonly string[], total: number): string {
  if (selected.length === 0) {
    return "Olá, Hugo! Vi o site da Hoth Solutions e quero entender como funciona a organização financeira para o meu negócio."
  }

  return [
    `Olá, Hugo! Fiz o diagnóstico no site da Hoth Solutions e marquei ${selected.length} de ${total} situações:`,
    ...selected.map((item) => "- " + item),
    "",
    "Quero entender como você pode me ajudar.",
  ].join("\n")
}
