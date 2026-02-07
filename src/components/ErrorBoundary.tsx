import { Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white flex items-center justify-center">
          <div className="container mx-auto px-4 text-center max-w-lg">
            <AlertTriangle size={64} className="mx-auto text-amber-300/60 mb-6" />
            <h1 className="cinzel-font text-3xl font-bold text-amber-300 mb-4">
              Something Went Wrong
            </h1>
            <p className="cormorant-font text-lg text-slate-400 mb-8">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-300 text-slate-900 rounded-lg hover:bg-amber-400 transition-colors cinzel-font font-semibold"
              >
                <RefreshCw size={20} />
                Refresh Page
              </button>
              <a
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-amber-300/40 text-amber-300 rounded-lg hover:bg-amber-300/10 transition-colors cormorant-font"
              >
                <Home size={20} />
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
