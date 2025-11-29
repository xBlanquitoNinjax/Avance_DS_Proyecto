import { useContext } from 'react';
import { CarritoContext } from '../context/CarritoContext.jsx';

export function useCarrito() {
    return useContext(CarritoContext);
}
