import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Something went wrong while loading AgriConnect.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="section grid min-h-screen place-items-center">
          <div className="glass max-w-xl rounded-2xl p-6 text-center">
            <h1 className="page-title">AgriConnect could not load this page</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{this.state.message}</p>
            <button className="btn-primary mt-5" onClick={() => window.location.assign('/')}>Go to home</button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppErrorBoundary>
  </React.StrictMode>
);
