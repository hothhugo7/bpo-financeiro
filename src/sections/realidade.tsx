import { ExternalLink } from "lucide-react"
import { ControlBars } from "@/components/control-bars"
import { CountUp } from "@/components/count-up"
import { SurvivalChart, SurvivalTable } from "@/components/survival-chart"
import { SOURCES, type Source } from "@/lib/stats"

function SourceLink({ source }: { source: Source }) {
  return (
    <p className="source-line">
      Fonte:{" "}
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        {source.org}, {source.title}
        <ExternalLink size={12} aria-hidden="true" />
        <span className="sr-only"> (abre em nova aba)</span>
      </a>{" "}
      · {source.date}
    </p>
  )
}

export function Realidade() {
  return (
    <section id="realidade" className="dark sec sec-risk" aria-labelledby="realidade-titulo">
      <div className="site-shell">
        <header className="sec-head" data-reveal>
          <p className="eyebrow eyebrow-danger">O risco é real</p>
          <h2 id="realidade-titulo" className="sec-title">
            6 em cada 10 empresas fecham antes de completar 5 anos.
          </h2>
          <p className="sec-lead">
            Não é opinião, é IBGE. E raramente acontece de uma hora para outra: o caixa aperta aos poucos, enquanto o
            dono está ocupado vendendo e atendendo.
          </p>
        </header>

        <div className="risk-grid">
          <figure className="chart-card" data-reveal>
            <figcaption>
              <span className="chart-title">De cada 100 empresas abertas em 2017, quantas continuavam abertas</span>
              <span className="chart-sub">Empresas com funcionários, acompanhadas ano a ano até 2022</span>
            </figcaption>
            <SurvivalChart />
            <p className="chart-takeaway">
              Em 3 anos, <strong>mais da metade já tinha fechado</strong>. Em 5 anos, só{" "}
              <strong>37 de cada 100</strong> continuavam abertas.
            </p>
            <SourceLink source={SOURCES.ibge} />
            <SurvivalTable />
          </figure>

          <div className="stat-stack">
            <article className="stat-tile" data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
              <p className="stat-value">
                <CountUp value={8.5} decimals={1} /> <span className="stat-unit">milhões</span>
              </p>
              <p className="stat-label">
                de micro e pequenas empresas estavam inadimplentes em dezembro de 2025, <strong>o maior número já
                registrado</strong>. Juntas, deviam R$ 185,4 bilhões.
              </p>
              <SourceLink source={SOURCES.serasaInadimplencia} />
            </article>
            <article className="stat-tile" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
              <p className="stat-value">
                <CountUp value={977} />
              </p>
              <p className="stat-label">
                pedidos de recuperação judicial em 2025, <strong>o maior volume desde 2016</strong>.
              </p>
              <SourceLink source={SOURCES.serasaRecuperacao} />
            </article>
            <article className="stat-tile" data-reveal style={{ "--d": "240ms" } as React.CSSProperties}>
              <p className="stat-value">
                <CountUp value={61} suffix="%" />
              </p>
              <div className="stat-meter" aria-hidden="true"><span style={{ "--w": 0.61 } as React.CSSProperties} /></div>
              <p className="stat-label">
                dos donos de pequenos negócios <strong>pagam contas da empresa com a conta pessoal</strong>. Assim, fica
                muito mais difícil saber se o negócio dá lucro.
              </p>
              <SourceLink source={SOURCES.sebrae} />
            </article>
          </div>
        </div>

        <div className="control-block">
          <div className="control-copy" data-reveal>
            <h3 className="sec-subtitle">E como os pequenos negócios controlam o dinheiro hoje?</h3>
            <p>
              <strong className="text-danger-strong">35% anotam no caderno ou não controlam nada.</strong> Outros 30%
              dependem de uma planilha, que só funciona se alguém atualizar toda semana.
            </p>
            <SourceLink source={SOURCES.sebrae} />
          </div>
          <div className="control-chart" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <p className="chart-title">Forma de controle financeiro, em % dos pequenos negócios</p>
            <ControlBars />
          </div>
        </div>

        <p className="bridge" data-reveal>
          A economia você não controla. <strong>O seu caixa, sim.</strong>
        </p>
      </div>
    </section>
  )
}
