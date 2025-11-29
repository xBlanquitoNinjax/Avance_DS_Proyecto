import { useState } from 'react';
import './AuthTabs.css';
import '../pages/clienteDelivery/auth.css';
import { useAuth } from '../hooks/useAuth.js';
import { useNavigate } from 'react-router-dom';
import { RUTAS } from '../routes/routes.jsx';

function AuthTabs({ modo = 'delivery' }) {
    const [tab, setTab] = useState('login');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const [loginForm, setLoginForm] = useState({ email: '', clave: '' });
    const [regForm, setRegForm] = useState({
        nombre: '',
        email: '',
        dni: '',
        telefono: '',
        clave: ''
    });

    const handleLogin = async e => {
        e.preventDefault();
        await login(loginForm.email, loginForm.clave, modo === 'delivery' ? 'DELIVERY' : 'LOCAL');

        if (modo === 'delivery') {
            navigate(RUTAS.HOME_DELIVERY);
        } else {
            navigate(RUTAS.HOME_LOCAL);
        }
    };

    const handleRegister = async e => {
        e.preventDefault();
        await register(regForm, modo === 'delivery' ? 'DELIVERY' : 'LOCAL');

        alert('Usuario registrado localmente (mock). Luego se conectará al backend.');
        setTab('login');
        setLoginForm({ email: regForm.email, clave: regForm.clave });
    };

    return (
        <div className="auth-wrapper">
            <div className="card auth-card">
                <h2 className="text-center">
                    {modo === 'delivery' ? 'Cliente Delivery' : 'Cliente Local'}
                </h2>
                <p className="text-center" style={{ color: '#a0a3b1', fontSize: '0.85rem' }}>
                    Accede con tu correo y contraseña registrada.
                </p>

                <div className="auth-tabs-header">
                    <button
                        className={`auth-tab-btn ${tab === 'login' ? 'active' : ''}`}
                        onClick={() => setTab('login')}
                    >
                        Login
                    </button>
                    <button
                        className={`auth-tab-btn ${tab === 'register' ? 'active' : ''}`}
                        onClick={() => setTab('register')}
                    >
                        Registrar
                    </button>
                </div>

                {tab === 'login' ? (
                    <form onSubmit={handleLogin} className="grid" style={{ gap: '0.75rem' }}>
                        <div>
                            <label className="label">Correo electrónico</label>
                            <input
                                className="input"
                                type="email"
                                value={loginForm.email}
                                onChange={e =>
                                    setLoginForm(prev => ({ ...prev, email: e.target.value }))
                                }
                                required
                            />
                        </div>
                        <div>
                            <label className="label">Contraseña</label>
                            <input
                                className="input"
                                type="password"
                                value={loginForm.clave}
                                onChange={e =>
                                    setLoginForm(prev => ({ ...prev, clave: e.target.value }))
                                }
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary mt-2">
                            Iniciar sesión
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="grid" style={{ gap: '0.75rem' }}>
                        <div>
                            <label className="label">Nombre completo</label>
                            <input
                                className="input"
                                value={regForm.nombre}
                                onChange={e =>
                                    setRegForm(prev => ({ ...prev, nombre: e.target.value }))
                                }
                                required
                            />
                        </div>
                        <div>
                            <label className="label">Correo electrónico</label>
                            <input
                                className="input"
                                type="email"
                                value={regForm.email}
                                onChange={e =>
                                    setRegForm(prev => ({ ...prev, email: e.target.value }))
                                }
                                required
                            />
                        </div>
                        <div>
                            <label className="label">DNI</label>
                            <input
                                className="input"
                                value={regForm.dni}
                                onChange={e =>
                                    setRegForm(prev => ({ ...prev, dni: e.target.value }))
                                }
                                required
                            />
                        </div>
                        <div>
                            <label className="label">Teléfono</label>
                            <input
                                className="input"
                                value={regForm.telefono}
                                onChange={e =>
                                    setRegForm(prev => ({ ...prev, telefono: e.target.value }))
                                }
                            />
                        </div>
                        <div>
                            <label className="label">Contraseña</label>
                            <input
                                className="input"
                                type="password"
                                value={regForm.clave}
                                onChange={e =>
                                    setRegForm(prev => ({ ...prev, clave: e.target.value }))
                                }
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary mt-2">
                            Registrarme
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default AuthTabs;
