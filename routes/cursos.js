const express = require("express");
const cursosController = require("../controllers/cursosController");

const router = express.Router();

router.get("/", cursosController.list);
router.get("/new", cursosController.showCreate);
router.post("/", cursosController.create);
router.get("/:id/edit", cursosController.showEdit);
router.put("/:id", cursosController.update);
router.delete("/:id", cursosController.remove);

module.exports = router;
