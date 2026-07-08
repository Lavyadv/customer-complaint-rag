import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // preserve for debugging
    this.setState({ error, info });
    // also log to console
    // eslint-disable-next-line no-console
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    const { error, info } = this.state;
    if (error) {
      return (
        <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
          <h2 style={{ color: "#b91c1c" }}>An error occurred</h2>
          <pre style={{ whiteSpace: "pre-wrap", color: "#111" }}>
            {error && error.toString()}
            {info && info.componentStack}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}
