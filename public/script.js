const list = document.getElementById("expenseList");
let editId = null;

async function loadExpenses(){
  const res = await fetch("http://localhost:3000/expenses");
  const data = await res.json();

  list.innerHTML="";
  data.forEach(exp=>{
    const li=document.createElement("li");
    li.className="list-group-item d-flex justify-content-between";

    li.innerHTML=`
      ₹${exp.amount} - ${exp.category} - ${exp.description}
      <div>
        <button class="btn btn-warning btn-sm" onclick="edit(${exp.id},'${exp.amount}','${exp.description}','${exp.category}')">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="del(${exp.id})">Delete</button>
      </div>`;
    list.appendChild(li);
  });
}

async function addOrUpdateExpense(){
  const expense={
    amount:amount.value,
    description:description.value,
    category:category.value
  };

  if(editId){
    await fetch(`http://localhost:3000/expenses/${editId}`,{
      method:"PUT",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(expense)
    });
    editId=null;
  } else {
    await fetch("http://localhost:3000/expenses",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(expense)
    });
  }

  clear();
  loadExpenses();
}

async function del(id){
  await fetch(`http://localhost:3000/expenses/${id}`,{method:"DELETE"});
  loadExpenses();
}

function edit(id,a,d,c){
  amount.value=a;
  description.value=d;
  category.value=c;
  editId=id;
}

function clear(){
  amount.value="";
  description.value="";
}

loadExpenses();
