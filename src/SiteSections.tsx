import { BellRing, CalendarClock, Check, FileSpreadsheet, ScanSearch } from "lucide-react"
import { HothLogo } from "@/components/hoth-mark"
import { WA, WA_PLANO, WhatsAppButton } from "@/components/site-actions"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { WHATSAPP_DISPLAY } from "@/lib/contact"
import "./site-sections.css"

const dores = [
  "Pagou boleto com juros porque o vencimento passou sem ninguém ver.",
  "O mês fecha e você não sabe se teve lucro ou só fez o dinheiro girar.",
  "A conta da empresa e a sua conta pessoal estão misturadas.",
  "O contador pede documentos e você perde o fim de semana procurando.",
]

function Dores() {
  return (
    <section className="hoth-section hoth-pains" aria-labelledby="dores-titulo">
      <div className="site-shell hoth-pains__layout">
        <h2 className="hoth-section__heading" id="dores-titulo">Talvez você se reconheça em alguma destas</h2>
        <ol className="hoth-pains__list" role="list">
          {dores.map((dor) => <li key={dor}>{dor}</li>)}
        </ol>
      </div>
    </section>
  )
}

const servicos = [
  { icon: CalendarClock, titulo: "Contas a pagar em dia", texto: "Agenda de vencimentos, aviso antes de vencer e conferência de cada pagamento com o comprovante." },
  { icon: ScanSearch, titulo: "Extrato conferido toda semana", texto: "Cada entrada e saída classificada. Se algo não bate, você fica sabendo na mesma semana, não no fim do ano." },
  { icon: FileSpreadsheet, titulo: "Relatório mensal em português claro", texto: "Quanto entrou, quanto saiu, quanto sobrou e para onde foi o dinheiro, comparado com o mês anterior." },
  { icon: BellRing, titulo: "Alertas antes do problema", texto: "Caixa ficando apertado, cliente atrasando, gasto fora do normal: aviso com tempo de você agir." },
]

