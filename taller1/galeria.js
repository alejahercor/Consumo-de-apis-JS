document.addEventListener("DOMContentLoaded", () => {
  const boton = document.querySelector(".btn-consultar");
  const resultado = document.querySelector(".resultado");

  boton.addEventListener("click", () => {
    resultado.innerHTML = `
      <div class="loader"></div>
    `;

    fetch("https://jsonplaceholder.typicode.com/photos?_limit=10")
      .then(response => response.json())
      .then(data => {
        resultado.innerHTML = ""; 

        data.forEach((foto, index) => {
          const tarjeta = document.createElement("div");
          tarjeta.classList.add("card", "m-2", "fade-in");
          tarjeta.style.width = "18rem";
          tarjeta.style.animationDelay = `${index * 0.1}s`; 
          tarjeta.innerHTML = `
            <img src="https://picsum.photos/300?random=${foto.id}" class="card-img-top" alt="Foto ${foto.id}">
            <div class="card-body">
              <h5 class="card-title">Foto ${foto.id}</h5>
              <p class="card-text">${foto.title}</p>
            </div>
          `;

          resultado.appendChild(tarjeta);
        });
      })
      .catch(error => {
        console.error("Error al cargar las imágenes:", error);
        resultado.innerHTML = `<p class="text-danger">Error al cargar las imágenes</p>`;
      });
  });
});


