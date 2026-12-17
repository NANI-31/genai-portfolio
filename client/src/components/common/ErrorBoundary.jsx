import { Component } from 'react'
import { EditorialButton } from '@/components/ui/button'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="sonder-container flex min-h-screen flex-col items-center justify-center gap-4 py-20 text-center">
          <p className="sonder-eyebrow text-burgundy">Render Fallback</p>
          <h1 className="font-serif text-4xl font-bold text-forest-deep">
            Something shifted unexpectedly.
          </h1>
          <EditorialButton onClick={() => window.location.reload()}>
            Reload Portfolio
          </EditorialButton>
        </div>
      )
    }

    return this.props.children
  }
}
