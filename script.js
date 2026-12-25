function calculate(){
    const a=parseFloat(document.getElementById("num1").value);
    const b=parseFloat(document.getElementById("num2").value);
    const op=document.getElementById("operator").value;
    const result=document.getElementById("result");
    if(Number.isNaN(a)||Number.isNaN(b)){result.textContent="Please enter both numbers.";return;}
    if(op==="/"&&b===0){result.textContent="Cannot divide by zero.";return;}
    let answer;
    if(op==="+")answer=a+b; else if(op==="-")answer=a-b;
    else if(op==="*")answer=a*b; else answer=a/b;
    result.textContent="Result: "+answer;
  }
