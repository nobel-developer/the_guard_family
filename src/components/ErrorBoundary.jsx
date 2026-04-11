import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  componentDidCatch(error, errorInfo) {
    console.error('CMS Editor Error:', error, errorInfo)
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 40, color: 'red', background: '#fee', border: '1px solid #fcc', borderRadius: 8, margin: 20 }}>
          <h2 style={{ marginTop: 0 }}>CMS Editor crashed</h2>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, background: 'white', padding: 12, borderRadius: 4 }}>
            {this.state.error?.toString()}
          </pre>
          <p>Check browser console (F12) for full stack trace.</p>
          <button onClick={() => window.location.reload()} style={{ marginTop: 12, padding: '8px 16px', background: '#1A3C2E', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
            Reload Page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

