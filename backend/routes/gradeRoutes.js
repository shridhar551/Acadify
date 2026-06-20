const router =
require("express").Router();

const auth =
require("../middleware/authMiddleware");

const role =
require("../middleware/roleMiddleware");

const {
 createGrade,
 getGrades
}
=
require("../controllers/gradeController");

router.post(
 "/",
 auth,
 role("teacher"),
 createGrade
);

router.get(
 "/",
 auth,
 getGrades
);

module.exports =
router;