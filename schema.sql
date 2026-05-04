-- CREATE DATABASE awa_examen2;
-- \c awa_examen2

CREATE TABLE IF NOT EXISTS cursos (
  id_curso SERIAL PRIMARY KEY,
  titulo VARCHAR(120) NOT NULL,
  duracion VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS materiales (
  id_material SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  tipo VARCHAR(60) NOT NULL,
  archivo_img VARCHAR(255) NOT NULL,
  id_curso INT NOT NULL REFERENCES cursos(id_curso)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);

INSERT INTO cursos (titulo, duracion) VALUES
  ('Programacion Web', '8 semanas'),
  ('Base de Datos', '6 semanas');
