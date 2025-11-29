import { Link } from 'react-router-dom';
import { RUTAS } from '../../routes/routes.jsx';

function DashboardAdmin() {
    return (
        <div className="card">
            <h2>Panel de administración</h2>
            <p style={{ color: '#a0a3b1', fontSize: '0.9rem' }}>
                Desde aquí se gestionan mesas, menú, pedidos y usuarios.
                Por ahora se muestran datos estáticos; luego se conectará al backend.
            </p>

            <div className="mt-3 grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>
                <Link className="card" to={RUTAS.ADMIN_MESAS}>
                    <h3>Mesas</h3>
                    <p style={{ color: '#a0a3b1', fontSize: '0.85rem' }}>
                        Ver y actualizar el estado de las mesas.
                    </p>
                </Link>
                <Link className="card" to={RUTAS.ADMIN_MENU}>
                    <h3>Menú</h3>
                    <p style={{ color: '#a0a3b1', fontSize: '0.85rem' }}>
                        Configurar los platos ofrecidos.
                    </p>
                </Link>
                <Link className="card" to={RUTAS.ADMIN_USUARIOS}>
                    <h3>Usuarios</h3>
                    <p style={{ color: '#a0a3b1', fontSize: '0.85rem' }}>
                        Listado de clientes y roles.
                    </p>
                </Link>
            </div>
        </div>
    );
}

export default DashboardAdmin;
