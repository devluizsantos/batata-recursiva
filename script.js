function thinking(){
    var number = parseFloat(document.getElementById('numberInput').value);
    var output = document.getElementById('output');

    function factorial(n) {
        if (n === 0 || n === 1) {
            return 1;
        } else {
            return n * factorial(n - 1);
        }
    }
    
    output.innerHTML = 'O valor de ' + number + '!' + ' é: ' + factorial(number);
}

document.getElementById('numberInput').addEventListener('keypress', function(event)
    {
        if(event.key === 'Enter'){
            thinking();
        }
    }
);