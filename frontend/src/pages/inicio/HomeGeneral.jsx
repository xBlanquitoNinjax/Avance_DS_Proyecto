import { useNavigate } from 'react-router-dom';
import { RUTAS } from '../../routes/routes.jsx';

function HomeGeneral() {
    const navigate = useNavigate();

    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)',
                gap: '2rem',
                alignItems: 'center'
            }}
        >
            <div>
                <h1 style={{ fontSize: '2.1rem', marginBottom: '0.5rem' }}>
                    Sistema de pedidos para restaurante
                </h1>
                <p style={{ color: '#b3b7c7', maxWidth: 520 }}>
                    Desde aquí podrás gestionar pedidos de clientes en salón y delivery,
                    así como el panel de administración (mesas, menú y usuarios).
                    Por ahora todo funciona en modo demostración (sin backend).
                </p>

                <div className="mt-4 grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: '0.8rem' }}>
                    <button className="btn btn-primary" onClick={() => navigate(RUTAS.HOME_DELIVERY)}>
                        Cliente Delivery
                    </button>
                    <button className="btn btn-outline" onClick={() => navigate(RUTAS.HOME_LOCAL)}>
                        Cliente Local
                    </button>
                    <button className="btn btn-outline" onClick={() => navigate(RUTAS.ADMIN_DASHBOARD)}>
                        Administrador
                    </button>
                </div>
            </div>

            <div className="card">
                <h3>Resumen rápido</h3>
                <ul style={{ fontSize: '0.9rem', color: '#c3c6d5' }}>
                    <li>Clientes Delivery: menú, carrito y seguimiento de pedido.</li>
                    <li>Clientes Locales: selección de mesa, pedido y pago.</li>
                    <li>Panel Admin: vista general, control de mesas, menú y usuarios.</li>
                </ul>
            </div>
        </div>
    );
}

export default HomeGeneral;
