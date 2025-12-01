let operation = null;

function calculate() {

    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)

    let result

    if (operation === "+") {
        result = num1 + num2  
    }
    else if (operation === "-") {
        result = num1 - num2
    }
    else if (operation === "*") {
        result = num1 * num2
    }
    else if (operation === "/") {
        result = num1 / num2
    }
    else {
        result = "Error"
    }
    
    document.getElementById("result").innerHTML = result

}
