const display = document.getElementById("display")

function appendToDisplay(value) {
    const currentText = display.textContent.trim()
    const lastChar = currentText.slice(-1)
    const operators = ['-','+','/','*']

    if(operators.includes(lastChar) && operators.includes(value)){
        display.textContent = display.textContent.slice(0,-1) + value
        return
    }

    else if (display.textContent.trim() === '0'){
        display.textContent = value
    }

    else{
        display.textContent += value
    }
}

function clearDisplay() {
    display.textContent = "0"
}

function deleteLastCharacter() {
    if (display.textContent == "Error" || display.textContent.length <= 1){
        display.textContent = "0"
    }
    else{
        display.textContent = display.textContent.slice(0,-1)
    }
}

function calculate(){
    try{
        display.textContent = eval(display.textContent)
    }
    catch(error){
        display.textContent = "Error"
    }
}