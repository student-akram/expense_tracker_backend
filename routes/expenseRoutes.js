const router = require("express").Router();
const ctrl = require("../controllers/expenseController");

router.post("/", ctrl.addExpense);
router.get("/", ctrl.getExpenses);
router.delete("/:id", ctrl.deleteExpense);
router.put("/:id", ctrl.updateExpense);

module.exports = router;
