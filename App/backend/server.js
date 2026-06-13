import dotenv from 'dotenv';
import app from './src/app.js';
import pool from './src/config/database.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {

        const connection = await pool.getConnection();

        console.log('Base de datos conectada correctamente');

        connection.release();

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en puerto ${PORT}`);
        });

    } catch (error) {
        console.error('Error conectando a MySQL:', error.message);
    }
};

startServer();