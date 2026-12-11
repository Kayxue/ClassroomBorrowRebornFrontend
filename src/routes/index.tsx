import { Title } from '@solidjs/meta';
import { useAuth } from '../Contexts/AuthContext';
import { Match, Switch } from 'solid-js';

export default function Home() {
  const auth = useAuth();

  return (
    <main class="flex flex-1 flex-col">
      <Title>首頁－教室借用系統</Title>
      <div class="flex flex-1 flex-col items-center justify-center">
        <h1 class="relative z-10 text-lg md:text-7xl  bg-clip-text bg-linear-to-b from-neutral-200 to-neutral-600  text-center font-sans font-bold mb-2">歡迎來到教室借用系統</h1>
        <p></p>
        <p class="text-neutral-500 max-w-lg mx-auto my-2 text-base text-center relative z-10">
          歡迎來到教室借用系統，請敬請的使用吧！！！
        </p>
        <Switch fallback={<button class="btn btn-success" onClick={() => document.getElementById("login_dialog").showModal()}>登入</button>}>
          <Match when={auth.isAuthenticated()}>
            <div class="flex space-x-3">
              <a class="btn btn-primary">教室列表</a>
              <a class="btn btn-primary">人員列表</a>
            </div>
          </Match>
        </Switch>
      </div>
    </main>
  );
}
