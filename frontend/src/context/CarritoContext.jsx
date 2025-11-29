import { createContext, useState, useMemo } from 'react';

export const CarritoContext = createContext(null);

export function CarritoProvider({ children }) {
    const [items, setItems] = useState([]);
    const [mesaSeleccionada, setMesaSeleccionada] = useState(null);

    const agregarItem = item => {
        setItems(prev => {
            const existente = prev.find(p => p.id === item.id);
            if (existente) {
                return prev.map(p =>
                    p.id === item.id ? { ...p, cantidad: p.cantidad + 1 } : p
                );
            }
            return [...prev, { ...item, cantidad: 1 }];
        });
    };

    const actualizarCantidad = (id, nuevaCantidad) => {
        setItems(prev =>
            prev
                .map(item =>
                    item.id === id ? { ...item, cantidad: Math.max(1, nuevaCantidad) } : item
                )
                .filter(item => item.cantidad > 0)
        );
    };

    const eliminarItem = id => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const vaciarCarrito = () => setItems([]);

    const total = useMemo(
        () => items.reduce((acc, el) => acc + el.precio * el.cantidad, 0),
        [items]
    );

    return (
        <CarritoContext.Provider
            value={{
                items,
                total,
                agregarItem,
                actualizarCantidad,
                eliminarItem,
                vaciarCarrito,
                mesaSeleccionada,
                setMesaSeleccionada
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
}
