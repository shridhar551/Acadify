const router =
require("express").Router();

const auth =
require("../middleware/authMiddleware");

const role =
require("../middleware/roleMiddleware");

const {
 createAssignment,
 getAssignments
}
=
require("../controllers/assignmentController");

router.post(
 "/",
 auth,
 role("teacher"),
 createAssignment
);

router.get(
 "/",
 auth,
 getAssignments
);

module.exports = router;