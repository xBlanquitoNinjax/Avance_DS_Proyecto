package com.restaurant.serviceImpl;

import com.restaurant.dto.PagoDTO;
import com.restaurant.entity.Pago;
import com.restaurant.entity.Pedido;
import com.restaurant.repository.PagoRepository;
import com.restaurant.repository.PedidoRepository;
import com.restaurant.service.PagoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PagoServiceImpl implements PagoService {

    private final PagoRepository pagoRepository;
    private final PedidoRepository pedidoRepository;

    @Override
    public Pago registrarPago(PagoDTO dto) {

        Pedido pedido = pedidoRepository.findById(dto.getPedidoId())
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));

        Pago pago = Pago.builder()
                .pedido(pedido)
                .metodo(dto.getMetodo())
                .monto(dto.getMonto())
                .estado("PENDIENTE")
                .autorizado(false)
                .fecha(LocalDateTime.now())
                .build();

        return pagoRepository.save(pago);
    }

    @Override
    public List<Pago> listarPendientes() {
        return pagoRepository.findByEstado("PENDIENTE");
    }

    @Override
    public Pago actualizarEstado(Long id, String estado) {
        Pago pago = pagoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pago no encontrado"));

        pago.setEstado(estado);
        return pagoRepository.save(pago);
    }

    @Override
    public Pago autorizarPago(Long id, boolean autorizado) {

        Pago pago = pagoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pago no encontrado"));

        pago.setAutorizado(autorizado);

        if (autorizado) {
            pago.setEstado("APROBADO");
        } else {
            pago.setEstado("RECHAZADO");
        }

        return pagoRepository.save(pago);
    }
}
