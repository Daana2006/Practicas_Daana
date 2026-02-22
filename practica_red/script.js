const apiURL = 'https://jsonplaceholder.typicode.com/users'
const apiPost = 'https://jsonplaceholder.typicode.com/posts'

const card_info = document.getElementById('card_info');
const modal_interfaz = document.getElementById('modal');
const cerrar_modal = document.getElementById('icono_cerrar');
const contenido_modal = document.querySelector('.modal-contenido');
const titulo_modal = document.getElementById('titulo_modal');

/* ---------------------------------------------------------------------
    CREA CARDS DE CADA USUARIO
------------------------------------------------------------------------*/
function crearCard(character){
    const {id, name, username, email, address, phone, website, company} = character;

    const Card = document.createElement("div");
    Card.classList.add('card_perfil');

    Card.dataset.userId = id;
    Card.dataset.username = name;

    const id_info = document.createElement("p");
    id_info.textContent ="ID: " +  id;
    id_info.classList.add('id_perfil');

    const nombre = document.createElement("p");
    nombre.textContent =name ;
    nombre.classList.add('nombre_perfil');

    const user = document.createElement("p");
    user.textContent = "Username: " + username;
    const email_info = document.createElement("p");
    email_info.textContent = "Email: " + email;
    const adress_info = document.createElement("p");
    adress_info.textContent = "Adress: " + address.street;
    const phone_info = document.createElement("p");
    phone_info.textContent = "Phone: " + phone;
    const website_info = document.createElement("p");
    website_info.textContent = "Website: " + website;
    const company_info = document.createElement("p");
    company_info.textContent = "Company: " + company.name;

    Card.appendChild(id_info);
    Card.appendChild(nombre);
    Card.appendChild(user);
    Card.appendChild(email_info);
    Card.appendChild(adress_info); 
    Card.appendChild(phone_info);               
    Card.appendChild(website_info);  
    Card.appendChild(company_info);  

    card_info.appendChild(Card)
}

/*OBTEBNER USUARIOS */
async function obtenerdatos(){
    try {
        const respuesta = await fetch(apiURL);
        const datos = await respuesta.json();

        for (let i=0; i<datos.length; i++) {
                crearCard (datos[i]);
            }
    }
    catch (error){
        console.log(error);
    }
}

obtenerdatos();

/* ----------------------------
    CREAR PUBLICACIONES
-------------------------------*/
function crearPublicaciones(publicaciones){
    const {body, title} = publicaciones;

    const card_modal = document.createElement("div");
    card_modal.classList.add('card_public')

    const title_info = document.createElement("span");
    title_info.textContent = title;
    title_info.classList.add('title_public');

    const body_info = document.createElement("p");
    body_info.textContent = body;
    body_info.classList.add('info_public');

    card_modal.appendChild(title_info);
    card_modal.appendChild(body_info);
    contenido_modal.appendChild(card_modal);
}

/* OBTENER PUBLICACIONES */
async function obtenerpublicaciones(UserId){
    try {
        const respuesta = await fetch(apiPost+`?userId=${UserId}`);
        const datos = await respuesta.json();

        datos.forEach(pub => crearPublicaciones(pub));
    }
    catch (error){
        console.log(error);
    }
}


/*obtenerpublicaciones();*/

card_info.addEventListener("click", (e) => {
    if (e.target.classList.contains("card_perfil")){

        const  userId = e.target.dataset.userId;
        const userName = e.target.dataset.username;

        titulo_modal.textContent = `Publicaciones de: ${userName}`;

        card_info.classList.add('oculto');
        modal_interfaz.classList.add('activo');
        contenido_modal.innerHTML="";
        obtenerpublicaciones(userId)
    }
});
cerrar_modal.addEventListener("click", () =>{
    modal_interfaz.classList.remove('activo');
    card_info.classList.remove('oculto');
    titulo_modal.textContent ='';
});



