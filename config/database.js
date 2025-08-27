// ===== config/database.js =====
const { MongoClient } = require('mongodb');

class Database {
    constructor() {
        this.client = null;
        this.db = null;
    }

    async conectar() {
        try {
            this.client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017');
            await this.client.connect();
            this.db = this.client.db(process.env.DB_NAME || 'mi_tienda_mvc');
            console.log('✅ Conectado a MongoDB');
            return this.db;
        } catch (error) {
            console.error('❌ Error de conexión a MongoDB:', error);
            throw error;
        }
    }

    async desconectar() {
        if (this.client) {
            await this.client.close();
            console.log('🔌 Desconectado de MongoDB');
        }
    }

    getDB() {
        if (!this.db) {
            throw new Error('Base de datos no conectada');
        }
        return this.db;
    }
}

// Singleton para la conexión
const database = new Database();
module.exports = database;