function Servico() {
  return (
    <section id="servico" className="hoth-section hoth-services" aria-labelledby="servico-titulo">
      <div className="site-shell hoth-services__layout">
        <h2 className="hoth-section__heading" id="servico-titulo">O que eu faço pelo seu negócio</h2>
        <ul className="hoth-services__list">
          {servicos.map(({ icon: Icon, titulo, texto }) => (
            <li className="hoth-service" key={titulo}>
              <Icon className="hoth-service__icon" size={29} strokeWidth={1.45} aria-hidden="true" />
              <h3 className="hoth-section__subheading">{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ul>
        <p className="hoth-services__note">
          Não faço contabilidade nem cuido de impostos: trabalho junto com o seu contador e envio para ele os documentos
          organizados todo mês.
        </p>
      </div>
    </section>
  )
}

function Quem() {
  return (
    <section id="quem" className="hoth-founder dark" aria-labelledby="quem-titulo">
      <div className="site-shell">
        <div className="hoth-founder__intro">
          <div className="hoth-founder__bio">
            <h2 className="hoth-section__heading" id="quem-titulo">Quem vai cuidar do seu financeiro</h2>
            <p>
              Sou o Hugo Hoth. Trabalho no administrativo-financeiro de um supermercado em Limeira: contas a pagar,
              conciliação bancária e de cartões, cerca de 400 notas fiscais por mês e a DRE gerencial que vai para a
              reunião de gestão.
            </p>
          </div>
          <figure className="hoth-founder__portrait">
            <img src={import.meta.env.BASE_URL + "hugo-hoth-retrato.webp"} alt="Foto de Hugo Hoth" width={400} height={400} loading="lazy" decoding="async" />
            <figcaption>
              <strong>Hugo Hoth</strong>
              <span>Administrativo-financeiro · Limeira/SP</span>
            </figcaption>
          </figure>
        </div>

        <div className="hoth-finance">
          <div className="hoth-finance__narrative">
            <h3 className="hoth-section__heading">Hoth Finance</h3>
            <p>
              Para dar conta do volume, criei o Hoth Finance, um sistema que importa os extratos e classifica os
              lançamentos sozinho. É essa automação que me permite cobrar pouco e conferir tudo com cuidado.
            </p>
            <a href="https://github.com/hothhugo7/hoth-finance" target="_blank" rel="noopener noreferrer">
              Ver o Hoth Finance no GitHub
            </a>
          </div>

          <div className="hoth-finance__data">
            <figure className="hoth-finance__time">
              <figcaption>Fechamento financeiro diário, antes e depois do Hoth Finance</figcaption>
              <dl className="hoth-finance__time-rows">
                <div>
                  <dt>Antes</dt>
                  <dd>2h30 por dia</dd>
                </div>
                <div>
                  <dt>Agora</dt>
                  <dd>20 min</dd>
                </div>
              </dl>
            </figure>
            <dl className="hoth-finance__metrics">
              <div>
                <dt>dos lançamentos classificados automaticamente</dt>
                <dd>95,6%</dd>
              </div>
              <div>
                <dt>notas fiscais conferidas por mês</dt>
                <dd>~400</dd>
              </div>
            </dl>
            <p className="hoth-finance__note">
              Números do meu trabalho atual. Mostram como eu trabalho, não são uma garantia de resultado para o seu negócio.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const incluso = [
  "Até 80 lançamentos por mês",
  "Contas a pagar com agenda de vencimentos",
  "Conferência semanal do extrato bancário",
  "Relatório mensal e uma conversa de 20 minutos para explicar",
  "Documentos organizados para o seu contador",
  "Contrato simples de uma página, com sigilo dos seus dados",
]

function Preco() {
  return (
    <section id="preco" className="hoth-section hoth-price" aria-labelledby="preco-titulo">
      <div className="site-shell hoth-price__layout">
        <div className="hoth-price__intro">
          <h2 className="hoth-section__heading" id="preco-titulo">Preço claro, sem surpresa</h2>
          <p>
            Feito para negócios pequenos: salão, estúdio, clínica, loja de bairro, prestador de serviço. Se o seu
            volume for maior, eu te passo um valor antes de começar.
          </p>
          <p className="hoth-price__scope">
            Fora do plano, com orçamento à parte: emissão de notas fiscais, cobrança de clientes e volume acima de 80
            lançamentos.
          </p>
        </div>

        <div className="hoth-plan">
          <div className="hoth-plan__header">
            <h3 className="hoth-section__subheading">Plano Essencial</h3>
            <span>Preço de lançamento</span>
          </div>
          <p className="hoth-plan__value"><strong>R$ 300</strong> <span>por mês</span></p>
          <p className="hoth-plan__terms">
            Valor dos 3 primeiros meses. Depois disso, revisamos juntos com base no volume real do seu negócio, e você
            sabe o novo valor antes de decidir continuar.
          </p>
          <ul className="hoth-plan__included">
            {incluso.map((item) => (
              <li key={item}><Check size={18} strokeWidth={1.9} aria-hidden="true" />{item}</li>
            ))}
          </ul>
          <WhatsAppButton href={WA_PLANO} variant="default" className="hoth-plan__cta">
            Quero o Plano Essencial
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}

const passos = [
  { titulo: "Conversa de 20 minutos", texto: "Pelo WhatsApp ou por vídeo. Entendo como o seu dinheiro entra e sai hoje." },
  { titulo: "Acesso ao extrato, sem senha", texto: "Você me envia o extrato exportado do banco ou cria um acesso só de consulta. Nunca peço a senha da sua conta." },
  { titulo: "Primeiro relatório no fim do mês", texto: "A partir daí, contas a pagar e extrato acompanhados toda semana." },
]

function ComoFunciona() {
  return (
    <section className="hoth-section hoth-steps" aria-labelledby="como-titulo">
      <div className="site-shell">
        <h2 className="hoth-section__heading" id="como-titulo">Como começamos</h2>
        <ol className="hoth-steps__list" role="list">
          {passos.map(({ titulo, texto }, index) => (
            <li key={titulo}>
              <span className="hoth-steps__number" aria-hidden="true">0{index + 1}</span>
              <div>
                <h3 className="hoth-section__subheading">{titulo}</h3>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const faq = [
  { q: "Você vai ter acesso à minha conta bancária?", a: "Não preciso da sua senha. Trabalho com o extrato que você exporta do banco (arquivo OFX ou planilha) ou com um acesso só de consulta, se o seu banco oferecer. Pagamentos continuam sendo aprovados por você." },
  { q: "Preciso trocar de contador?", a: "Não. O contador continua cuidando da contabilidade e dos impostos. Eu organizo o dia a dia financeiro e envio os documentos para ele todo mês." },
  { q: "Meu negócio é muito pequeno. Vale a pena?", a: "O Plano Essencial foi pensado justamente para negócios com até 80 lançamentos por mês. Se você mal tem tempo para olhar o extrato, é para você." },
  { q: "Você atende só em Limeira?", a: "Atendo Limeira e região, com visita quando for preciso, e qualquer cidade à distância. Quase tudo é feito online." },
  { q: "O que acontece com os meus dados?", a: "Eles são usados só para cuidar do seu financeiro e ficam em sigilo, com essa obrigação escrita no contrato." },
]

function Duvidas() {
  return (
    <section id="duvidas" className="hoth-section hoth-faq" aria-labelledby="duvidas-titulo">
      <div className="site-shell hoth-faq__layout">
        <h2 className="hoth-section__heading" id="duvidas-titulo">Dúvidas comuns</h2>
        <Accordion type="single" collapsible className="hoth-faq__list">
          {faq.map(({ q, a }) => (
            <AccordionItem key={q} value={q} className="hoth-faq__item">
              <AccordionTrigger className="hoth-faq__trigger">{q}</AccordionTrigger>
              <AccordionContent className="hoth-faq__answer"><p>{a}</p></AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export function Final() {
  return (
    <footer className="hoth-footer dark">
      <div className="site-shell hoth-footer__layout">
        <div className="hoth-footer__lead">
          <h2 className="hoth-section__heading">Vamos ver se faz sentido para o seu negócio?</h2>
          <div>
            <p>Me conte em uma mensagem o que você faz e como controla o financeiro hoje. Eu respondo o quanto antes.</p>
            <WhatsAppButton href={WA}>Conversar no WhatsApp</WhatsAppButton>
          </div>
        </div>
        <div className="hoth-footer__base">
          <HothLogo />
          <p>Limeira/SP · WhatsApp {WHATSAPP_DISPLAY}</p>
        </div>
      </div>
    </footer>
  )
}

export function SiteSections() {
  return (
    <>
      <Dores />
      <Servico />
      <Quem />
      <Preco />
      <ComoFunciona />
      <Duvidas />
    </>
  )
}
