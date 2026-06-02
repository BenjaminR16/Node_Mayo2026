import mongoose from '../config/db.config.js'

const modelName = 'users';

const userSchema = new mongoose.Schema({
    nombre: String,
    password: String,
    email: {
        type: String,
        unique: true
    }
}, {
    collection: 'users'
});

export function model() {
    if (mongoose.models[modelName]) {
        return mongoose.models[modelName];
    }

    return mongoose.model(modelName, userSchema);
}