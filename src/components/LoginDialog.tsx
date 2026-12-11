export function LoginDialog() {
    return (
        <dialog id="login_dialog" class="modal">
            <div class="modal-box">
                <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                    <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                </form>

                <h3 class="font-bold text-2xl">登入</h3>
                <p class="py-2">登入系統以進行更多操作</p>
                <div class="flex flex-col w-fill space-y-3">
                    <input type="email" placeholder="Email..." class="input w-full" />
                    <input type="password" placeholder="Password..." class="input w-full" />
                    
                </div>
            </div>
            <form method="dialog" class="modal-backdrop">
                <button>close</button>
            </form>
        </dialog>
    )
}