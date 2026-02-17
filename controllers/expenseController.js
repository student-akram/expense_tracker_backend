const Expense = require("../models/expense");

// CREATE
exports.addExpense = async (req,res)=>{
  const exp = await Expense.create(req.body);
  res.json(exp);
};

// READ
exports.getExpenses = async (req,res)=>{
  const data = await Expense.findAll();
  res.json(data);
};

// DELETE
exports.deleteExpense = async (req,res)=>{
  await Expense.destroy({where:{id:req.params.id}});
  res.json({msg:"Deleted"});
};

// UPDATE (Bonus)
exports.updateExpense = async (req,res)=>{
  await Expense.update(req.body,{
    where:{id:req.params.id}
  });
  res.json({msg:"Updated"});
};
