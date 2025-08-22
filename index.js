precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

function agregarProductos(){
  var cantidadSpan = document.querySelector('.cantidad')

  var cantidad = Number(cantidadSpan.innerHTML)

  var cantidad = cantidad + 1

  cantidadSpan.innerHTML = cantidad   

  var totalSpan = document.querySelector('.valor-total')

  totalSpan.innerHTML = cantidad * precio
}

function quitarProductos(){
  var cantidadSpan = document.querySelector('.cantidad')

  var cantidad = Number(cantidadSpan.innerHTML)

  var cantidad = cantidad - 1

  cantidadSpan.innerHTML = cantidad   

  var totalSpan = document.querySelector('.valor-total')

  totalSpan.innerHTML = cantidad * precio
}