let estacion = require("./bicicleta.json");

// Enunciados básicos
//     Muestra el identificador de la estación.
       bicicleta.id
//     Muestra el nombre completo de la estación.
       bicicleta.nombre
//     Muestra el estado actual de la estación.
       bicicleta.estado
//     Indica si la estación permite reserva previa.
       bicicleta.reserva_previa: false
//     Muestra la fecha de la última actualización.
       bicicleta.ultima_actualizacion
//     Muestra la dirección donde está ubicada.
       bicicleta.ubicacion.direccion
//     Muestra la ciudad de la estación.
       bicicleta.ubicacion.ciudad
//     Muestra la zona en la que se encuentra.
       bicicleta.ubicacion.zona
//     Muestra la moneda utilizada en las tarifas.
       bicicleta.tarifas.moneda
//     Muestra el precio de desbloqueo.
       bicicleta.tarifas.precio_desbloqueo

//Enunciados intermedios

//     ¿Cuántas bicicletas hay registradas en la estación?
       bicicleta.bicicletas[*]
//     Muestra el código de la primera bicicleta.
       bicicleta.bicicletas[0].codigo
//     Muestra el modelo de la segunda bicicleta.
       bicicleta.bicicletas[1].modelo
//     Muestra el tipo de la tercera bicicleta.
       bicicleta.bicicletas[2].tipo
//     Muestra el porcentaje de batería de la primera bicicleta.
       bicicleta.bicicletas[0].bateria_pct
//     Muestra el precio por minuto de la segunda bicicleta.
       bicicleta.bicicletas[1].precio_minuto
//     Muestra el código y el modelo de la última bicicleta, cada uno en un console.log diferente.
       bicicleta.bicicletas[2].codigo
       bicicleta.bicicletas[2].modelo
//     Muestra la batería de la bicicleta que está en mantenimiento.
       bicicleta.bicicletas[2].cbateria_pct
//     Muestra el precio por minuto de la bicicleta de tipo "cargo".
       bicicleta.bicicletas[1].precio_minuto

//Retos

//     Muestra por consola un array solo con las bicicletas cuyo estado sea "disponible".
       bicicleta.bicicletas[0].estado
//     Muestra el código de la bicicleta que tiene mayor batería.
       bicicleta.bicicletas[2].bateria_pct
