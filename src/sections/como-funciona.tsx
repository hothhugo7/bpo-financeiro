import { useInView } from "@/hooks/motion"

const passos = [
  { titulo: "Conversa de 20 minutos", texto: "Pelo WhatsApp ou por vídeo. Entendo como o seu dinheiro entra e sai hoje." },
  { titulo: "Acesso ao extrato, sem senha", texto: "Você me envia o extrato exportado do banco ou cria um acesso só de consulta. Nunca peço a senha da sua conta." },
  { titulo: "Primeiro relatório no fim do mês", texto: "A partir daí, contas a pagar e extrato acompanhados toda semana." },
]

export function ComoFunciona() {
  const [ref, inView] = useInView<HTMLOListElement>({ threshold: 0.3 })
  return (
    <section className="sec sec-light steps" aria-labelledby="como-titulo">
      <div className="site-shell">
        <header className="sec-head" data-reveal>
          <p className="eyebrow">Como começamos</p>
          <h2 id="como-titulo" className="sec-title">Do primeiro contato ao financeiro em dia, em 3 passos</h2>
        </header>
        <ol ref={ref} className={"steps-list" + (inView ? " is-drawn" : "")}>
          {passos.map(({ titulo, texto }, index) => (
            <li key={titulo} style={{ "--i": index } as React.CSSProperties}>
              <span className="steps-number" aria-hidden="true">0{index + 1}</span>
              <h3 className="sec-subtitle">{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
