/**
 * Función principal que se ejecuta al hacer clic en el botón.
 * Se encarga de obtener la entrada, validar y mostrar el resultado en el DOM.
 */
function iniciarCalculo() {
    // 1. Obtener los elementos del DOM
    const inputElement = document.getElementById('numeroInput');
    const resultadoElement = document.getElementById('resultado');
    
    // Obtener el valor de la entrada
    const entrada = inputElement.value;
    
    // Limpiar mensajes anteriores y clases de estilo
    resultadoElement.textContent = '';
    resultadoElement.className = '';

    // Convertir la entrada a un tipo numérico
    const numero = Number(entrada);

    // 2. Validación del Dato (Requisito)
    // Validar si NO es un número, es decimal o es negativo.
    if (isNaN(numero) || !Number.isInteger(numero) || numero < 0) {
        // Mostrar mensaje de error en el DOM
        resultadoElement.textContent = `ERROR: "${entrada}" no es un número entero positivo válido. Intenta de nuevo.`;
        resultadoElement.classList.add('error');

        // Impresión de error en consola (opcional, para depuración)
        console.error(`Entrada inválida: ${entrada}`);
        
        return; // Detiene la ejecución si hay un error.
    }

    // 3. Cálculo del Factorial
    let factorial = 1;

    // El factorial de 0 es 1 (caso base)
    if (numero > 0) {
        for (let i = 2; i <= numero; i++) {
            factorial *= i;
        }
    }
    
    // 4. Impresión del Resultado (en el DOM y Consola)
    const mensaje = `El factorial de ${numero}! es: ${factorial}`;

    // Imprimir por el DOM (Requisito)
    resultadoElement.textContent = mensaje;
    resultadoElement.classList.add('success');

    // Imprimir por consola (para propósitos de prueba)
    console.log(`--- Prueba de Factorial (Éxito) ---`);
    console.log(`Entrada: ${numero}`);
    console.log(`Salida: ${factorial}`);
    console.log(`-----------------------------------`);
}