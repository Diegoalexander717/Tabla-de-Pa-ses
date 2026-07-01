let paises = [
    {
        nombre: "El Salvador",
        continente: "America",
        capital: "San Salvador",
        extension: 21041

    },

     {
        nombre: "México",
        continente: "America",
        capital: "Ciudad de México",
        extension: 1964375

    },

     {
        nombre: "España",
        continente: "Europa",
        capital: "Madrid",
        extension: 505990

    },
    {
        nombre: "Japón",
        continente: "Asia",
        capital: "Tokio",
        extension: 377975
    },

    {
        nombre: "Brasil",
        continente: "América",
        capital: "Brasilia",
        extension: 8515767
    }


];

const tablaPaises = document.getElementById("tablaPaises");
const txtNombre = document.getElementById("txtNombre");
const txtContinente = document.getElementById("txtContinente");
const txtCapital = document.getElementById("txtCapital");
const txtExtension = document.getElementById("txtExtension");

const btnAgregar = document.getElementById("btnAgregar");

function mostrarPaises(){

    tablaPaises.innerHTML = "";
    paises.forEach((pais) => {
        tablaPaises.innerHTML += `
        
         <tr>
                            <td>${pais.nombre}</td>
                            <td>${pais.continente}</td>
                            <td>${pais.capital}</td>
                            <td>${pais.extension}</td>
                        </tr>

        `;
    });

}

function agregarPais (){
    const pais = {

        nombre: txtNombre.value,
        continente: txtContinente.value,
        capital: txtCapital.value,
        extension: txtExtension.value,
    };

    paises.push(pais);

    mostrarPaises();

    txtNombre.value ="";
    txtContinente.value ="";
    txtCapital.value ="";
    txtExtension.value ="";
}

mostrarPaises();
btnAgregar.addEventListener("click", agregarPais);
