// Get DOM elements
const resultDisplay = document.getElementById('result');
const numberButtons = document.querySelectorAll('.btn-number');
const operatorButtons = document.querySelectorAll('.btn-operator');
const decimalButton = document.querySelectorAll('.btn-decimal');
const percentageButton = document.getElementById('percentage');
const clearButton = document.getElementById('clear');
const deleteButton = document.getElementById('delete');
const equalsButton = document.getElementById('equals');

// Calculator state
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetDisplay = false;

// Map operators to display symbols
const operatorDisplay = {
    '+': ' + ',
    '-': ' − ',
    '*': ' × ',
    '/': ' ÷ '
};

// Update display
function updateDisplay() {
    resultDisplay.value = currentInput;
}

// Add event listeners to number buttons
numberButtons.forEach(button => {
    button.addEventListener('click', function() {
        const number = this.dataset.number;
        
        // If display shows 0 or operation was just performed, replace it
        if (currentInput === '0' || shouldResetDisplay) {
            currentInput = number;
            shouldResetDisplay = false;
        } else {
            // Append the number
            currentInput += number;
        }
        
        updateDisplay();
    });
});

// Add event listener to decimal button
decimalButton.forEach(button => {
    button.addEventListener('click', function() {
        const value = this.dataset.number;
        
        // Only add decimal if it doesn't already exist
        if (value === '.' && !currentInput.includes('.')) {
            if (shouldResetDisplay) {
                currentInput = '0.';
                shouldResetDisplay = false;
            } else {
                currentInput += '.';
            }
            updateDisplay();
        }
    });
});

// Add event listeners to operator buttons
operatorButtons.forEach(button => {
    button.addEventListener('click', function() {
        const selectedOperation = this.dataset.operator;
        
        // If there's already an operation pending, calculate first
        if (operation !== null && !shouldResetDisplay) {
            calculateResult();
        }
        
        previousInput = currentInput;
        operation = selectedOperation;
        shouldResetDisplay = true;
        
        // Show operation on display
        displayOperation();
    });
});

// Display the current operation on screen
function displayOperation() {
    if (operation !== null && previousInput !== '') {
        const display = previousInput + operatorDisplay[operation];
        resultDisplay.value = display;
    }
}

// Calculate result
function calculateResult() {
    if (operation === null || previousInput === '') {
        return;
    }
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    // Use if-else statements to handle different operations
    if (operation === '+') {
        result = prev + current;
    } else if (operation === '-') {
        result = prev - current;
    } else if (operation === '*') {
        result = prev * current;
    } else if (operation === '/') {
        // Check for division by zero
        if (current === 0) {
            currentInput = 'Error';
            updateDisplay();
            operation = null;
            shouldResetDisplay = true;
            return;
        }
        result = prev / current;
    } else {
        return;
    }
    
    // Round to avoid floating point errors
    currentInput = Math.round(result * 10000) / 10000;
    currentInput = currentInput.toString();
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
}

// Add event listener to equals button
equalsButton.addEventListener('click', function() {
    calculateResult();
});

// Add event listener to percentage button
percentageButton.addEventListener('click', function() {
    const current = parseFloat(currentInput);
    
    if (operation !== null && previousInput !== '') {
        // If there's an operation pending, calculate percentage of the operation
        const prev = parseFloat(previousInput);
        let percentValue = (prev / 100) * current;
        currentInput = percentValue.toString();
    } else {
        // Convert current number to percentage (divide by 100)
        let percentValue = current / 100;
        currentInput = percentValue.toString();
    }
    
    updateDisplay();
});

// Add event listener to clear button
clearButton.addEventListener('click', function() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
});

// Add event listener to delete button (backspace)
deleteButton.addEventListener('click', function() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
});

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Number keys (0-9)
    if (key >= '0' && key <= '9') {
        event.preventDefault();
        if (currentInput === '0' || shouldResetDisplay) {
            currentInput = key;
            shouldResetDisplay = false;
        } else {
            currentInput += key;
        }
        updateDisplay();
    }
    
    // Operators
    if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        if (operation !== null && !shouldResetDisplay) {
            calculateResult();
        }
        previousInput = currentInput;
        
        // Normalize operators
        if (key === '/') {
            operation = '/';
        } else if (key === '*') {
            operation = '*';
        } else if (key === '+') {
            operation = '+';
        } else if (key === '-') {
            operation = '-';
        }
        
        shouldResetDisplay = true;
        displayOperation();
    }
    
    // Decimal point
    if (key === '.') {
        event.preventDefault();
        if (!currentInput.includes('.')) {
            if (shouldResetDisplay) {
                currentInput = '0.';
                shouldResetDisplay = false;
            } else {
                currentInput += '.';
            }
            updateDisplay();
        }
    }
    
    // Enter key for equals
    if (key === 'Enter') {
        event.preventDefault();
        calculateResult();
    }
    
    // Backspace for delete
    if (key === 'Backspace') {
        event.preventDefault();
        if (currentInput.length > 1) {
            currentInput = currentInput.slice(0, -1);
        } else {
            currentInput = '0';
        }
        updateDisplay();
    }
    
    // Escape for clear
    if (key === 'Escape') {
        event.preventDefault();
        currentInput = '0';
        previousInput = '';
        operation = null;
        shouldResetDisplay = false;
        updateDisplay();
    }
});

// Initialize display
updateDisplay();
