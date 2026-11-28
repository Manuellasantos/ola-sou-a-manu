import { useId, useState } from 'react'
import { usePreferencias } from '../hooks/usePreferencias'

const SIMBOLOS = ['⇣', '▤', '⟲', '▥', '∑', '▦', '◔']

// etapas clicáveis de um pipeline (vêm do projects.json)
export default function Pipeline({ etapas, titulo }) {
  const prefixo = useId()
  const camadas = etapas.map((e, i) => ({ id: `etapa-${i}`, simbolo: SIMBOLOS[i % SIMBOLOS.length], ...e }))
  const [ativa, setAtiva] = useState(camadas[0].id)
  const { animar } = usePreferencias()
  // volta pra primeira etapa ao trocar de projeto
  const atual = camadas.find((c) => c.id === ativa) ?? camadas[0]

  return (
    <div className="pipeline">
      {titulo && <h3>{titulo}</h3>}
      <div className={`pipeline__fluxo ${animar ? 'pipeline__fluxo--vivo' : ''}`} role="tablist" aria-label="Etapas do pipeline">
        {camadas.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            id={`${prefixo}-${c.id}`}
            aria-selected={atual.id === c.id}
            aria-controls={`${prefixo}-painel`}
            className={`pipeline__camada pipeline__camada--${c.id}`}
            onClick={() => setAtiva(c.id)}
            style={{ '--i': i }}
          >
            <span className="pipeline__simbolo" aria-hidden="true">
              {c.simbolo}
            </span>
            <strong>{c.nome}</strong>
            <span className="mono">{c.resumo}</span>
            <span className="pipeline__particulas" aria-hidden="true">
              {Array.from({ length: 6 }, (_, k) => (
                <i key={k} style={{ '--k': k }} />
              ))}
            </span>
          </button>
        ))}
      </div>
      <div id={`${prefixo}-painel`} role="tabpanel" aria-labelledby={`${prefixo}-${atual.id}`} className="pipeline__painel folha">
        <p>{atual.texto}</p>
      </div>
    </div>
  )
}
