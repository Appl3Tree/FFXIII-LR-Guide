import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ViewBoundaryProps {
  children: ReactNode;
  viewName?: string;
  onReturnHub?: () => void;
}

interface ViewBoundaryState {
  hasError: boolean;
}

export class ViewBoundary extends Component<ViewBoundaryProps, ViewBoundaryState> {
  state: ViewBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ViewBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Handled by fallback UI
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <section
        role="alert"
        className="lr-plate p-6 my-4 max-w-xl mx-auto text-center space-y-4"
      >
        <div className="inline-flex items-center justify-center w-10 h-10 bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson-strong)] border border-[var(--border-crimson)]">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-display font-bold text-[var(--text-primary)]">
          Unable to load {this.props.viewName ?? 'this section'}
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Your saved checklist progress is safe. Try reloading this section or returning to the
          Doomsday Hub.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={this.handleRetry}
            className="lr-touch-target lr-bevel-cta px-4 py-2 text-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          {this.props.onReturnHub && (
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onReturnHub?.();
              }}
              className="lr-touch-target px-4 py-2 text-sm font-clock font-semibold uppercase tracking-wider lr-btn-ghost"
            >
              Return to Hub
            </button>
          )}
        </div>
      </section>
    );
  }
}
