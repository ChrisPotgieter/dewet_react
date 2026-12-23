import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { error: Error | null };

/** Shows the error message instead of a blank page if something below it crashes while rendering. */
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Render error:", error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div style={{ padding: "2rem", color: "#fff", fontFamily: "Inter, sans-serif", maxWidth: 720 }}>
        <h2 style={{ marginBottom: "0.5rem" }}>Something went wrong</h2>
        <pre style={{ whiteSpace: "pre-wrap", color: "#ff8a8a", marginBottom: "1rem" }}>{error.message}</pre>
        <button onClick={() => window.location.reload()} style={{ padding: "8px 14px", cursor: "pointer" }}>
          Reload page
        </button>
      </div>
    );
  }
}
