import { Check } from "lucide-react"
import { WA_PLANO, WhatsAppButton } from "@/components/site-actions"

const incluso = [
  "Até 80 lançamentos por mês",
  "Contas a pagar com agenda de vencimentos",
  "Conferência semanal do extrato bancário",
  "Alertas de caixa apertado e clientes atrasando",
  "Relatório mensal e uma conversa de 20 minutos para explicar",
  "Documentos organizados para o seu contador",
  "Contrato simples de uma página, com sigilo dos seus dados",
]

export function Preco() {
  return (
    <section id="preco" className="sec sec-ice price" aria-labelledby="preco-titulo">
      <div className="site-shell price-layout">
        <div className="price-intro" data-reveal>
          <p className="eyebrow">Preço</p>
          <h2 id="preco-titulo" className="sec-title">Preço claro, sem surpresa</h2>
          <p>
            Feito para negócios pequenos: salão, estúdio, clínica, loja de bairro, prestador de serviço. Se o seu volume
            for maior, eu te passo um valor antes de começar.
          </p>
          <p className="price-scope">
            Fora do plano, com orçamento à parte: emissão de notas fiscais, cobrança de clientes e volume acima de 80
            lançamentos.
          </p>
        </div>

        <div className="plan" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
          <div className="plan-header">
            <h3 className="sec-subtitle">Plano Essencial</h3>
            <span className="plan-badge">Preço de lançamento</span>
          </div>
          <p className="plan-value">
            <strong>R$ 300</strong> <span>por mês</span>
          </p>
          <p className="plan-day">Cerca de R$ 10 por dia para ter o financeiro em dia.</p>
          <p className="plan-terms">
            Valor dos 3 primeiros meses. Depois disso, revisamos juntos com base no volume real do seu negócio, e você sabe
            o novo valor antes de decidir continuar.
          </p>
          <ul className="plan-included">
            {incluso.map((item) => (
              <li key={item}>
                <Check size={18} strokeWidth={2.2} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <WhatsAppButton href={WA_PLANO} variant="default" className="plan-cta">
            Quero o Plano Essencial
          </WhatsAppButton>
          <p className="plan-foot">Primeira conversa de 20 minutos, sem compromisso.</p>
        </div>
      </div>
    </section>
  )
}
