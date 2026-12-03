import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faq = [
  {
    q: "O que é BPO financeiro?",
    a: "É terceirizar a rotina financeira do negócio. Alguém de fora cuida das contas a pagar, confere o extrato e organiza os números todo mês, enquanto você continua decidindo.",
  },
  {
    q: "Você vai ter acesso à minha conta bancária?",
    a: "Não preciso da sua senha. Trabalho com o extrato que você exporta do banco (arquivo OFX ou planilha) ou com um acesso só de consulta, se o seu banco oferecer. Pagamentos continuam sendo aprovados por você.",
  },
  {
    q: "Preciso trocar de contador?",
    a: "Não. O contador continua cuidando da contabilidade e dos impostos. Eu organizo o dia a dia financeiro e envio os documentos para ele todo mês.",
  },
  {
    q: "Meu negócio é muito pequeno. Vale a pena?",
    a: "O Plano Essencial foi pensado justamente para negócios com até 80 lançamentos por mês. Se você mal tem tempo para olhar o extrato, é para você.",
  },
  {
    q: "Por que contratar alguém que está começando agora?",
    a: "Porque você fala direto com quem faz o trabalho, paga preço de lançamento e recebe a atenção de quem está construindo a própria reputação. A experiência vem da rotina financeira que eu faço todos os dias em um supermercado de Limeira.",
  },
  {
    q: "Em quanto tempo vejo resultado?",
    a: "Depois da primeira conversa e do acesso ao extrato, o primeiro relatório chega no fim do mês. A partir daí, contas a pagar e extrato são acompanhados toda semana.",
  },
  {
    q: "Você atende só em Limeira?",
    a: "Atendo Limeira e região, com visita quando for preciso, e qualquer cidade à distância. Quase tudo é feito online.",
  },
  {
    q: "O que acontece com os meus dados?",
    a: "Eles são usados só para cuidar do seu financeiro e ficam em sigilo, com essa obrigação escrita no contrato.",
  },
]

export function Duvidas() {
  return (
    <section id="duvidas" className="sec sec-paper faq" aria-labelledby="duvidas-titulo">
      <div className="site-shell faq-layout">
        <header className="sec-head" data-reveal>
          <p className="eyebrow">Dúvidas</p>
          <h2 id="duvidas-titulo" className="sec-title">Perguntas que todo dono faz antes de começar</h2>
        </header>
        <div data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
          <Accordion type="single" collapsible className="faq-list">
            {faq.map(({ q, a }) => (
              <AccordionItem key={q} value={q} className="faq-item">
                <AccordionTrigger className="faq-trigger">{q}</AccordionTrigger>
                <AccordionContent className="faq-answer"><p>{a}</p></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
