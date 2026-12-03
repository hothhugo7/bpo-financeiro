import { FileLock2, KeyRound, UserCheck, Users } from "lucide-react"

const garantias = [
  {
    icon: KeyRound,
    titulo: "Nunca peço a senha do banco",
    texto: "Trabalho com o extrato que você exporta ou com um acesso só de consulta, se o seu banco oferecer.",
  },
  {
    icon: UserCheck,
    titulo: "Você aprova cada pagamento",
    texto: "Eu organizo a agenda e aviso antes de vencer. Quem aprova o pagamento é sempre você.",
  },
  {
    icon: FileLock2,
    titulo: "Sigilo escrito em contrato",
    texto: "Contrato simples, de uma página. Seus dados servem só para cuidar do seu financeiro.",
  },
  {
    icon: Users,
    titulo: "Seu contador continua",
    texto: "Não substituo a contabilidade. Facilito o trabalho dele com os documentos organizados todo mês.",
  },
]

export function Garantias() {
  return (
    <section className="sec sec-light guarantees" aria-labelledby="garantias-titulo">
      <div className="site-shell guarantees-layout">
        <header className="sec-head" data-reveal>
          <p className="eyebrow eyebrow-positive">Segurança</p>
          <h2 id="garantias-titulo" className="sec-title">Seu dinheiro continua na sua mão.</h2>
          <p className="sec-lead">Terceirizar a rotina não é entregar o controle. É ganhar alguém que cuida dele com você.</p>
        </header>
        <ul className="guarantee-grid">
          {garantias.map(({ icon: Icon, titulo, texto }, index) => (
            <li key={titulo} data-reveal style={{ "--d": index * 70 + "ms" } as React.CSSProperties}>
              <span className="guarantee-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
              <div>
                <h3 className="guarantee-title">{titulo}</h3>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
