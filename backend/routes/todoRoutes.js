const router =
require("express").Router();

const auth =
require("../middleware/authMiddleware");

const {
 createTodo,
 getTodos
}
=
require("../controllers/todoController");

router.post(
 "/",
 auth,
 createTodo
);

router.get(
 "/",
 auth,
 getTodos
);

module.exports = router;