// variables globales

const d= document
let nameInput = d.querySelector("#productos-select");
let priceInput = d.querySelector("#precio-pro");
let stockInput = d.querySelector("#stock-pro");
let descripcionInput = d.querySelector("#des-pro");
let imagen = d.querySelector("#imagen-pro");
let btnCreate = d.querySelector(".btn-create");

//evento boton del formulario

btnCreate.addEventListener("click", ()=>{
    //alert("producto: " + nameInput.value);
    let dataProduct = getDataProducto();
    sendDataProduct(dataProduct);
});

//funcion para validarl el formulario y obtener los datos

let getDataProducto = () => {
    // validar formulario
    let product;
    if(nameInput.value && priceInput.value && stockInput.value && descripcionInput.value && imagen.src){
        product = {
            nombre: nameInput.value,
            descripcion: descripcionInput.value, 
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: imagen.src
        }
        priceInput.value ="";
        descripcionInput.value = "";
        stockInput.value = "";
        imagen.src ="https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg";
        console.log(product);
    }else{
        alert("todos los campos son obligatorios")
    
    }
   
    return product;
};

let sendDataProduct = async(data)=>{
    let url = "http://localhost/Archivos/backend-apiCrud/index.php?url=productos";
    try{
        let respuesta = await fetch(url,{
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
     if (!respuesta.ok) throw new Error("Error al guardar el producto");
    
        let Mensaje = await respuesta.json(); 
        alert(Mensaje.message);
        location.href ="../frontend-apicrud/listado-pro.html"

    
} catch (error){
        console.log(error);
    }    
};
 //funcion para editar el producto
let updateDataProduct =  () => {
  nameInput.value = productUpdate.name;
  priceInput.value = productUpdate.price;
  stockInput.value = productUpdate.stock;
  descripcionInput.value = productUpdate.descripcion;
  imagen.src = productUpdate.imagen;
  
  let btnEdit = d.querySelector('.btn-update');
  btnCreate.classList.toggle('d-none');
  btnEdit.classList.toggle('d-none');
  let product;
  btnEdit.addEventListener('click', () => {   
    product = {
                id: productUpdate.id,
                nombre: nameInput.value,
                descripcion: descripcionInput.value,
                precio: priceInput.value,
                stock: stockInput.value,
                imagen: imagen.src
            }
localStorage.removeItem("productEdit");
sendUpdateProduct(product);


});
};
let sendUpdateProduct = async (pro) => { let url = "http://localhost/Archivos/backend-apiCrud/index.php?url=productos";
    try {
    let respuesta = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(pro)
    });

    if (respuesta.status === 406) {
      alert('Los datos enviados no son admitidos');
    } else {
      let mensaje = await respuesta.json();
      alert(mensaje.message);
      location.href = "../frontend-apicrud/listado-pro.html";
    }
  } catch (error) {
    console.log(error);
  }
};