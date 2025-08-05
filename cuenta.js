class Cuenta {
  constructor(numero, cliente, saldo = 0) {
    this.numero = numero;
    this.cliente = cliente;
    this.saldo = saldo;
  }

  depositar(monto) {
    this.saldo += monto;
  }

  retirar(monto) {
    if (monto <= this.saldo) {
      this.saldo -= monto;
      return true;
    }
    return false;
  }
}

module.exports = Cuenta;