const config = {
    development: {
        mongodb: {
            uri: process.env.MONGODB_URI || 'mongodb://localhost:27017',
            dbName: process.env.DB_NAME || 'mi_tienda_dev'
        },
        server: {
            port: process.env.PORT || 3000,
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
            port: process.env.REDIS_PORT || 6379,
            password: process.env.REDIS_PASSWORD || null
        }
    },
    production: {
        mongodb: {
            uri: process.env.MONGODB_URI,
            dbName: process.env.DB_NAME
        },
        server: {
            port: process.env.PORT || 8080,
            cors: {
                origin: process.env.ALLOWED_ORIGINS?.split(',') || [],
                credentials: true
            }
        },
        jwt: {
            secret: process.env.JWT_SECRET,
            expiresIn: '1h'
        },
        redis: {
            host: process.env.REDIS_HOST,
            port: process.env.REDIS_PORT,
            password: process.env.REDIS_PASSWORD
        }
    }
};

export default config[process.env.NODE_ENV || 'development'];