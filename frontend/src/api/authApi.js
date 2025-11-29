// MOCK: ahora no llama a backend. Solo mantiene la firma.
export async function loginApi({ email, clave, rol }) {
    return {
        id: 1,
        nombre: email.split('@')[0],
        email,
        tipoUsuario: rol,
        dni: '00000000'
    };
}

export async function registerApi(datos) {
    return {
        id: Date.now(),
        ...datos
    };
}
