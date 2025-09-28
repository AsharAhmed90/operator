var numb1 = +prompt("Enter Number 1")
if(isNaN(numb1)){
    alert("Please enter number 1")
}
else {
    var numb2 = +prompt("enter number 2")

    if(isNaN(numb2)){
        alert("please enter only number")

    }
    else{
       var operator = prompt("enter operator + OR -")
       if(operator=="+"){
        document.writeln("sum of "+ numb1 + " and "  + numb2+ "  is equal "+ (numb1+numb2))

       }
       else  if(operator=="-"){
        document.writeln("sum of "+ numb1 + " and "  + numb2+  "  IS equal "+ (numb1-numb2))

       }


       else{
        document.writeln("please enter correct OPERATOR + or - ")
       }
    }


}

