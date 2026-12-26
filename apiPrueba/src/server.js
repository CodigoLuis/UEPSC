/*
 * API simulada de la universidad para desarrollo y pruebas.
 * Todos los datos personales de este archivo son FICTICIOS.
 * No contiene direcciones ni credenciales reales de ningún servicio externo.
 */
const express = require('express');
const cors = require('cors');

const app = express();
const port = Number(process.env.PORT) || 8520;
const origenCliente = process.env.CLIENT_PORT_URL || 'http://localhost:3699';

app.disable('x-powered-by');
app.use(cors({ origin: origenCliente }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

/**
 * Personas ficticias del directorio.
 * Las cédulas van de 10.000.001 en adelante y no corresponden a personas reales.
 */
const PERSONAS = [
	{
		profile_id: '900001',
		profile_id_str: '0900001',
		customcode: '0000009000011',
		nationality: 'V',
		nationality_str: 'Venezolano',
		pin: '10000001',
		pin_str: 'V-10000001',
		fullname: 'ANA MARIA PEREZ LOPEZ',
		shortname: 'ANA M. PEREZ L.',
		firstnames: 'ANA MARIA',
		lastnames: 'PEREZ LOPEZ',
		sex: 'F',
		sex_str: 'Femenino',
		type: '1',
		type_str: ['Estudiante'],
		profile_image_url: '',
		status: '1',
		status_str: 'Activo',
		create: '2024-01-15 08:00:00',
		create_str: 'lun 15 ene 2024',
		last_update: '2024-01-15 08:00:00',
		last_update_str: 'lun 15 ene 2024',
		home: '1',
		additional: 'INGENIERIA EN INFORMATICA',
		ldap_account: ''
	},
	{
		profile_id: '900002',
		profile_id_str: '0900002',
		customcode: '0000009000021',
		nationality: 'V',
		nationality_str: 'Venezolano',
		pin: '10000002',
		pin_str: 'V-10000002',
		fullname: 'JUAN CARLOS GOMEZ DIAZ',
		shortname: 'JUAN C. GOMEZ D.',
		firstnames: 'JUAN CARLOS',
		lastnames: 'GOMEZ DIAZ',
		sex: 'M',
		sex_str: 'Masculino',
		type: '1',
		type_str: ['Estudiante'],
		profile_image_url: '',
		status: '1',
		status_str: 'Activo',
		create: '2024-01-15 08:00:00',
		create_str: 'lun 15 ene 2024',
		last_update: '2024-01-15 08:00:00',
		last_update_str: 'lun 15 ene 2024',
		home: '1',
		additional: 'INGENIERIA EN INFORMATICA',
		ldap_account: ''
	},
	{
		profile_id: '900003',
		profile_id_str: '0900003',
		customcode: '0000009000031',
		nationality: 'V',
		nationality_str: 'Venezolano',
		pin: '10000003',
		pin_str: 'V-10000003',
		fullname: 'MARIA FERNANDA TORRES RUIZ',
		shortname: 'MARIA F. TORRES R.',
		firstnames: 'MARIA FERNANDA',
		lastnames: 'TORRES RUIZ',
		sex: 'F',
		sex_str: 'Femenino',
		type: '1',
		type_str: ['Estudiante'],
		profile_image_url: '',
		status: '1',
		status_str: 'Activo',
		create: '2024-01-15 08:00:00',
		create_str: 'lun 15 ene 2024',
		last_update: '2024-01-15 08:00:00',
		last_update_str: 'lun 15 ene 2024',
		home: '1',
		additional: 'INGENIERIA EN INFORMATICA',
		ldap_account: ''
	},
	{
		profile_id: '900004',
		profile_id_str: '0900004',
		customcode: '0000009000041',
		nationality: 'V',
		nationality_str: 'Venezolano',
		pin: '10000004',
		pin_str: 'V-10000004',
		fullname: 'PEDRO JOSE RAMIREZ SILVA',
		shortname: 'PEDRO J. RAMIREZ S.',
		firstnames: 'PEDRO JOSE',
		lastnames: 'RAMIREZ SILVA',
		sex: 'M',
		sex_str: 'Masculino',
		type: '1',
		type_str: ['Estudiante'],
		profile_image_url: '',
		status: '1',
		status_str: 'Activo',
		create: '2024-01-15 08:00:00',
		create_str: 'lun 15 ene 2024',
		last_update: '2024-01-15 08:00:00',
		last_update_str: 'lun 15 ene 2024',
		home: '1',
		additional: 'INGENIERIA EN INFORMATICA',
		ldap_account: ''
	},
	{
		profile_id: '900005',
		profile_id_str: '0900005',
		customcode: '0000009000051',
		nationality: 'V',
		nationality_str: 'Venezolano',
		pin: '10000005',
		pin_str: 'V-10000005',
		fullname: 'LAURA VALENTINA MENDEZ CASTRO',
		shortname: 'LAURA V. MENDEZ C.',
		firstnames: 'LAURA VALENTINA',
		lastnames: 'MENDEZ CASTRO',
		sex: 'F',
		sex_str: 'Femenino',
		type: '1',
		type_str: ['Estudiante'],
		profile_image_url: '',
		status: '1',
		status_str: 'Activo',
		create: '2024-01-15 08:00:00',
		create_str: 'lun 15 ene 2024',
		last_update: '2024-01-15 08:00:00',
		last_update_str: 'lun 15 ene 2024',
		home: '1',
		additional: 'INGENIERIA EN INFORMATICA',
		ldap_account: ''
	},
	{
		profile_id: '900006',
		profile_id_str: '0900006',
		customcode: '0000009000061',
		nationality: 'V',
		nationality_str: 'Venezolano',
		pin: '10000006',
		pin_str: 'V-10000006',
		fullname: 'CARLOS ANDRES ROJAS MEDINA',
		shortname: 'CARLOS A. ROJAS M.',
		firstnames: 'CARLOS ANDRES',
		lastnames: 'ROJAS MEDINA',
		sex: 'M',
		sex_str: 'Masculino',
		type: '2',
		type_str: ['Docente'],
		profile_image_url: '',
		status: '1',
		status_str: 'Activo',
		create: '2024-01-15 08:00:00',
		create_str: 'lun 15 ene 2024',
		last_update: '2024-01-15 08:00:00',
		last_update_str: 'lun 15 ene 2024',
		home: '1',
		additional: 'INGENIERIA EN INFORMATICA',
		ldap_account: ''
	},
	{
		profile_id: '900007',
		profile_id_str: '0900007',
		customcode: '0000009000071',
		nationality: 'V',
		nationality_str: 'Venezolano',
		pin: '10000007',
		pin_str: 'V-10000007',
		fullname: 'DANIELA SOFIA HERRERA PAREDES',
		shortname: 'DANIELA S. HERRERA P.',
		firstnames: 'DANIELA SOFIA',
		lastnames: 'HERRERA PAREDES',
		sex: 'F',
		sex_str: 'Femenino',
		type: '2',
		type_str: ['Docente'],
		profile_image_url: '',
		status: '1',
		status_str: 'Activo',
		create: '2024-01-15 08:00:00',
		create_str: 'lun 15 ene 2024',
		last_update: '2024-01-15 08:00:00',
		last_update_str: 'lun 15 ene 2024',
		home: '1',
		additional: 'INGENIERIA EN INFORMATICA',
		ldap_account: ''
	}
];

/* =====================================================================
 * Directorio de personas (usado para validar cédulas)
 * ===================================================================== */
app.get('/directory/search_person.json', (req, res) => {
	const pin = String(req.query.pin || '').trim();
	const persona = PERSONAS.find((p) => p.pin === pin);

	res.setHeader('Content-Type', 'application/json');
	if (!persona) {
		return res.json({ mensaje: 'Cedula no existe' });
	}
	return res.json([{ data: [persona] }]);
});

/* =====================================================================
 * Datos académicos simulados (periodos, planes, secciones y estudiantes)
 * ===================================================================== */
const anioActual = new Date().getFullYear();

const PERIODOS = [
	{
		cod_per_academico: `${anioActual}01`,
		per_academicopnf: `${anioActual}-I`,
		fec_ini_per_academicopnf: `${anioActual}-01-15`,
		fec_cul_per_academicopnf: `${anioActual}-04-30`,
		num_per_academicopnf: 1,
		cod_sede: '1',
		nom_sede: 'Sede Cumaná',
		cod_tiporegimen: '1',
		des_tiporegimen: 'TRIMESTRAL',
		cod_modoperiodo: '1',
		des_modoperiodo: 'TRIMESTRAL',
		cod_condicion: '1'
	},
	{
		cod_per_academico: `${anioActual}02`,
		per_academicopnf: `${anioActual}-II`,
		fec_ini_per_academicopnf: `${anioActual}-05-15`,
		fec_cul_per_academicopnf: `${anioActual}-08-31`,
		num_per_academicopnf: 2,
		cod_sede: '1',
		nom_sede: 'Sede Cumaná',
		cod_tiporegimen: '1',
		des_tiporegimen: 'TRIMESTRAL',
		cod_modoperiodo: '1',
		des_modoperiodo: 'TRIMESTRAL',
		cod_condicion: '1'
	},
	{
		cod_per_academico: `${anioActual}03`,
		per_academicopnf: `${anioActual}-III`,
		fec_ini_per_academicopnf: `${anioActual}-09-15`,
		fec_cul_per_academicopnf: `${anioActual}-12-20`,
		num_per_academicopnf: 3,
		cod_sede: '1',
		nom_sede: 'Sede Cumaná',
		cod_tiporegimen: '1',
		des_tiporegimen: 'TRIMESTRAL',
		cod_modoperiodo: '1',
		des_modoperiodo: 'TRIMESTRAL',
		cod_condicion: '1'
	}
];

const PLAN_DEMO = {
	codigo: '03140712',
	descripcion: 'Plan de estudios de Informática (datos de prueba)',
	regimen: 'TRIMESTRAL',
	cod_regimen: '1'
};

const MATERIAS_DEMO = [
	{
		cod_materia: '110',
		descripcion_materia: 'Proyecto Socio-Tecnológico I (datos de prueba)',
		cod_trayectopnf: '1',
		cod_unidad_principalpnf: '110',
		codigo_unidad_prindipalpnf: '110',
		creditos: 0,
		eje: 'Proyecto',
		modulos: [
			{ cod_uni_cirricularpnf: '1101', cod_trayectopnf: '1', cod_trimestrepnf: '1', codigo_uni_curricularpnf: '1101', creditos: 5, descripcion_materia: 'Introducción al proyecto (datos de prueba)', horas_totales: 80 }
		]
	},
	{
		cod_materia: '115',
		descripcion_materia: 'Proyecto Socio-Tecnológico II (datos de prueba)',
		cod_trayectopnf: '2',
		cod_unidad_principalpnf: '115',
		codigo_unidad_prindipalpnf: '115',
		creditos: 0,
		eje: 'Proyecto',
		modulos: [
			{ cod_uni_cirricularpnf: '1151', cod_trayectopnf: '2', cod_trimestrepnf: '1', codigo_uni_curricularpnf: '1151', creditos: 5, descripcion_materia: 'Formulación del proyecto (datos de prueba)', horas_totales: 80 }
		]
	},
	{
		cod_materia: '127',
		descripcion_materia: 'Proyecto Socio-Tecnológico III (datos de prueba)',
		cod_trayectopnf: '3',
		cod_unidad_principalpnf: '127',
		codigo_unidad_prindipalpnf: '127',
		creditos: 0,
		eje: 'Proyecto',
		modulos: [
			{ cod_uni_cirricularpnf: '1271', cod_trayectopnf: '3', cod_trimestrepnf: '1', codigo_uni_curricularpnf: '1271', creditos: 5, descripcion_materia: 'Desarrollo del proyecto (datos de prueba)', horas_totales: 80 }
		]
	},
	{
		cod_materia: '133',
		descripcion_materia: 'Proyecto Socio-Tecnológico IV (datos de prueba)',
		cod_trayectopnf: '4',
		cod_unidad_principalpnf: '133',
		codigo_unidad_prindipalpnf: '133',
		creditos: 0,
		eje: 'Proyecto',
		modulos: [
			{ cod_uni_cirricularpnf: '1331', cod_trayectopnf: '4', cod_trimestrepnf: '1', codigo_uni_curricularpnf: '1331', creditos: 5, descripcion_materia: 'Evaluación del proyecto (datos de prueba)', horas_totales: 80 }
		]
	}
];

const DOCENTES_DEMO = [
	{ cedula_empleado: '10000006', nombre_empleado: 'Carlos Andrés', apellido_empleado: 'Rojas Medina', seccion: '1', cupos: 20 },
	{ cedula_empleado: '10000007', nombre_empleado: 'Daniela Sofía', apellido_empleado: 'Herrera Paredes', seccion: '2', cupos: 20 }
];

const SECCIONES_DEMO = [
	{ seccion: '1', cod_trayectopnf: '1', cod_plan: PLAN_DEMO.codigo, descripcion_plan: PLAN_DEMO.descripcion },
	{ seccion: '2', cod_trayectopnf: '1', cod_plan: PLAN_DEMO.codigo, descripcion_plan: PLAN_DEMO.descripcion },
	{ seccion: '1', cod_trayectopnf: '2', cod_plan: PLAN_DEMO.codigo, descripcion_plan: PLAN_DEMO.descripcion },
	{ seccion: '1', cod_trayectopnf: '3', cod_plan: PLAN_DEMO.codigo, descripcion_plan: PLAN_DEMO.descripcion }
];

const ESTUDIANTES_DEMO = PERSONAS
	.filter((p) => p.type === '1')
	.map((p) => ({
		cedestudiante: p.pin,
		nomestudiante: p.firstnames,
		apeestudiante: p.lastnames,
		sexoestudiante: p.sex
	}));

app.get('/buscarPeriodo.json', (req, res) => res.json([{ data: PERIODOS }]));
app.get('/buscarMencion.json', (req, res) => res.json([{ data: [{ planes: [PLAN_DEMO] }] }]));
app.get('/buscarPlan.json', (req, res) => res.json([{ data: MATERIAS_DEMO }]));
app.get('/seccionesPlanificacion.json', (req, res) => res.json([{ data: DOCENTES_DEMO }]));
app.get('/seccionesDocenteProyecto.json', (req, res) => res.json([{ data: SECCIONES_DEMO }]));
app.get('/estudiantesDocenteProyecto.json', (req, res) => res.json([{ data: ESTUDIANTES_DEMO }]));

app.use((req, res) => {
	res.status(404).json({ mensaje: 'Ruta no encontrada en la API simulada' });
});

app.listen(port, () => {
	console.log(`API simulada escuchando en el puerto ${port}`);
});
