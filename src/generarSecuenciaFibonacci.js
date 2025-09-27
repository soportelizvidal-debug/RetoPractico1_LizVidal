function generar_secuencia_fibonacci(n) {
  if (typeof n !== 'number' || n < 0) {
    return '';
  }
  if (n === 0) return '';
  if (n === 1) return '0';

  let a = 0, b = 1;
  let resultado = '0';
  for (let i = 1; i < n; i++) {
    resultado += b.toString();
    const temp = a + b;
    a = b;
    b = temp;
  }
  return resultado;
}

module.exports = generar_secuencia_fibonacci;
