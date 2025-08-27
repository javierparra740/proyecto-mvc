// ===== views/ResponseView.js =====
class ResponseView {
    static success(data, message = 'Operación exitosa', statusCode = 200) {
        return {
            success: true,
            message,
            data,
            timestamp: new Date().toISOString()
        };
    }

    static error(message, statusCode = 500, errors = null) {
        return {
            success: false,
            message,
            errors,
            timestamp: new Date().toISOString()
        };
    }

    static paginated(data, pagination, message = 'Datos obtenidos exitosamente') {
        return {
            success: true,
            message,
            data: data.documentos,
            pagination: {
                currentPage: data.paginaActual,
                totalPages: data.totalPaginas,
                totalItems: data.totalDocumentos,
                itemsPerPage: data.limite
            },
            timestamp: new Date().toISOString()
        };
    }
}

export default ResponseView;