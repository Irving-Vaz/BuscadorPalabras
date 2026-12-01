import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Swal from "sweetalert2";

const TextoPaLeer = document.getElementById('textoALeer');
const PalabraBuscar = document.getElementById('PalabraABuscar');
const contador = document.getElementById('contador');
const btnBuscar = document.getElementById('btnBuscar');
const btnLimpiar = document.getElementById('btnLimpiar');
const textoResaltadoDiv = document.getElementById('textoResaltado');
const TextoReemplazado = document.getElementById('PalabraNueva');
const btnReemplazar = document.getElementById('btnReemplazar');

const ValidarPalabra = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/;

const buscarPalabra = () => {
    const NuevoTexto = TextoPaLeer.value.replace(/^\s+|\s+$/g, '');
    const NuevaPalabra = PalabraBuscar.value.replace(/^\s+|\s+$/g, '');

    if (!NuevoTexto || !NuevaPalabra) {
        Swal.fire({
            icon: 'error',
            title: 'Campos en blanco',
            text: 'Verificar si el texto o la palabra/caracter han sido llenados'
        });
        return;
    }

    if (!ValidarPalabra.test(NuevaPalabra)) {
        Swal.fire({
            icon: 'error',
            title: 'Palabra/caracter no correcto',
            text: 'La palabra y/o caracter no son correctos para buscar, favor de verificar'
        });
        return;
    }
    const palabrasArray = NuevoTexto.split(/\s+/);
    const coincidenciasArray = palabrasArray
        .filter(palabraActual => {
            const reglaComparacion = new RegExp(`^${NuevaPalabra}$`, 'i');
            return reglaComparacion.test(palabraActual);
        })
        .map(palabraCoincidente => {
            return palabraCoincidente;
        });

    //aqui vamos a enviar la informacion que resaltamos
    const reglaRemarcar = new RegExp(`(${NuevaPalabra})`, 'gi');
    textoResaltadoDiv.innerHTML = NuevoTexto.replace(reglaRemarcar, '<mark>$1</mark>');

    //aqui vamos a guardar lo que traemos con map, es el arreglo nuevo generado
    const totalEncontrado = coincidenciasArray.length;
    contador.textContent = totalEncontrado;
    
    if (totalEncontrado === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Sin coincidencias',
            text: `No se encontro la palabra "${NuevaPalabra}" en el texto`
        });
    }
};

const Reemplazar = () => {
    const PalaRlz = TextoPaLeer.value;
    const NuevoBuscador = PalabraBuscar.value.replace(/^\s+|\s+$/g, '');
    const NCaracter = TextoReemplazado.value.replace(/^\s+|\s+$/g,'');

    if (!NuevoBuscador || !NCaracter) {
        Swal.fire({
            icon: 'error',
            title: 'Campos en blanco',
            text: 'Verificar si el texto o la palabra a reemplzar estan escritos'
        });
        return; 
    }
    const NReemplazo = new RegExp(`(${NuevoBuscador})`, 'gi');
    const Cambio = PalaRlz.replace(NReemplazo,NCaracter);
   

    const palabrasArray = PalaRlz.split(/\s+/);
    const coincidenciasArray = palabrasArray.filter(palabraActual => {
        const reglaComparacion = new RegExp(`^${NCaracter}$`, 'i');
        return reglaComparacion.test(palabraActual);
    });
    contador.textContent = coincidenciasArray.length;
    const reglaRemarcarNueva = new RegExp(`(${NCaracter})`, 'gi');
    textoResaltadoDiv.innerHTML = Cambio.replace(reglaRemarcarNueva, '<mark>$1</mark>');
}



const limpiar = () => {
    TextoPaLeer.value = '';
    PalabraBuscar.value = '';
    TextoReemplazado.value = '';
    contador.textContent = '0';
    textoResaltadoDiv.innerHTML = ''
    ;
};

btnBuscar.addEventListener('click', buscarPalabra);
btnLimpiar.addEventListener('click', limpiar);
btnReemplazar.addEventListener('click', Reemplazar);