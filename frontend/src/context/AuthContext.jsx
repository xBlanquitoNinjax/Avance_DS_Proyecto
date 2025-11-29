import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const STORAGE_KEY = 'restaurant-auth-user';

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            setUsuario(JSON.parse(saved));
        }
    }, []);

    useEffect(() => {
        if (usuario) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(usuario));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, [usuario]);

    const login = async (email, clave, tipoUsuario) => {
        // MOCK: cualquier combinación es válida.
        const mockUser = {
            id: 1,
            nombre: email.split('@')[0],
            email,
            tipoUsuario,
            dni: '00000000'
        };
        setUsuario(mockUser);
        return mockUser;
    };

    const register = async (datos, tipoUsuario) => {
        const mockUser = {
            id: Date.now(),
            nombre: datos.nombre,
            email: datos.email,
            dni: datos.dni,
            telefono: datos.telefono,
            tipoUsuario
        };
        setUsuario(mockUser);
        return mockUser;
    };

    const logout = () => {
        setUsuario(null);
    };

    return (
        <AuthContext.Provider value={{ usuario, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
