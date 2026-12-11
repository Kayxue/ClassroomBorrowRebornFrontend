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
          <div class="flex min-h-dvh flex-col">
            <Navbar />
            <div class="flex flex-1 flex-col">
              <Loading>
                {props.children}
              </Loading>
            </div>
          </div>
          <LoginDialog />
        </AuthProvider>
      )}
    </Router>
  );
}
