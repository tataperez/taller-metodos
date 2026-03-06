//variables globales del formulario de login
const d = document;

let userInput = d.querySelector("#usuarioForm");
let passInput = d.querySelector("#contraForm");
let btnLogin = d.querySelector(".btnLogin");

// evento al boton del formulario
btnLogin.addEventListener("click", () => {
   let dataForm = getData();
   if(dataForm){
       sendData(dataForm);
   }
});

// funcion para validar el formulario
// obtener datos del formulario
let getData = () => {
    // validar formulario
    let user;
    if(userInput.value && passInput.value){
        user = {
            usuario: userInput.value,
            contrasena: passInput.value 
        }
        userInput.value = "";
        passInput.value = "";
    }else{
        alert("El usuario y la contraseña es obligatorio")
    
    }
    console.log(user);
    return user;
};

// funcion para recibir los datos y realizar la peticion
let sendData = async(data)=>{
    let url = "http://localhost/Archivos/backend-apiCrud/index.php?url=login";
    try{
        let respuesta = await fetch(url,{
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
     if (!respuesta.ok) throw new Error("No se pudo enviar los datos");
    
        let userLogin = await respuesta.json(); 
        alert(`Bienvenido: ${userLogin.rol}`);
        //guardar datos en localstorage
        localStorage.setItem("userLogin", JSON.stringify(userLogin));
        location.href = "../frontend-apicrud/index.html";
    
} catch (error){
        console.log(error);
    }    
};