// ===== models/BaseModel.js =====
import { ObjectId } from 'mongodb';
import { getDB } from '../config/database.js';

class BaseModel {
    constructor(collectionName) {
        this.collectionName = collectionName;
        this.collection = null;
    }

    // Obtener la colección
    getCollection() {
        if (!this.collection) {
            const db = getDB();
            this.collection = db.collection(this.collectionName);
        }
        return this.collection;
    }

    // Validar ObjectId
    isValidObjectId(id) {
        return ObjectId.isValid(id);
    }

    // Crear documento
    async create(data) {
        try {
            const collection = this.getCollection();
            const documento = {
                ...data,
                fechaCreacion: new Date(),
                fechaActualizacion: new Date()
            };
            const resultado = await collection.insertOne(documento);
            return await this.findById(resultado.insertedId);
        } catch (error) {
            throw new Error(`Error al crear documento: ${error.message}`);
        }
    }

    // Crear múltiples documentos
    async createMany(documents) {
        try {
            const collection = this.getCollection();
            const documentos = documents.map(doc => ({
                ...doc,
                fechaCreacion: new Date(),
                fechaActualizacion: new Date()
            }));
            const resultado = await collection.insertMany(documentos);
            return resultado;
        } catch (error) {
            throw new Error(`Error al crear documentos: ${error.message}`);
        }
    }

    // Buscar todos
    async findAll(filtro = {}, opciones = {}) {
        try {
            const collection = this.getCollection();
            const cursor = collection.find(filtro, opciones);
            return await cursor.toArray();
        } catch (error) {
            throw new Error(`Error al buscar documentos: ${error.message}`);
        }
    }

    // Buscar por ID
    async findById(id) {
        try {
            if (!this.isValidObjectId(id)) {
                throw new Error('ID no válido');
            }
            const collection = this.getCollection();
            return await collection.findOne({ _id: new ObjectId(id) });
        } catch (error) {
            throw new Error(`Error al buscar por ID: ${error.message}`);
        }
    }

    // Buscar uno
    async findOne(filtro) {
        try {
            const collection = this.getCollection();
            return await collection.findOne(filtro);
        } catch (error) {
            throw new Error(`Error al buscar documento: ${error.message}`);
        }
    }

    // Actualizar por ID
    async updateById(id, actualizacion) {
        try {
            if (!this.isValidObjectId(id)) {
                throw new Error('ID no válido');
            }
            const collection = this.getCollection();
            const datos = {
                ...actualizacion,
                fechaActualizacion: new Date()
            };
            const resultado = await collection.updateOne(
                { _id: new ObjectId(id) },
                { $set: datos }
            );
            return resultado.modifiedCount > 0 ? await this.findById(id) : null;
        } catch (error) {
            throw new Error(`Error al actualizar: ${error.message}`);
        }
    }

    // Actualizar múltiples
    async updateMany(filtro, actualizacion) {
        try {
            const collection = this.getCollection();
            const datos = {
                ...actualizacion,
                fechaActualizacion: new Date()
            };
            return await collection.updateMany(filtro, { $set: datos });
        } catch (error) {
            throw new Error(`Error al actualizar múltiples: ${error.message}`);
        }
    }

    // Eliminar por ID
    async deleteById(id) {
        try {
            if (!this.isValidObjectId(id)) {
                throw new Error('ID no válido');
            }
            const collection = this.getCollection();
            const resultado = await collection.deleteOne({ _id: new ObjectId(id) });
            return resultado.deletedCount > 0;
        } catch (error) {
            throw new Error(`Error al eliminar: ${error.message}`);
        }
    }

    // Eliminar múltiples
    async deleteMany(filtro) {
        try {
            const collection = this.getCollection();
            return await collection.deleteMany(filtro);
        } catch (error) {
            throw new Error(`Error al eliminar múltiples: ${error.message}`);
        }
    }

    // Contar documentos
    async count(filtro = {}) {
        try {
            const collection = this.getCollection();
            return await collection.countDocuments(filtro);
        } catch (error) {
            throw new Error(`Error al contar: ${error.message}`);
        }
    }

    // Paginación
    async paginate(filtro = {}, pagina = 1, limite = 10, ordenar = {}) {
        try {
            const collection = this.getCollection();
            const saltar = (pagina - 1) * limite;

            const documentos = await collection
                .find(filtro)
                .sort(ordenar)
                .skip(saltar)
                .limit(limite)
                .toArray();

            const total = await this.count(filtro);

            return {
                documentos,
                paginaActual: pagina,
                totalPaginas: Math.ceil(total / limite),
                totalDocumentos: total,
                limite
            };
        } catch (error) {
            throw new Error(`Error en paginación: ${error.message}`);
        }
    }
}

export default BaseModel;