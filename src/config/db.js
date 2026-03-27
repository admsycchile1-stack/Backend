const mysql = require('mysql2/promise');
require('dotenv').config();

// Creamos un Pool de conexiones a la base de datos
// Un pool es más eficiente porque permite manejar múltiples peticiones a la vez
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'test',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Probamos la conexión automáticamente
pool.getConnection()
    .then(connection => {
        console.log('✅ Conexión a la base de datos MySQL exitosa.');
        connection.release();
    })
    .catch(error => {
        console.error('❌ Error de conexión a la base de datos:', error.message);
        console.log('⚠️  Asegúrate de que MySQL esté encendido y que las contraseñas en el archivo .env sean correctas.');
    });

module.exports = pool;
