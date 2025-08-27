// ===== utils/logger.js =====
class Logger {
    static info(mensaje, datos = null) {
        console.log(`[INFO] ${new Date().toISOString()}: ${mensaje}`);
        if (datos) console.log(datos);
    }

    static error(mensaje, error = null) {
        console.error(`[ERROR] ${new Date().toISOString()}: ${mensaje}`);
        if (error) console.error(error);
    }

    static warn(mensaje, datos = null) {
        console.warn(`[WARN] ${new Date().toISOString()}: ${mensaje}`);
        if (datos) console.warn(datos);
    }

    static debug(mensaje, datos = null) {
        if (process.env.NODE_ENV === 'development') {
            console.log(`[DEBUG] ${new Date().toISOString()}: ${mensaje}`);
            if (datos) console.log(datos);
        }
    }
}

export default Logger;