/* Create pre declared variable spaces to store the values the users will enter */
var display = '';
var percentVal = '';
var result = '';
var memory = 0; /* Declare memory as 0 */
var Calculated = false; /* Flag value as false */

/* The function will take the numbers that the users will insert and the value will be displayed in the display box */
function num(val) {
    if(Calculated) { /* If value is already calculated, the display will be empty */
        display = ''; 
        document.getElementById('solve').value = '';
        Calculated = false;
    }
    
    /* The numbers and operators will be displayed in the display body of the calculator */
    display += val;
    document.getElementById('solve').value = display; /* The 'solve' id will get 'val' and display it in 'solve' body*/
}

/* The function will display the operators(+,-,*,/,%) when the user clicks on the operator button */
function operatorType(op) { 
    if (Calculated) { 
        Calculated = false;
    }


    display += op;
    document.getElementById('solve').value = display; /* The 'solve' id will get 'op' and display it in solve body */
}

/* When the math equation is displayed and the user clicks on the '=' button with this function implemented,
 the answer will be displayed */
function calculate() {
    try { /* Using try catch for error handling */
        if (display === '' ) {
            throw new Error("Empty expression"); /* If display is empty, it will throw 'Empty expression' error */
        }
        if (isNaN(display[0]) && display[0] !== '-' && display[0] !== '.') {
            throw new Error("Invalid start"); /* Else Invalid start if 0 is divided */
        }
        if (isNaN(display.slice(-1))) {
            throw new Error("Cannot end with operator"); /* Error if ends with operator */
        }

        result = math.evaluate(display); /* The math.evaluate function will solve all the equations and 
                                          display the accurate result(solve BODMAS expressions as well) */

        if (!isFinite(result)) {
            throw new Error("Error"); /* If result is false */
        }

        /* Display will get var 'result' and 'solve' id will display the answer */
        display = result;
        document.getElementById('solve').value = display;
        Calculated = true; /* Calculated will be flagged 'true' */
    }
    catch (e) { /* e is the message that will be displayed if the error condition is fulfilled */
        if (e.message === "Cannot end with operator" || e.message === "Empty expression" || e.message === "Invalid start of expression") {
            document.getElementById('solve').value = "Invalid Int"; 
        }
        else if (e.message === "Error") {
            document.getElementById('solve').value = "Zero Divide";
        } 
        else {
            document.getElementById('solve').value = "Error";
        }
         
         display = '';
         Calculated = false;
    }
}

/* Calculates and displays the square root of a number */
function squareRoot() {
    try {
        if(display === '' || isNaN(display) || display < 0){
            throw "Not a number"; /* Throws error if it is not a valid number */
        }

        display = math.sqrt(display); /* math.sqrt function takes the display value and calculates the square root*/
        document.getElementById('solve').value = display; /* 'solve' id gets 'display' var to give the answer */
        Calculated = true;
    }
    catch {
        document.getElementById('solve').value = "Invalid"; /* Displays error if caught*/
        display = '';
        Calculated = false;
    }
}

/* Finds the square of a number (by multiplying itself) */
function squaredNumber() {
    
    try {
        if(display === '' || isNaN(display) || display < 0){
            throw "Not a number";
        }

        display = display ** 2; /* '**' operator find the power of a number (here it find the square of the number) */
        document.getElementById('solve').value = display;
        Calculated = true;
    }
    catch {
        document.getElementById('solve').value = "Invalid No."; /* Displays error if caught*/
        display = '';
        Calculated = false;
    }
}

/* Stores the resultant value in memory and the value gets added consecutively when the user 
clicks the 'M+' button multiple times after solving a equation */
function memoryPlus() {
    result = document.getElementById('solve').value;
    memory += parseFloat(result); /* 'result' var is added to memory */
}

/* Removes the value consecutively from memory when the user 
clicks the 'M-' button multiple times */
function memoryMinus() {
    result = document.getElementById('solve').value;
    memory -= parseFloat(result); /* 'result' var is substracted from memory */
}

/* Displays the stored memory value */
function memoryRecall() {
    document.getElementById('solve').value = memory;
    display = memory; /* 'display' var gets the memory value and is displayed with the help of the 'solve' id */
    Calculated = true;
}

/* Resets the memory value to 0 */
function memoryClear() {
    memory = 0;
    document.getElementById('solve').value = '';
    display = '';
}

/* Deletes the number that was added in the first position in the display box*/
function backSpace() {
    document.getElementById('solve').value = document.getElementById('solve').value.slice(0, -1); /* slice(0,-1) removes the number in the last position */
    display = document.getElementById('solve').value; 
}

/* Removes the displayed result so that new values can be added */
function clearDisplay() { /* display becomes empty */
    display = '';
    document.getElementById('solve').value = ''; 
    Calculated = false;
}

/* Resets the calculator */
function clearAll() { /* memory, display variables all become empty, display bar of the calculator doesnt display anything */
    memory = 0;
    display = '';
    document.getElementById('solve').value = '';
    Calculated = false;
}