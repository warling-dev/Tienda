const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(bodyParser.json());

// Configuración de la conexión a la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'tienda'
});

// Conexión a la base de datos
db.connect(err => {
    if (err) {
        console.error('Error al conectar a la base de datos:', err);
        return;
    }
    console.log('Conexión exitosa a la base de datos.');
});

// Ruta para obtener todos los artículos
app.get('/api/articulos', (req, res) => {
    const query = 'SELECT * FROM articulos';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener los artículos:', err);
            res.status(500).send('Error al obtener los artículos');
            return;
        }
        res.json(results);
    });
});

// Ruta para agregar un nuevo artículo
app.post('/api/articulos', (req, res) => {
    const { nombre, descripcion, precio, disponibilidad, tipo, imagen_url } = req.body;
    const query = 'INSERT INTO articulos (nombre, descripcion, precio, disponibilidad, tipo, imagen_url) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(query, [nombre, descripcion, precio, disponibilidad, tipo, imagen_url], (err, result) => {
        if (err) {
            console.error('Error al agregar el artículo:', err);
            res.status(500).send('Error al agregar el artículo');
            return;
        }
        res.status(201).send('Artículo agregado exitosamente');
    });
});

// Ruta para actualizar un artículo
app.put('/api/articulos/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, disponibilidad, tipo, imagen_url } = req.body;
    const query = 'UPDATE articulos SET nombre = ?, descripcion = ?, precio = ?, disponibilidad = ?, tipo = ?, imagen_url = ? WHERE id = ?';
    db.query(query, [nombre, descripcion, precio, disponibilidad, tipo, imagen_url, id], (err, result) => {
        if (err) {
            console.error('Error al actualizar el artículo:', err);
            res.status(500).send('Error al actualizar el artículo');
            return;
        }
        res.send('Artículo actualizado exitosamente');
    });
});

// Ruta para eliminar un artículo
app.delete('/api/articulos/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM articulos WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error('Error al eliminar el artículo:', err);
            res.status(500).send('Error al eliminar el artículo');
            return;
        }
        res.send('Artículo eliminado exitosamente');
    });
});

// Servir archivos estáticos
app.use(express.static('c:\\Users\\WASCAR-23\\Documents\\GitHub\\CODE'));

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
