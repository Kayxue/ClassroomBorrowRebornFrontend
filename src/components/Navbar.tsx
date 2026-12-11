import { Loading, Show } from "solid-js";
import { useAuth } from "../Contexts/AuthContext"
import { useLocation } from "@solidjs/router";
import { paths } from "../router";

export function Navbar() {
    const auth = useAuth();
    const location = useLocation()

    return (
        <div class="navbar bg-base-100 shadow-sm">
            <div class="navbar-start ml-2 space-x-2">
                <a class="text-xl" href={paths()}>
                    教室借用系統
                </a>
                <ul class="menu menu-horizontal space-x-1">
                    <li><a href={paths()}>首頁</a></li>
                    <li><a href={paths.classroom()}>教室列表</a></li>
                    <li><a href={paths.user()}>人員列表</a></li>
                </ul>
            </div>

            <div class="navbar-end mr-2">
                <Loading fallback={<div class="skeleton h-4 w-8"></div>}>
                    <Show when={auth.isAuthenticated()} fallback={<button class="btn btn-success" onClick={() => document.getElementById("login_dialog").showModal()}>登入</button>}>
                        <div class="dropdown dropdown-end">
                            <div tabindex={0} role="button" class="btn btn-ghost btn-circle avatar">
                                <div class="w-10 rounded-full">
                                    <img
                                        alt="Tailwind CSS Navbar component"
                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                                </div>
                            </div>
                            <ul
                                tabindex={-1}
                                class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li>
                                    <a>
                                        Profile
                                    </a>
                                </li>
                                <li><a>Logout</a></li>
                            </ul>
                        </div>
                    </Show>
                </Loading>
            </div>
        </div>
    )
}