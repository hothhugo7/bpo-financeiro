import { ExternalLink, Handshake, MessageCircleHeart, Tag } from "lucide-react"
import { CountUp } from "@/components/count-up"
import { useInView } from "@/hooks/motion"

const comecando = [
  {
    icon: MessageCircleHeart,
    titulo: "Você fala direto comigo",
    texto: "Quem conversa com você é quem faz o trabalho. Sem central de atendimento, sem repassar para estagiário.",
  },
  {
    icon: Tag,
    titulo: "Preço de lançamento",
    texto: "R$ 300 por mês nos 3 primeiros meses, com o valor seguinte combinado antes de você decidir continuar.",
  },
  {
    icon: Handshake,
    titulo: "Seu resultado é a minha referência",
    texto: "A Hoth Solutions está começando. Cada cliente de agora é quem vai falar por mim depois, e eu trabalho sabendo disso.",
  },
]

function TimeBars() {
  const [ref, inView] = useInView<HTMLDListElement>({ threshold: 0.5 })
  return (
    <dl ref={ref} className={"time-rows" + (inView ? " is-drawn" : "")}>
      <div>
        <dt>Antes</dt>
        <dd>2h30 por dia</dd>
        <span className="time-bar time-bar-before" aria-hidden="true" />
      </div>
      <div>
        <dt>Agora</dt>
        <dd>20 min</dd>
        <span className="time-bar time-bar-after" aria-hidden="true" />
      </div>
    </dl>
  )
}

export function Quem() {
  return (
    <section id="quem" className="dark sec sec-founder" aria-labelledby="quem-titulo">
      <div className="site-shell">
        <div className="founder-intro">
          <figure className="founder-portrait" data-reveal>
            <div className="founder-ring">
              <img src={import.meta.env.BASE_URL + "hugo-hoth-retrato.webp"} alt="Foto de Hugo Hoth" width={400} height={400} loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Hugo Hoth</strong>
              <span>Administrativo-financeiro · Limeira/SP</span>
            </figcaption>
          </figure>
          <div className="founder-bio" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
            <p className="eyebrow">Quem cuida</p>
            <h2 id="quem-titulo" className="sec-title">Quem vai cuidar do seu financeiro</h2>
            <p>
              Sou o Hugo Hoth. Trabalho no administrativo-financeiro de um supermercado em Limeira: contas a pagar,
              conciliação bancária e de cartões, cerca de 400 notas fiscais por mês e a DRE gerencial que vai para a
              reunião de gestão.
            </p>
            <p>
              É essa rotina, feita todos os dias numa operação de verdade, que eu levo para o seu negócio, no tamanho certo
              para ele.
            </p>
          </div>
        </div>

        <div className="finance">
          <div className="finance-narrative" data-reveal>
            <h3 className="sec-subtitle-lg">Hoth Finance</h3>
            <p>
              Para dar conta do volume, criei o Hoth Finance, um sistema que importa os extratos e classifica os
              lançamentos sozinho. É essa automação que me permite cobrar pouco e conferir tudo com cuidado.
            </p>
            <a href="https://github.com/hothhugo7/hoth-finance" target="_blank" rel="noopener noreferrer">
              Ver o Hoth Finance no GitHub <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
          <div className="finance-data" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
            <figure className="finance-time">
              <figcaption>Fechamento financeiro diário, antes e depois do Hoth Finance</figcaption>
              <TimeBars />
            </figure>
            <dl className="finance-metrics">
              <div>
                <dt>dos lançamentos classificados automaticamente</dt>
                <dd><CountUp value={95.6} decimals={1} suffix="%" /></dd>
              </div>
              <div>
                <dt>notas fiscais conferidas por mês</dt>
                <dd><CountUp value={400} prefix="~" /></dd>
              </div>
            </dl>
            <p className="finance-note">
              Números do meu trabalho atual. Mostram como eu trabalho, não são uma garantia de resultado para o seu negócio.
            </p>
          </div>
        </div>

        <div className="starting">
          <h3 className="starting-title" data-reveal>Por que contratar quem está começando?</h3>
          <ul className="starting-grid">
            {comecando.map(({ icon: Icon, titulo, texto }, index) => (
              <li key={titulo} data-reveal style={{ "--d": index * 80 + "ms" } as React.CSSProperties}>
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                <p className="starting-item-title">{titulo}</p>
                <p>{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
