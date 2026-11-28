import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import CapaProjeto from '../components/CapaProjeto'
import { rotuloTipo } from '../components/CardProjeto'
import Icone from '../components/Icone'
import Pipeline from '../components/Pipeline'
import { asset } from '../config/site'
import { projetoPorSlug, projetosOrdenados } from '../services/data'
import NaoEncontrada from './NaoEncontrada'

// só aparece quando tem conteúdo
function Bloco({ titulo, children, quando }) {
  if (!quando) return null
  return (
    <section className="detalhe__bloco">
      <h2>{titulo}</h2>
      {children}
    </section>
  )
}

const Lista = ({ itens }) => (
  <ul className="detalhe__lista">
    {itens.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

const Tags = ({ itens }) => (
  <ul className="card-projeto__tecs">
    {itens.map((t) => (
      <li key={t} className="tag">
        {t}
      </li>
    ))}
  </ul>
)

// seção extra do projeto
function Secao({ secao }) {
  return (
    <Bloco titulo={secao.titulo} quando>
      {secao.texto?.map((t) => (
        <p key={t}>{t}</p>
      ))}
      {secao.cartoes && (
        <div className="detalhe__cartoes">
          {secao.cartoes.map((c) => (
            <div key={c.titulo} className="detalhe__cartao folha">
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </div>
          ))}
        </div>
      )}
      {secao.formulas && (
        <ul className="detalhe__formulas">
          {secao.formulas.map((f) => (
            <li key={f} className="mono">
              {f}
            </li>
          ))}
        </ul>
      )}
      {secao.itens && <Lista itens={secao.itens} />}
      {secao.nota && <p className="notice">{secao.nota}</p>}
    </Bloco>
  )
}

export default function PaginaProjeto() {
  const { slug } = useParams()
  const p = projetoPorSlug(slug)

  useEffect(() => {
    if (p) document.title = `${p.nome} · Manuella Santos Cruz`
  }, [p])

  if (!p) return <NaoEncontrada />
  const d = p.detalhes
  const indice = projetosOrdenados.findIndex((x) => x.slug === slug)
  const proximo = projetosOrdenados[(indice + 1) % projetosOrdenados.length]

  return (
    <article className="detalhe wrap section" aria-labelledby="detalhe-titulo">
      <Link className="btn btn-sm detalhe__voltar" to="/?secao=projetos">
        <Icone nome="voltar" /> voltar para os projetos
      </Link>

      <header className="detalhe__topo">
        <p className="eyebrow">
          {rotuloTipo(p)}
          {p.ano ? ` · ${p.ano}` : ''}
          {p.origem ? ` · ${p.origem}` : ''}
        </p>
        <h1 id="detalhe-titulo" className="section-title">
          {p.nome}
        </h1>
        {p.subtitulo && <p className="detalhe__subtitulo">{p.subtitulo}</p>}
        {p.categoriaRotulo && <p className="detalhe__categoria">{p.categoriaRotulo}</p>}
        <p className="lead">{p.resumo}</p>
        {p.destaqueNumero && (
          <p className="detalhe__numero">
            <strong>{p.destaqueNumero.valor}</strong> {p.destaqueNumero.rotulo}
          </p>
        )}
        <div className="detalhe__selos">
          {p.status && <span className="badge">◐ {p.status}</span>}
          {p.conquistas.map((c) => (
            <span key={c} className="badge">
              <Icone nome="trofeu" /> {c}
            </span>
          ))}
          {p.dadosFicticios && <span className="badge">Dados fictícios</span>}
        </div>
        <div className="detalhe__links">
          <a className="btn btn-primary" href={p.links.github} target="_blank" rel="noreferrer">
            <Icone nome="github" /> Repositório
          </a>
          {p.links.deploy ? (
            <a className="btn" href={p.links.deploy} target="_blank" rel="noreferrer">
              <Icone nome="externo" /> Aplicação online
            </a>
          ) : (
            <span className="muted detalhe__sem-deploy">sem demo online, mas o repositório explica tudo.</span>
          )}
          {p.links.figma && (
            <a className="btn" href={p.links.figma} target="_blank" rel="noreferrer">
              <Icone nome="figma" /> Figma
            </a>
          )}
          {p.links.extras?.map((l) => (
            <a key={l.url} className="btn" href={l.url} target="_blank" rel="noreferrer">
              <Icone nome="externo" /> {l.rotulo}
            </a>
          ))}
        </div>
      </header>

      <div className="detalhe__galeria">
        {p.imagens.length ? (
          p.imagens.map((img) => (
            <figure key={img.src} className={`folha ${img.mobile ? 'detalhe__img--mobile' : ''}`}>
              <img src={asset(img.src)} alt={img.alt} loading="lazy" decoding="async" />
              <figcaption className="mono muted">{img.alt}</figcaption>
            </figure>
          ))
        ) : (
          <figure className="folha">
            <CapaProjeto projeto={p} grande />
          </figure>
        )}
      </div>

      <div className="detalhe__grade">
        <div className="detalhe__principal">
          <Bloco titulo="Visão geral" quando={d.contexto}>
            <p>{d.contexto}</p>
          </Bloco>
          <Bloco titulo="Contexto e problema" quando={d.problema}>
            <p>{d.problema}</p>
          </Bloco>
          <Bloco titulo="Objetivo" quando={d.objetivo}>
            <p>{d.objetivo}</p>
          </Bloco>
          <Bloco titulo="Minha atuação" quando={d.atuacao?.length}>
            <div className="detalhe__atuacao">
              {d.atuacao?.map((a) => (
                <div key={a.titulo}>
                  <h3>{a.titulo}</h3>
                  <p>{a.texto}</p>
                </div>
              ))}
            </div>
          </Bloco>
          <Bloco titulo="Desenvolvimento e metodologia" quando={d.metodologia || d.etapas}>
            {d.metodologia && <p>{d.metodologia}</p>}
            {d.etapas && <Pipeline key={p.slug} etapas={d.etapas} />}
          </Bloco>
          <Bloco titulo="Tratamento dos dados" quando={d.tratamento?.length}>
            <Lista itens={d.tratamento ?? []} />
          </Bloco>
          {d.secoes?.map((s) => (
            <Secao key={s.titulo} secao={s} />
          ))}
          <Bloco titulo={d.funcionalidadesTitulo ?? 'Funcionalidades'} quando={d.funcionalidades?.length}>
            {d.funcionalidadesNota && <p className="muted">{d.funcionalidadesNota}</p>}
            <Lista itens={d.funcionalidades ?? []} />
          </Bloco>
          <Bloco titulo="Cálculos e análises" quando={d.calculos?.length}>
            <Lista itens={d.calculos ?? []} />
          </Bloco>
          <Bloco titulo="Resultados e entregas" quando={d.resultados || d.entregas?.length}>
            {d.resultados && <p>{d.resultados}</p>}
            {d.entregas && <Lista itens={d.entregas} />}
          </Bloco>
          <Bloco titulo="Limitações" quando={d.limitacoes?.length}>
            <Lista itens={d.limitacoes ?? []} />
          </Bloco>
          <Bloco titulo="Aprendizados" quando={d.aprendizados?.length}>
            <Lista itens={d.aprendizados ?? []} />
          </Bloco>
        </div>

        <aside className="detalhe__lateral folha fita">
          <h2>Minha função</h2>
          <p>{d.contribuicao}</p>
          {d.minhaStack?.length > 0 && (
            <>
              <h2>O que eu usei diretamente</h2>
              <Tags itens={d.minhaStack} />
            </>
          )}
          {d.fontes?.length > 0 && (
            <>
              <h2>Fontes de dados</h2>
              <Lista itens={d.fontes} />
            </>
          )}
          <h2>{d.stack ? 'Tecnologias do projeto' : 'Tecnologias'}</h2>
          {d.stack ? (
            d.stack.map((g) => (
              <div key={g.grupo} className="detalhe__stack">
                <h3 className="mono">{g.grupo}</h3>
                <Tags itens={g.itens} />
              </div>
            ))
          ) : (
            <Tags itens={p.tecnologias} />
          )}
          <h2>Categorias</h2>
          <ul className="card-projeto__cats">
            {p.categorias.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </aside>
      </div>

      <nav className="detalhe__proximo" aria-label="Próximo projeto">
        <Link to={`/projeto/${proximo.slug}`}>
          <span className="mao">próximo</span>
          <strong>{proximo.nome}</strong>
          <Icone nome="seta" />
        </Link>
      </nav>
    </article>
  )
}
