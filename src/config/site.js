// caminho dos arquivos da pasta public
export const asset = (caminho) => `${import.meta.env.BASE_URL}${caminho.replace(/^\//, '')}`

export const SECOES = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'sobre', rotulo: 'Sobre mim' },
  { id: 'trajetoria', rotulo: 'Trajetória' },
  { id: 'tecnologias', rotulo: 'Tecnologias' },
  { id: 'projetos', rotulo: 'Projetos' },
  { id: 'analises', rotulo: 'Análises' },
  { id: 'estudos', rotulo: 'Estudos' },
  { id: 'contato', rotulo: 'Contato' },
]

// navegação entre as seções
export const linkSecao = (id) => `#/?secao=${id}`

export function irParaSecao(id, evento) {
  const alvo = document.getElementById(id)
  if (!alvo) return
  evento?.preventDefault()
  const suave = document.documentElement.dataset.motion === 'normal'
  alvo.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' })
  // foco na seção
  alvo.setAttribute('tabindex', '-1')
  alvo.focus({ preventScroll: true })
  corrigirPosicao(alvo)
}

// as seções do caminho carregam conteúdo e crescem durante a rolagem,
// então quando a rolagem para, confere se chegou mesmo na seção
function corrigirPosicao(alvo, correcoes = 0) {
  let anterior = -1
  let esperas = 0
  const conferir = () => {
    if (window.scrollY !== anterior && esperas++ < 40) {
      anterior = window.scrollY
      setTimeout(conferir, 120)
      return
    }
    const margem = parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0
    if (Math.abs(alvo.getBoundingClientRect().top - margem) > 4 && correcoes < 3) {
      alvo.scrollIntoView({ block: 'start' })
      corrigirPosicao(alvo, correcoes + 1)
    }
  }
  setTimeout(conferir, 120)
}
