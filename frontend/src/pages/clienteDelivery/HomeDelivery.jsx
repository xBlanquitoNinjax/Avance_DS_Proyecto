import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import "./auth.css";

export default function HomeDelivery() {
    const { usuario } = useAuth();

    return (
        <div className="auth-container">
            {!usuario ? (
                <div className="auth-card">
                    <h2>¡Bienvenido a UTEC Restaurant!</h2>
                    <p>Para hacer tus pedidos, inicia sesión o crea tu cuenta.</p>

                    <div className="auth-btn-group">
                        <Link className="btn-primary" to="/delivery/login">
                            Iniciar sesión
                        </Link>

                        <Link className="btn-secondary" to="/delivery/register">
                            Crear cuenta
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="auth-card">
                    <h2>Hola, {usuario.nombre}</h2>
                    <p>Selecciona una opción</p>

                    <div className="auth-btn-group">
                        <Link className="btn-primary" to="/delivery/menu">
                            Ver menú
                        </Link>

                        <Link className="btn-secondary" to="/delivery/carrito">
                            Mi carrito
                        </Link>

                        <Link className="btn-outline" to="/delivery/estado">
                            Estado de mi pedido
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
