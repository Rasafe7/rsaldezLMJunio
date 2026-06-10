

var examenes = [];
cargar();

document.getElementById("btnRegistrar").onclick = registrar;
document.getElementById("botonTodas").onclick = mostrarTodos;
document.getElementById("botonProximas").onclick = mostrarProximas;
document.getElementById("boton10").onclick = mostrarUltimos10;
document.getElementById("botonFurioso").onclick = profesorFurioso;

mostrarTabla(examenes);


/**
 * Funcion dedicada al registro del examen con todos los datos introducidos
 */
function registrar() {

	var asignatura = document.getElementById("asignatura").value;
	var comentario = document.getElementById("comentario").value;
	var duracion = document.getElementById("duracion").value;
	var fecha = document.getElementById("fecha").value;

	for (var i = 0; i < examenes.length; i++) {

		if (examenes[i].fecha == fecha) {
			alert("Ya existe examen ese día");
			return;
		}
	}

	var examen = {
		asignatura: asignatura,
		comentario: comentario,
		duracion: duracion,
		fecha: fecha,
		presentados: 0,
		suspendidos: 0
	};

	examenes.push(examen);

	guardar();

	mostrarTabla(examenes);
}


/**
 * Función dedicada a introducir los valores registrados en la tabla
 */
function mostrarTabla(lista) {

	var tabla = document.getElementById("tabla");

	tabla.innerHTML = "";

	for (var i = 0; i < lista.length; i++) {

		tabla.innerHTML += "<tr>" + "<td>" + lista[i].asignatura + "</td>" +
			"<td>" + lista[i].comentario + "</td>"
			+ "<td>" + lista[i].duracion + "</td>"
			+ "<td>" + lista[i].fecha + "</td>"
			+ "<td>" + lista[i].presentados + "</td>"
			+ "<td>" + lista[i].suspendidos + "</td>"
			+ "<td>" + "<button onclick='editarPresentados(" + i + ")'>Editar Presentados</button>"
			+ "<button onclick='editarSuspendidos(" + i + ")'>Editar Suspensos</button>"
			+ "<button onclick='eliminar(\"" + lista[i].fecha + "\")'>ELIMINAR</button>"
			+ "</td>"
			+ "</tr>";
	}

	calcularMedia(lista);
}


/**
 * Funcion dedicada a la asignación de valor de persentados
 */
function editarPresentados(i) {

	var hoy = new Date();
	var examen = new Date(examenes[i].fecha);

	var valor = prompt("Presentados");
	valor = parseInt(valor);

	if (examen > hoy) {
		alert("Todavía no realizado");
		return;
	}



	if (valor > 30) {
		alert("Máximo 30");
		return;
	}

	examenes[i].presentados = valor;

	guardar();
	mostrarTabla(examenes);
}



/**
 * Función dedicada a editar el valor de suspendidos en un exámen
 */
function editarSuspendidos(i) {

	var hoy = new Date();
	var examen = new Date(examenes[i].fecha);

	var valor = prompt("Suspendidos");
	valor = parseInt(valor);


	if (examen > hoy) {
		alert("Todavía no realizado");
		return;
	}

	if (valor > examenes[i].presentados) {
		alert("No puede haber más suspendidos");
		return;
	}

	examenes[i].suspendidos = valor;

	guardar();
	mostrarTabla(examenes);
}


/**
 * Función dedicada a eliminar un examen de la lista
 */
function eliminar(fecha) {

	if (confirm("¿Seguro que quieres eliminar el exámen?")) {

		for (var i = 0; i < examenes.length; i++) {

			if (examenes[i].fecha == fecha) {

				examenes.splice(i, 1);
				break;
			}
		}

		guardar();

		mostrarTabla(examenes);
	}
}

/**
 * Funcion dedicada al cálculo de la media de suspensos en un examen
 */
function calcularMedia(lista) {

	var suma = 0;
	var media = 0;

	for (var i = 0; i < lista.length; i++) {
		suma += lista[i].presentados;
	}
	if (lista.length > 0) {
		media = suma / lista.length;
	}

	document.getElementById("media").innerHTML = media.toFixed(2);
}

/**
 * Función dedicada a mostrar lo exámenes de los próximos 7 días
 */
function mostrarProximas() {

	var resultado = [];
	var hoy = new Date();

	for (var i = 0; i < examenes.length; i++) {
		var fecha = new Date(examenes[i].fecha);
		var diferencia = (fecha - hoy) / (1000 * 60 * 60 * 24);

		if (diferencia >= 0 && diferencia <= 7) {
			resultado.push(examenes[i]);
		}
	}

	mostrarTabla(resultado);
}


/**
 * Función dedicada a mostrar todos los exámenes de la lista
 */
function mostrarTodos() {

	mostrarTabla(examenes);
}

/**
 * Función dedicada a mostrar las 10 pruebas realizadas recientemente
 */
function mostrarUltimos10() {

	var copia = [...examenes];

	copia.sort(function(a, b) {
		return new Date(b.fecha) -
			new Date(a.fecha);
	});
	mostrarTabla(copia.slice(0, 10));
}


/**
 * Función dedicada a guardar en el almacenamiento locar los datos
 */
function guardar() {

	localStorage.setItem("examenes",JSON.stringify(examenes));
}


/**
 * Función dedicada a cargar los datos almacenados en local
 */
function cargar() {

	var datos =localStorage.getItem("examenes");

	if (datos) {
		examenes = JSON.parse(datos);
	}
}

var activo = false;



/**
 * Función dedicada al modo Profesor Furioso
 */
function profesorFurioso() {

	var lista = document.getElementById("listaFurioso");

	if (activo) {
		lista.innerHTML = "";
		activo = false;
		return;
	}

	activo = true;
	lista.innerHTML = "";
	var materias = {};

	for (var i = 0; i < examenes.length; i++) {

		if (examenes[i].presentados == 0)
			continue;

		var porcentaje =(examenes[i].suspendidos * 100) / examenes[i].presentados;

		if (porcentaje < 75) {
			if (materias[examenes[i].asignatura] == undefined) {
				materias[examenes[i].asignatura] = porcentaje;
			}
			else {
				if (porcentaje <materias[examenes[i].asignatura]) {
					materias[examenes[i].asignatura] = porcentaje;
				}
			}
		}
	}

	for (var nombre in materias) {

		lista.innerHTML += "<li>" + nombre + " - " + materias[nombre]+ "%</li>";
	}
}