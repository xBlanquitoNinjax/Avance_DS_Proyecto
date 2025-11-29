import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { RUTAS } from "../routes/routes.jsx";
import logo from "../assets/images/logo.png"; // <-- RUTA CORREGIDA

function Navbar() {
    const { usuario, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate(RUTAS.INICIO);
    };

    const isAuthPage =
        location.pathname.startsWith("/delivery") ||
        location.pathname.startsWith("/local") ||
        location.pathname.startsWith("/admin");

    return (
        <header
            style={{
                padding: "0.9rem 1.75rem",
                borderBottom: "1px solid #1c2334",
                backdropFilter: "blur(12px)",
                background:
                    "linear-gradient(to right, rgba(5,6,10,0.85), rgba(7,9,18,0.92))",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            <Link
                to={RUTAS.INICIO}
                style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
            >
                <img src={logo} alt="Logo" style={{ width: 32, height: 32 }} />
                <div>
                    <div style={{ fontWeight: 700, fontSize: "1rem" }}>
                        UTEC Restaurant
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "#a0a3b1" }}>
                        Sistema de pedidos
                    </div>
                </div>
            </Link>

            {isAuthPage && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    {usuario && (
                        <span style={{ fontSize: "0.85rem", color: "#c3c6d5" }}>
              {usuario.nombre} · {usuario.tipoUsuario}
            </span>
                    )}

                    {usuario ? (
                        <button className="btn btn-outline" onClick={handleLogout}>
                            Cerrar sesión
                        </button>
                    ) : (
                        <Link to={RUTAS.INICIO} className="btn btn-outline">
                            Volver al inicio
                        </Link>
                    )}
                </div>
            )}
        </header>
    );
}

export default Navbar;
