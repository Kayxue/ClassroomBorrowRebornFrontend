import { action, createContext, createMemo, createSignal, latest, onSettled, ParentProps, useContext } from "solid-js";

type AuthContextType = {
    user: () => any | null;
    isAuthenticated: () => boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>()

export function AuthProvider(props: ParentProps) {
    const session = createMemo(async () => {
        // const response = await fetch("", { credentials: "include" });
        // if (!response.ok) return null;

        // const data = await response.json();
        const data = null
        return data;
    })

    const login = action(async function* (email, password) {
        console.log("w")
    })

    const logout = action(async function* () {
        console.log("w")
    })

    const user = () => session();

    const isAuthenticated = () => user() !== null;

    return <AuthContext value={{
        user,
        isAuthenticated,
        login,
        logout,
    }}>{props.children}</AuthContext>
}

export function useAuth() {
    return useContext(AuthContext);
}