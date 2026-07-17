// ============================
// BGRecordz - JavaScript
// ============================

// Ocultar el contenido al cargar la página
window.onload = function () {
    document.getElementById("contenido").style.display = "none";
};

// Entrar al sitio
function entrarPagina() {

    const inicio = document.getElementById("inicio");
    const contenido = document.getElementById("contenido");

    inicio.style.opacity = "0";
    inicio.style.transition = "0.8s";

    setTimeout(() => {

        inicio.style.display = "none";

        contenido.style.display = "block";

        contenido.style.opacity = "0";

        setTimeout(() => {

            contenido.style.transition = "1s";
            contenido.style.opacity = "1";

        },100);

    },800);

}

// Header con sombra al hacer scroll
window.addEventListener("scroll",function(){

    const header=document.querySelector(".header");

    if(window.scrollY>50){

        header.style.boxShadow="0px 10px 30px rgba(0,0,0,.15)";
        header.style.padding="15px 8%";

    }else{

        header.style.boxShadow="0px 5px 20px rgba(0,0,0,.08)";
        header.style.padding="20px 8%";

    }

});

// Animación al aparecer las tarjetas
const tarjetas=document.querySelectorAll(".card");

const observador=new IntersectionObserver((entradas)=>{

    entradas.forEach((entrada)=>{

        if(entrada.isIntersecting){

            entrada.target.style.opacity="1";
            entrada.target.style.transform="translateY(0px)";

        }

    });

});

tarjetas.forEach((card)=>{

    card.style.opacity="0";
    card.style.transform="translateY(50px)";
    card.style.transition=".8s";

    observador.observe(card);

});