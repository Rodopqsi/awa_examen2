const express = require("express");
const materialesController = require("../controllers/materialesController");
const upload = require("../middlewares/upload");

const router = express.Router();

router.get("/", materialesController.list);
router.get("/new", materialesController.showCreate);
router.post("/", upload.single("archivo_img"), materialesController.create);
router.get("/:id/edit", materialesController.showEdit);
router.put("/:id", upload.single("archivo_img"), materialesController.update);
router.delete("/:id", materialesController.remove);

module.exports = router;
