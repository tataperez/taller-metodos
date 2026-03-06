//variables globales de admin
const d = document
let nameUser = d.querySelector("#nombre-usuario")
let btnLogout= d.querySelector("#btnLogout");
d.addEventListener("DOMContentLoaded",()=>{
    getUser();
})

//funcion para poner el nombre del usuario
let getUser = () =>{
    let user = JSON.parse(localStorage.getItem("userLogin"));
    nameUser.textContent = user.rol;
}
//evento para el boton logout
btnLogout.addEventListener("click", () => {
    // Eliminar usuario del localStorage
    localStorage.removeItem("userLogin");

    // Redirigir al login
    location.href = "login.html";
});