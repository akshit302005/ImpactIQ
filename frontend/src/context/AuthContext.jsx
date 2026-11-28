import { createContext, useContext, useEffect, useState } from "react";
import {
    getUserProfile,
    loginUser,
    signupUser,
    updateUserProfile,
} from "../api/repositoryApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("impactiq_token");
        if (!token) {
            setLoading(false);
            return;
        }

        getUserProfile()
            .then((data) => setUser(data))
            .catch(() => {
                localStorage.removeItem("impactiq_token");
                setUser(null);
            })
            .finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        const data = await loginUser({ email, password });
        localStorage.setItem("impactiq_token", data.token);
        setUser(data.user);
        return data.user;
    };

    const signup = async ({ name, email, password, role }) => {
        const data = await signupUser({ name, email, password, role });
        localStorage.setItem("impactiq_token", data.token);
        setUser(data.user);
        return data.user;
    };

    const updateProfile = async ({ name, role }) => {
        const updated = await updateUserProfile({ name, role });
        setUser(updated);
        return updated;
    };

    const logout = () => {
        localStorage.removeItem("impactiq_token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, loading, login, signup, updateProfile, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);