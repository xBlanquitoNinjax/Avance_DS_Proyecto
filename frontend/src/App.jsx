import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { RUTAS } from './routes/routes.jsx';

import HomeGeneral from './pages/inicio/HomeGeneral.jsx';

// Cliente Delivery
import HomeDelivery from './pages/clienteDelivery/HomeDelivery.jsx';
import LoginDelivery from './pages/clienteDelivery/LoginDelivery.jsx';
import MenuDelivery from './pages/clienteDelivery/MenuDelivery.jsx';
import CarritoDelivery from './pages/clienteDelivery/CarritoDelivery.jsx';
import PagoDelivery from './pages/clienteDelivery/PagoDelivery.jsx';
import TrackingPedido from './pages/clienteDelivery/TrackingPedido.jsx';

// Cliente Local
import HomeMesa from './pages/clienteLocal/SeleccionarMesa.jsx';
import DNIconfirmacionMesa from './pages/clienteLocal/DNIConfirmacionMesa.jsx';
import MenuMesa from './pages/clienteLocal/MenuMesa.jsx';
import CarritoMesa from './pages/clienteLocal/CarritoMesa.jsx';
import PagoMesa from './pages/clienteLocal/PagoMesa.jsx';

// Admin
import DashboardAdmin from './pages/admin/DashboardAdmin.jsx';
import GestionMenu from './pages/admin/GestionMenu.jsx';
import GestionMesas from './pages/admin/GestionMesas.jsx';
import GestionPedidosDelivery from './pages/admin/GestionPedidosDelivery.jsx';
import GestionPedidosLocal from './pages/admin/GestionPedidosLocal.jsx';
import GestionUsuarios from './pages/admin/GestionUsuarios.jsx';
import VerificarDNI from './pages/admin/VerificarDNI.jsx';

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <main className="app-main">
                <Routes>
                    <Route path={RUTAS.INICIO} element={<HomeGeneral />} />

                    {/* Cliente Delivery */}
                    <Route path={RUTAS.HOME_DELIVERY} element={<HomeDelivery />} />
                    <Route path={RUTAS.LOGIN_DELIVERY} element={<LoginDelivery />} />
                    <Route path={RUTAS.MENU_DELIVERY} element={<MenuDelivery />} />
                    <Route path={RUTAS.CARRITO_DELIVERY} element={<CarritoDelivery />} />
                    <Route path={RUTAS.PAGO_DELIVERY} element={<PagoDelivery />} />
                    <Route path={RUTAS.TRACKING_DELIVERY} element={<TrackingPedido />} />

                    {/* Cliente Local */}
                    <Route path={RUTAS.HOME_LOCAL} element={<HomeMesa />} />
                    <Route
                        path={RUTAS.CONFIRMAR_DNI_MESA}
                        element={<DNIconfirmacionMesa />}
                    />
                    <Route path={RUTAS.MENU_MESA} element={<MenuMesa />} />
                    <Route path={RUTAS.CARRITO_MESA} element={<CarritoMesa />} />
                    <Route path={RUTAS.PAGO_MESA} element={<PagoMesa />} />

                    {/* Admin */}
                    <Route path={RUTAS.ADMIN_DASHBOARD} element={<DashboardAdmin />} />
                    <Route path={RUTAS.ADMIN_MESAS} element={<GestionMesas />} />
                    <Route path={RUTAS.ADMIN_MENU} element={<GestionMenu />} />
                    <Route
                        path={RUTAS.ADMIN_PEDIDOS_DELIVERY}
                        element={<GestionPedidosDelivery />}
                    />
                    <Route
                        path={RUTAS.ADMIN_PEDIDOS_LOCAL}
                        element={<GestionPedidosLocal />}
                    />
                    <Route path={RUTAS.ADMIN_USUARIOS} element={<GestionUsuarios />} />
                    <Route path={RUTAS.ADMIN_VERIFICAR_DNI} element={<VerificarDNI />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
