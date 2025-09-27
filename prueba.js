///const generar_secuencia_fibonacci = require('./src/generarSecuenciaFibonacci');
///console.log(generar_secuencia_fibonacci(7)); // Debería mostrar: 0112358



const generar_secuencia_fibonacci = require('./src/generarSecuenciaFibonacci');

function mostrarResultado(n, esperado) {
  const resultado = generar_secuencia_fibonacci(n);
  if (resultado === esperado) {
    console.log(`Caso n=${n} OK: "${resultado}"`);
  } else {
    console.log(`Caso n=${n} ERROR: esperado "${esperado}" pero obtuvo "${resultado}"`);
  }
}

// Ejecuciones manuales de los casos de prueba
mostrarResultado(2, "01");
mostrarResultado(7, "0112358");
mostrarResultado(10, "01123581321");

// Caso especial para n=50 solo mostrar longitud
const resultado50 = generar_secuencia_fibonacci(50);
console.log(`Caso n=50 longitud: ${resultado50.length}, primeros 10: ${resultado50.substring(0, 10)}`);

// Caso borde negativo
mostrarResultado(-5, "");

