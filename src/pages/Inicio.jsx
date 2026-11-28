import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Abertura from '../components/secoes/Abertura'
import SobreMim from '../components/secoes/SobreMim'
import AlemDaTecnologia from '../components/secoes/AlemDaTecnologia'
import Trajetoria from '../components/secoes/Trajetoria'
import Tecnologias from '../components/secoes/Tecnologias'
import Projetos from '../components/secoes/Projetos'
import Analises from '../components/secoes/Analises'
import Estudos from '../components/secoes/Estudos'
import Contato from '../components/secoes/Contato'
import { irParaSecao } from '../config/site'

// página inicial
export default function Inicio() {
  const [params] = useSearchParams()
  const secao = params.get('secao')

  useEffect(() => {
    if (!secao) return
    const id = setTimeout(() => irParaSecao(secao), 80)
    return () => clearTimeout(id)
  }, [secao])

  useEffect(() => {
    document.title = 'Manuella Santos Cruz · Ciência de Dados'
  }, [])

  return (
    <>
      <Abertura />
      <SobreMim />
      <AlemDaTecnologia />
      <Trajetoria />
      <Tecnologias />
      <Projetos />
      <Analises />
      <Estudos />
      <Contato />
    </>
  )
}
