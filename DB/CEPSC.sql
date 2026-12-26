CREATE TABLE "operador" (
  "id" varchar(40) NOT NULL,
  "usuario" varchar(255) NOT NULL,
  "clave" varchar(255) NOT NULL,
  "fecha" timestamp NOT NULL,
  "pnf" varchar(255) NOT NULL,
  "pnf_num" int4 NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "operador_registro" (
  "id" varchar(40) NOT NULL,
  "cedula" varchar(255),
  "fecha" timestamp,
  "accion" varchar(255),
  "id_operador" varchar(40) NOT NULL,
  "id_usuario" varchar(40),
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "usuario" (
  "id" varchar(40) NOT NULL,
  "usuario" varchar(255) NOT NULL,
  "clave" varchar(255) NOT NULL,
  "pnf" varchar(255) NOT NULL,
  "nombre" varchar(255) NOT NULL,
  "apellido" varchar(255) NOT NULL,
  "cedula" varchar(255) NOT NULL,
  "telefono" varchar(11),
  "correo" varchar(100) NOT NULL,
  "fecha_creacion" timestamp NOT NULL,
  "fecha_modificacion" timestamp,
  "estado" boolean NOT NULL,
  "id_operador" varchar(40) NOT NULL,
  "id_tipo_usuario" varchar(40) NOT NULL,
  "registrado_por" varchar(255) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "tipo_usuario" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255),
  "numero" int4,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "archivos_sc" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255) NOT NULL,
  "extencion" varchar(255) NOT NULL,
  "descripcion" varchar(255) NOT NULL,
  "ubicacion" varchar(255) NOT NULL,
  "nombre_modificado" varchar(255) NOT NULL,
  "id_proyecto_sc" varchar(40) NOT NULL,
  "estado" boolean NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "archivos_st" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255),
  "extencion" varchar(255),
  "descripcion" varchar(255),
  "ubicacion" varchar(255),
  "nombre_modificado" varchar(255),
  "id_proyecto_st" varchar(40) NOT NULL,
  "estado" boolean NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "avances" (
  "id" varchar(40) NOT NULL,
  "id_proyecto_st" varchar(40) NOT NULL,
  "fecha" timestamp,
  "porcentaje" varchar(10),
  "trimestre" varchar(5),
  "observacion" varchar(1000),
  "estatus" varchar(15),
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "comunidades" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255) NOT NULL,
  "id_parroquia" varchar(40) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "consejos_comunales" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255),
  "id_comunidad" varchar(40) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "convalidacion" (
  "id" varchar(40) NOT NULL,
  "estado" boolean NOT NULL,
  "id_proyecto_sc" varchar(40) NOT NULL,
  "id_proyecto_st" varchar(40) NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "defensa" (
  "id" varchar(40) NOT NULL,
  "id_proyecto_st" varchar(40) NOT NULL,
  "modalidad" varchar(255),
  "ubicacion" varchar(255),
  "fecha" timestamp,
  "observaciones" varchar(255),
  "veredito_numero_apta" varchar(255),
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "docentes_grupos_sc" (
  "id" varchar(40) NOT NULL,
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  "id_grupos_sc" varchar(40) NOT NULL,
  "nombre" varchar(100) NOT NULL,
  "apellido" varchar(100) NOT NULL,
  "cedula" varchar(10) NOT NULL,
  "telefono" varchar(11),
  "correo" varchar(100) NOT NULL,
  "cargo" varchar(100) NOT NULL,
  "estado" boolean NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);


CREATE TABLE "estudiantes_grupos_sc" (
  "id" varchar(40) NOT NULL,
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  "id_grupos_sc" varchar(40) NOT NULL,
  "nombre" varchar(100) NOT NULL,
  "apellido" varchar(100) NOT NULL,
  "cedula" varchar(10),
  "telefono" varchar(11),
  "correo" varchar(100),
  "sexo" varchar(10),
  "estado" boolean NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "grupos_sc" (
  "id" varchar(40) NOT NULL,
  "id_periodo" varchar(40) NOT NULL,
  "id_registrado_por" varchar(40) NOT NULL,
  "estado" boolean NOT NULL,
  "accion_fin" varchar(255),
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "periodo" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(20) NOT NULL,
  "pnf" varchar(255) NOT NULL,
  "fecha" timestamp NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "grupos_st" (
  "id" varchar(40) NOT NULL,
  "id_registrado_por" varchar(40) NOT NULL,
  "seccion" varchar(10) NOT NULL,
  "trayecto" varchar(10) NOT NULL,
  "periodo" varchar(10) NOT NULL,
  "cod_per_academico" varchar(20),
  "plan" varchar(20) NOT NULL,
  "pnf" varchar(255) NOT NULL,
  "estado" boolean NOT NULL,
  "accion_fin" varchar(255),
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "jurado" (
  "id" varchar(40) NOT NULL,
  "id_defensa" varchar(40) NOT NULL,
  "nombre" varchar(100) NOT NULL,
  "apellido" varchar(100) NOT NULL,
  "cedula" varchar(10) NOT NULL,
  "telefono" varchar(11),
  "correo" varchar(100) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "linea_investigacion" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255),
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "municipios" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "parroquias" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255) NOT NULL,
  "id_municipio" varchar(40) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "proyecto_sc" (
  "id" varchar(40) NOT NULL,
  "titulo" varchar(500) NOT NULL,
  "id_tipo_proyecto" varchar(40) NOT NULL,
  "id_linea_investigacion" varchar(40) NOT NULL,
  "id_metodologia" varchar(40) NOT NULL,
  -- "id_tutor_academico" varchar(40) NOT NULL,
  "id_tutor_comunidad" varchar(40) NOT NULL,
  "id_consejo_comunal" varchar(40) NOT NULL,
  "id_grupos_sc" varchar(40) NOT NULL,
  "estatus" varchar(30) NOT NULL,
  "producto" varchar(100),
  "observaciones" varchar(255),
  "n_beneficiarios" varchar(10),
  "fecha_registo" timestamp NOT NULL,
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "proyecto_st" (
  "id" varchar(40) NOT NULL,
  "titulo" varchar(500) NOT NULL,
  "producto" varchar(100) NOT NULL,
  "id_tipo_proyecto" varchar(40),
  "estatus" varchar(30) NOT NULL,
  "id_linea_investigacion" varchar(40) NOT NULL,
  "id_tutor_academico" varchar(40),
  "id_tutor_tecnico" varchar(40),
  "id_grupos_st" varchar(40) NOT NULL,
  "n_beneficiarios" varchar(10),
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  "id_metodologia" varchar(40) NOT NULL,
  "id_tutor_comunidad" varchar(40) NOT NULL,
  "id_consejo_comunal" varchar(40) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "docentes_grupos_st" (
  "id" varchar(40) NOT NULL,
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  "id_grupos_st" varchar(40) NOT NULL,
  "nombre" varchar(100) NOT NULL,
  "apellido" varchar(100) NOT NULL,
  "cedula" varchar(10) NOT NULL,
  "telefono" varchar(11),
  "correo" varchar(100),
  "estado" boolean NOT NULL,
  "cargo" varchar(100) NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "estudiantes_grupos_st" (
  "id" varchar(40) NOT NULL,
  "fecha_inicio" timestamp NOT NULL,
  "fecha_fin" timestamp,
  "id_grupos_st" varchar(40) NOT NULL,
  "nombre" varchar(100) NOT NULL,
  "apellido" varchar(100) NOT NULL,
  "cedula" varchar(10),
  "telefono" varchar(11),
  "correo" varchar(100),
  "veredicto" varchar(10),
  "estado" boolean NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("id")
);


CREATE TABLE "tipo_proyecto" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "metodologia" (
  "id" varchar(40) NOT NULL,
  "nombre" varchar(255) NOT NULL,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);

CREATE TABLE "tutor_comunidad" (
  "id" varchar(40) NOT NULL,
  "cedula" varchar(8),
  "nombre" varchar(50),
  "apellido" varchar(50),
  "correo" varchar(255),
  "telefono" varchar(15),
  "id_consejo_comunal" varchar(40) NOT NULL,
  "fecha_inicio" timestamp NOT NULL,
  "fecha_modificacion" timestamp,
   PRIMARY KEY ("id"),
  UNIQUE ("id")
);


ALTER TABLE "usuario" ADD FOREIGN KEY ("id_operador") REFERENCES "operador" ("id");
ALTER TABLE "usuario" ADD FOREIGN KEY ("id_tipo_usuario") REFERENCES "tipo_usuario" ("id");
ALTER TABLE "operador_registro" ADD FOREIGN KEY ("id_operador") REFERENCES "operador" ("id");
ALTER TABLE "operador_registro" ADD FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id");

ALTER TABLE "grupos_sc" ADD FOREIGN KEY ("id_registrado_por") REFERENCES "usuario" ("id");
ALTER TABLE "grupos_st" ADD FOREIGN KEY ("id_registrado_por") REFERENCES "usuario" ("id");

ALTER TABLE "archivos_sc" ADD FOREIGN KEY ("id_proyecto_sc") REFERENCES "proyecto_sc" ("id");
ALTER TABLE "archivos_st" ADD FOREIGN KEY ("id_proyecto_st") REFERENCES "proyecto_st" ("id");
ALTER TABLE "avances" ADD FOREIGN KEY ("id_proyecto_st") REFERENCES "proyecto_st" ("id");
ALTER TABLE "comunidades" ADD FOREIGN KEY ("id_parroquia") REFERENCES "parroquias" ("id");
ALTER TABLE "consejos_comunales" ADD FOREIGN KEY ("id_comunidad") REFERENCES "comunidades" ("id");

ALTER TABLE "convalidacion" ADD FOREIGN KEY ("id_proyecto_sc") REFERENCES "proyecto_sc" ("id");
ALTER TABLE "convalidacion" ADD FOREIGN KEY ("id_proyecto_st") REFERENCES "proyecto_st" ("id");
ALTER TABLE "defensa" ADD FOREIGN KEY ("id_proyecto_st") REFERENCES "proyecto_st" ("id");

ALTER TABLE "grupos_sc" ADD FOREIGN KEY ("id_periodo") REFERENCES "periodo" ("id");

ALTER TABLE "docentes_grupos_sc" ADD FOREIGN KEY ("id_grupos_sc") REFERENCES "grupos_sc" ("id");
ALTER TABLE "estudiantes_grupos_sc" ADD FOREIGN KEY ("id_grupos_sc") REFERENCES "grupos_sc" ("id");

ALTER TABLE "jurado" ADD FOREIGN KEY ("id_defensa") REFERENCES "defensa" ("id");
ALTER TABLE "parroquias" ADD FOREIGN KEY ("id_municipio") REFERENCES "municipios" ("id");

ALTER TABLE "proyecto_sc" ADD FOREIGN KEY ("id_grupos_sc") REFERENCES "grupos_sc" ("id");
ALTER TABLE "proyecto_sc" ADD FOREIGN KEY ("id_tutor_comunidad") REFERENCES "tutor_comunidad" ("id");
ALTER TABLE "proyecto_sc" ADD FOREIGN KEY ("id_consejo_comunal") REFERENCES "consejos_comunales" ("id");

ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_metodologia") REFERENCES "metodologia" ("id");
ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_tipo_proyecto") REFERENCES "tipo_proyecto" ("id");
ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_linea_investigacion") REFERENCES "linea_investigacion" ("id");
ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_grupos_st") REFERENCES "grupos_st" ("id");

ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_tutor_academico") REFERENCES "docentes_grupos_st" ("id");
-- ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_tutor_tecnico") REFERENCES "docentes_grupos_st" ("id"); 

ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_tutor_comunidad") REFERENCES "tutor_comunidad" ("id");
ALTER TABLE "proyecto_st" ADD FOREIGN KEY ("id_consejo_comunal") REFERENCES "consejos_comunales" ("id");

ALTER TABLE "docentes_grupos_st" ADD FOREIGN KEY ("id_grupos_st") REFERENCES "grupos_st" ("id");
ALTER TABLE "estudiantes_grupos_st" ADD FOREIGN KEY ("id_grupos_st") REFERENCES "grupos_st" ("id");

ALTER TABLE "tutor_comunidad" ADD FOREIGN KEY ("id_consejo_comunal") REFERENCES "consejos_comunales" ("id");
