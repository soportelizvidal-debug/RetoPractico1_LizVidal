const generar_secuencia_fibonacci = require('../src/generarSecuenciaFibonacci');

describe('generar_secuencia_fibonacci', () => {
  test('Caso n=0 debe ser cadena vacía', () => {
    expect(generar_secuencia_fibonacci(0)).toBe('');
  });

  test('Caso n=1 debe ser "0"', () => {
    expect(generar_secuencia_fibonacci(1)).toBe('0');
  });

  test('Caso n=2 debe ser "01"', () => {
    expect(generar_secuencia_fibonacci(2)).toBe('01');
  });

  test('Caso n=7 debe ser "0112358"', () => {
    expect(generar_secuencia_fibonacci(7)).toBe('0112358');
  });

  test('Caso n=10 debe ser "01123581321"', () => {
    expect(generar_secuencia_fibonacci(10)).toBe('01123581321');
  });

  test('Caso n=50 (longitud esperada)', () => {
    const secuencia = generar_secuencia_fibonacci(50);
    expect(secuencia.length).toBeGreaterThan(0);
    // Puedes verificar los primeros o últimos valores esperados si quieres precisión
  });

  test('n negativo retorna cadena vacía', () => {
    expect(generar_secuencia_fibonacci(-5)).toBe('');
  });

  test('Si el argumento no es un número', () => {
    expect(generar_secuencia_fibonacci('no-num')).toBe('');
    expect(generar_secuencia_fibonacci(null)).toBe('');
    expect(generar_secuencia_fibonacci(undefined)).toBe('');
  });
});
