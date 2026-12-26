const path = require('path');
const fs = require('fs');
const multer = require('multer');
const mimeTypes = require('mime-types');
const { sanearSegmentoRuta, extensionPermitida } = require('../lib/seguridad');

const TAMANO_MAXIMO = 10 * 1024 * 1024; // 10 MB

/**
 * Middleware de subida de archivos de proyectos.
 * - Limpia el nombre de carpeta recibido en el encabezado `uptos-auth-file` (evita rutas relativas).
 * - Guarda dentro de server/public/projects, sin depender del directorio desde donde se arranque.
 * - Solo permite extensiones de la lista blanca y archivos de hasta 10 MB.
 */
module.exports = function (req, res, next) {
	const carpeta = sanearSegmentoRuta(req.header('uptos-auth-file'));
	const pnf = typeof req.usuario.pnf === 'string' ? req.usuario.pnf : '';
	const carpetaPnf = sanearSegmentoRuta(pnf, 'PNF');

	const destinoRelativo = path.posix.join('projects', carpetaPnf, carpeta);
	const destinoAbsoluto = path.join(__dirname, '..', '..', 'public', 'projects', carpetaPnf, carpeta);
	fs.mkdirSync(destinoAbsoluto, { recursive: true });

	const storage = multer.diskStorage({
		destination: destinoAbsoluto,
		filename(req, file, cb) {
			const extensionMime = mimeTypes.extension(file.mimetype);
			const extensionOriginal = path.extname(file.originalname || '').replace('.', '').toLowerCase();
			const extension = (extensionMime || extensionOriginal || '').toLowerCase();

			if (!extensionPermitida(extension)) {
				return cb(Object.assign(new Error('Tipo de archivo no permitido'), { code: 'EXTENSION_NO_PERMITIDA' }));
			}

			const nombreBase = Date.now() + 'uptos';
			req.serverDataFile = {
				nombre: file.originalname,
				extencion: extension,
				ubicacion: '/' + destinoRelativo,
				nombre_modificado: nombreBase
			};
			cb(null, nombreBase + '.' + extension);
		}
	});

	const upload = multer({
		storage,
		limits: { fileSize: TAMANO_MAXIMO, files: 1 }
	}).single('file');

	upload(req, res, function (err) {
		if (err) {
			if (err.code === 'LIMIT_FILE_SIZE') {
				return res.status(413).json({ message: 'El archivo supera el máximo de 10 MB' });
			}
			if (err.code === 'EXTENSION_NO_PERMITIDA') {
				return res.status(400).json({ message: 'Tipo de archivo no permitido' });
			}
			console.error('Error al guardar archivo:', err.message);
			return res.status(400).json({ message: 'No se pudo guardar el archivo' });
		}

		req.body.serverDataFile = req.serverDataFile;
		next();
	});
};
