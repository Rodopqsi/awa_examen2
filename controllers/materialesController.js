const path = require("path");
const fs = require("fs");
const db = require("../db");

const uploadDir = path.join(__dirname, "..", "uploads", "materiales");

const safeUnlink = async (fileName) => {
  if (!fileName) return;
  const filePath = path.join(uploadDir, fileName);
  try {
    await fs.promises.unlink(filePath);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
};

const list = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      "SELECT m.id_material, m.nombre, m.tipo, m.archivo_img, m.id_curso, c.titulo AS curso_titulo FROM materiales m JOIN cursos c ON c.id_curso = m.id_curso ORDER BY m.id_material DESC"
    );
    res.render("materiales/index", {
      title: "Materiales",
      materiales: rows,
      success: req.query.success || "",
      error: req.query.error || ""
    });
  } catch (err) {
    next(err);
  }
};

const showCreate = async (req, res, next) => {
  try {
    const { rows: cursos } = await db.query(
      "SELECT id_curso, titulo FROM cursos ORDER BY titulo"
    );

    res.render("materiales/form", {
      title: "Nuevo material",
      material: { nombre: "", tipo: "", id_curso: "", archivo_img: "" },
      cursos,
      isEdit: false,
      error: ""
    });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const nombre = (req.body.nombre || "").trim();
    const tipo = (req.body.tipo || "").trim();
    const id_curso = req.body.id_curso;
    const archivoImg = req.file ? req.file.filename : "";

    const errors = [];
    if (!nombre) errors.push("Nombre es obligatorio");
    if (!tipo) errors.push("Tipo es obligatorio");
    if (!id_curso) errors.push("Curso es obligatorio");
    if (!archivoImg) errors.push("Imagen es obligatoria");

    if (errors.length > 0) {
      if (archivoImg) await safeUnlink(archivoImg);
      const { rows: cursos } = await db.query(
        "SELECT id_curso, titulo FROM cursos ORDER BY titulo"
      );
      return res.status(400).render("materiales/form", {
        title: "Nuevo material",
        material: { nombre, tipo, id_curso, archivo_img: "" },
        cursos,
        isEdit: false,
        error: errors.join(". ")
      });
    }

    await db.query(
      "INSERT INTO materiales (nombre, tipo, archivo_img, id_curso) VALUES ($1, $2, $3, $4)",
      [nombre, tipo, archivoImg, id_curso]
    );

    res.redirect("/materiales?success=Material creado");
  } catch (err) {
    next(err);
  }
};

const showEdit = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { rows: materialRows } = await db.query(
      "SELECT id_material, nombre, tipo, archivo_img, id_curso FROM materiales WHERE id_material = $1",
      [id]
    );

    if (materialRows.length === 0) {
      return res.redirect("/materiales?error=Material no encontrado");
    }

    const { rows: cursos } = await db.query(
      "SELECT id_curso, titulo FROM cursos ORDER BY titulo"
    );

    res.render("materiales/form", {
      title: "Editar material",
      material: materialRows[0],
      cursos,
      isEdit: true,
      error: ""
    });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const id = req.params.id;
    const nombre = (req.body.nombre || "").trim();
    const tipo = (req.body.tipo || "").trim();
    const id_curso = req.body.id_curso;
    const newFile = req.file ? req.file.filename : "";

    const errors = [];
    if (!nombre) errors.push("Nombre es obligatorio");
    if (!tipo) errors.push("Tipo es obligatorio");
    if (!id_curso) errors.push("Curso es obligatorio");

    const { rows: currentRows } = await db.query(
      "SELECT archivo_img FROM materiales WHERE id_material = $1",
      [id]
    );

    if (currentRows.length === 0) {
      if (newFile) await safeUnlink(newFile);
      return res.redirect("/materiales?error=Material no encontrado");
    }

    if (errors.length > 0) {
      if (newFile) await safeUnlink(newFile);
      const { rows: cursos } = await db.query(
        "SELECT id_curso, titulo FROM cursos ORDER BY titulo"
      );
      return res.status(400).render("materiales/form", {
        title: "Editar material",
        material: {
          id_material: id,
          nombre,
          tipo,
          id_curso,
          archivo_img: currentRows[0].archivo_img
        },
        cursos,
        isEdit: true,
        error: errors.join(". ")
      });
    }

    const archivo_img = newFile || currentRows[0].archivo_img;

    await db.query(
      "UPDATE materiales SET nombre = $1, tipo = $2, archivo_img = $3, id_curso = $4 WHERE id_material = $5",
      [nombre, tipo, archivo_img, id_curso, id]
    );

    if (newFile) {
      await safeUnlink(currentRows[0].archivo_img);
    }

    res.redirect("/materiales?success=Material actualizado");
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { rows } = await db.query(
      "SELECT archivo_img FROM materiales WHERE id_material = $1",
      [id]
    );

    if (rows.length === 0) {
      return res.redirect("/materiales?error=Material no encontrado");
    }

    await db.query("DELETE FROM materiales WHERE id_material = $1", [id]);
    await safeUnlink(rows[0].archivo_img);

    res.redirect("/materiales?success=Material eliminado");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  list,
  showCreate,
  create,
  showEdit,
  update,
  remove
};
