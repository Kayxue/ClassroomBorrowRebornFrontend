import { createSignal, Match, Show, Switch } from "solid-js";

export function LoginDialog() {
  const [isSigningIn, setIsSigningIn] = createSignal(false);

  return (
    <dialog id="login_dialog" class="modal">
      <div class="modal-box">
        <Switch>
          <Match when={isSigningIn()}>
            <h3 class="font-bold text-2xl">登入中...</h3>
          </Match>
          <Match when={!isSigningIn()}>
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </form>

            <h3 class="font-bold text-2xl">登入</h3>
            <p class="py-2">登入系統以進行更多操作</p>
            <div class="flex flex-col w-fill space-y-3">
              <input type="email" placeholder="Email..." class="input w-full" />
              <input
                type="password"
                placeholder="Password..."
                class="input w-full"
              />
              <button class="btn btn-success">登入</button>
            </div>
          </Match>
        </Switch>
      </div>
      <Show when={!isSigningIn()}>
        <form method="dialog" class="modal-backdrop">
          <button>close</button>
        </form>
      </Show>
    </dialog>
  );
}
