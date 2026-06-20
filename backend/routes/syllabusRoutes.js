const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");

const {
  createSyllabus,
  getSyllabus
} = require("../controllers/syllabusController");

router.post(
  "/",
  auth,
  role("teacher"),
  createSyllabus
);

router.get(
  "/",
  auth,
  getSyllabus
);

module.exports = router;