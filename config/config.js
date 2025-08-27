
const config = {
    development: {
        mongodb: {
            uri: process.env.MONGODB_URI || 'mongodb://localhost:27017',
            dbName: process.env.DB_NAME || 'mi_tienda_dev'
        },
        server: {
            port: parseInt(process.env.PORT) || 3000,
            cors: {
                origin: ['http://localhost:3000', 'http://localhost:3001'],
                credentials: true
            }
        },
        jwt: {
            secret: process.env.JWT_SECRET || 'mi_secreto_jwt_dev',
            expiresIn: '12h'
        },
        redis: {
            host: process.env.REDIS_HOST || 'localhost',
            port: parseInt(process.env.REDIS_PORT) || 6379,
            password: process.env.REDIS_PASSWORD || null
        }
    },
    production: {
        mongodb: {
            uri: process.env.MONGODB_URI || (() => {
                throw new Error('MONGODB_URI es requerido en producción');
            })(),
            dbName: process.env.DB_NAME || (() => {
                throw new Error('DB_NAME es requerido en producción');
            })()
        },
        server: {
            port: parseInt(process.env.PORT) || 8080,
            cors: {
                origin: process.env.ALLOWED_ORIGINS?.split(',').filter(origin => origin.trim()) || [],
                credentials: true
            }
        },
        jwt: {
            secret: process.env.JWT_SECRET || (() => {
                throw new Error('JWT_SECRET es requerido en producción');
            })(),
            expiresIn: '1h'
        },
        redis: {
            host: process.env.REDIS_HOST || 'localhost',
            port: parseInt(process.env.REDIS_PORT) || 6379,
            password: process.env.REDIS_PASSWORD || null
        }
    }
};

// Validación adicional para producción
if (process.env.NODE_ENV === 'production') {
    const requiredVars = ['MONGODB_URI', 'DB_NAME', 'JWT_SECRET'];
    const missingVars = requiredVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
        throw new Error(`Variables de entorno faltantes en producción: ${missingVars.join(', ')}`);
    }
}

export default config[process.env.NODE_ENV || 'development'];