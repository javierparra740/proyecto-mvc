// ===== utils/ApiResponse.js =====
class ApiResponse {
    constructor(statusCode, data, message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
        this.timestamp = new Date().toISOString();
    }

    static success(data, message = "Operación exitosa", statusCode = 200) {
        return new ApiResponse(statusCode, data, message);
    }

    static created(data, message = "Recurso creado exitosamente") {
        return new ApiResponse(201, data, message);
    }

    static error(message, statusCode = 500, data = null) {
        return new ApiResponse(statusCode, data, message);
    }

    static badRequest(message = "Petición inválida", data = null) {
        return new ApiResponse(400, data, message);
    }

    static unauthorized(message = "No autorizado") {
        return new ApiResponse(401, null, message);
    }

    static forbidden(message = "Acceso prohibido") {
        return new ApiResponse(403, null, message);
    }

    static notFound(message = "Recurso no encontrado") {
        return new ApiResponse(404, null, message);
    }

    static conflict(message = "Conflicto con el estado actual") {
        return new ApiResponse(409, null, message);
    }

    static tooManyRequests(message = "Demasiadas peticiones") {
        return new ApiResponse(429, null, message);
    }
}

export default ApiResponse;