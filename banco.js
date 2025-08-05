const Cliente = require('./cliente');
const Cuenta = require('./cuenta');

class Banco {
  constructor(nombre) {
    this.nombre = nombre;
    this.clientes = [];
    this.cuentas = [];
  }

  agregarCliente(cliente) {
    this.clientes.push(cliente);
  }

  abrirCuenta(cuenta) {
    this.cuentas.push(cuenta);
  }
}

module.exports = Banco;