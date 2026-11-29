const currentRes = document.getElementById(`current-display`)
let ans=0;
let lastAns=document.getElementById(`previous-display`);
let finaltext="";
let oprArrray=[];
let NumArray=[];

function operate(a, b, operator) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b === 0 ? "Error" : a / b; 
  }
};

function res() {
  let nums = [...NumArray];
  let oprs = [...oprArrray];

  for (let i = 0; i < oprs.length; i++) {
    if (oprs[i] === '*' || oprs[i] === '/') {
      let result = operate(nums[i], nums[i + 1], oprs[i]);
      if (result === "Error") return "Error";

      nums.splice(i, 2, result);
      oprs.splice(i, 1);      
      i--;                   
    }
  }

  let total = nums[0];
  for (let i = 0; i < oprs.length; i++) {
    total = operate(total, nums[i + 1], oprs[i]);
  }

  return Math.round(total * 100000000) / 100000000;
}
const ReadNum = document.querySelectorAll(`[data-number]`);
ReadNum.forEach((button) => {
  button.addEventListener("click", () => {
    const value = Number(button.dataset.number);
    if(currentRes.textContent === "0"|| isNaN(Number(currentRes.textContent)))
        currentRes.textContent=value;
    else
    currentRes.textContent+=value;
  });
});


const Readopr=document.querySelectorAll(`[data-operator]`)
Readopr.forEach((button) => {
  button.addEventListener("click", () => {
    const opr = button.dataset.operator;

    if (isNaN(Number(currentRes.textContent))) {
      oprArrray[oprArrray.length - 1] = opr;
      currentRes.textContent = (opr === '*') ? 'x' : opr;
      lastAns.textContent = lastAns.textContent.slice(0, -1) + currentRes.textContent;
      return;
    }

    NumArray.push(Number(currentRes.textContent));
    oprArrray.push(opr);
    
    const displayOpr = (opr === '*') ? 'x' : opr;
    lastAns.textContent += currentRes.textContent + displayOpr;
    currentRes.textContent = displayOpr;
  });
});


const ReadAction = document.querySelectorAll(`[data-action]`);
ReadAction.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.action;

    if(value==="equals")
    {
        if (oprArrray.length === 0 || isNaN(Number(currentRes.textContent))) return;        
        NumArray.push(Number(currentRes.textContent));
        currentRes.textContent=res();
        lastAns.textContent = "";
        NumArray = [];
        oprArrray = [];
    }
    else if(value==="delete")
    {
        NumArray=[];
        oprArrray=[];
        currentRes.textContent=0;
        lastAns.textContent = "";
        ans=0;
    }
    else{
        if (isNaN(Number(currentRes.textContent))) return;
        currentRes.textContent = currentRes.textContent.slice(0, -1) || "0";
    }
  });
});


const ReadDecimal= document.querySelector(`[data-decimal]`);
ReadDecimal.addEventListener("click",()=>{
    if (isNaN(Number(currentRes.textContent))) {
    currentRes.textContent = "0.";
    return;
  }
  if (currentRes.textContent.includes(".")) {
    return;
  }
  currentRes.textContent += ".";
});
