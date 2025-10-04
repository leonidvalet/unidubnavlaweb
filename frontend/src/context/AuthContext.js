import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isStaff, setIsStaff] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            axios.get('http://localhost:8000/api/auth/user/', {
                headers: { Authorization: `Bearer ${token}` }
            }).then(res => {
                setUser(res.data);
                setIsStaff(res.data.is_staff || false);
            }).catch(() => {
                localStorage.removeItem('token');
                setUser(null);
                setIsStaff(false);
            });
        }
    }, []);

    const login = async (username, password, navigate) => {
        try {
            const res = await axios.post('http://localhost:8000/api/auth/login/', { username, password });
            localStorage.setItem('token', res.data.access);
            const userRes = await axios.get('http://localhost:8000/api/auth/user/', {
                headers: { Authorization: `Bearer ${res.data.access}` }
            });
            setUser(userRes.data);
            setIsStaff(userRes.data.is_staff || false);
            navigate('/dashboard');
            return true; // Успешный логин
        } catch (err) {
            console.error('Login failed:', err);
            return false;
        }
    };

    const logout = (navigate) => {
        localStorage.removeItem('token');
        setUser(null);
        setIsStaff(false);
        navigate('/');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isStaff }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};