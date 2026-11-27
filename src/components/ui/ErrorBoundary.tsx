import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Container } from './Container'
import { Button, ButtonLink } from './Button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Erro inesperado na aplicação', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Container className="flex min-h-[70svh] flex-col items-start justify-center py-20">
          <p className="label text-accent">Algo saiu do eixo</p>
          <h1 className="mt-5 max-w-2xl text-display-sm">A página não carregou como deveria.</h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            Nada foi perdido. Recarregue a página ou fale com a gente pelo WhatsApp se o problema
            continuar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => window.location.reload()}>Recarregar página</Button>
            <ButtonLink to="/estoque" variant="outline">
              Voltar ao acervo
            </ButtonLink>
          </div>
        </Container>
      )
    }

    return this.props.children
  }
}
