const sequelize = require('./config/database');
const Usuario = require('./models/Usuario');
const Publicacion = require('./models/Publicacion');

// Un Usuario tiene muchas Publicaciones
Usuario.hasMany(Publicacion, { foreignKey: 'UsuarioId' });
// Una Publicación pertenece a un Usuario
Publicacion.belongsTo(Usuario, { foreignKey: 'UsuarioId' });

async function iniciarBlog() {
    try {
        // Sincronizamos (alter: true para no borrar si ya tienes datos)
        await sequelize.sync({ alter: true });
        console.log("✅ Tablas sincronizadas y relación creada.");
        
        // 1. Crear el usuario
        const nuevoUsuario = await Usuario.create({ 
            nombre: 'Carlos', 
            email: 'carlos@example.com' 
        });

        // 2. Crear publicación usando el método mágico de la instancia
        // Sequelize creó automáticamente 'createPublicacion' por la relación hasMany
        await nuevoUsuario.createPublicacion({
            titulo: 'Mi primera publicación',
            contenido: 'Este es el contenido de mi post, creado con Sequelize.'
        });

        // 3. Verificación con Carga Ansiosa (Eager Loading)
        const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
            include: Publicacion // Esto hace un JOIN en SQL
        });

        console.log("📊 Resultado de la relación:");
        console.log(JSON.stringify(usuarioConPublicaciones, null, 2));

    } catch (error) {
        console.error("❌ Error en el blog:", error.message);
    }
}

iniciarBlog();