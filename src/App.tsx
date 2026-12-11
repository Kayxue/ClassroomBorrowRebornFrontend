import { Title } from '@solidjs/meta';
import { Loading } from 'solid-js';
import { paths, Router } from './router';
import './App.css';
import { AuthProvider } from './Contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { LoginDialog } from './components/LoginDialog';

export default function App() {
  return (
    <Router>
      {(props) => (
        <AuthProvider>
          <Title>教室借用系統</Title>
          <Navbar />
          <Loading fallback={<main class="px-4 py-12">Loading…</main>}>
            {props.children}
          </Loading>
          <LoginDialog />
        </AuthProvider>
      )}
    </Router>
  );
}
