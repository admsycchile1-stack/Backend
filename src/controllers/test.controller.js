const pool = require('../config/db');

// Controlador para verificar si todo está bien
const testConnection = async (req, res) => {
    try {
        // Hacemos una consulta simple para comprobar que la DB responde
        const [rows] = await pool.query('SELECT 1 + 1 AS solucion');
        
        // Respondemos al cliente (navegador o frontend)
        res.json({
            exito: true,
            mensaje: 'El backend está funcionando. ¡Conectado a MySQL!',
            datos: rows
        });
    } catch (error) {
        console.error('Error en la ruta de prueba:', error);
        res.status(500).json({
            exito: false,
            mensaje: 'Error: No se pudo conectar a la base de datos.',
            error: error.message
        });
    }
};

module.exports = {
    testConnection
};
