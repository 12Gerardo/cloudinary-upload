const miCloudName = "dy9qx363c";
const miPreset = "cloudinary";

const archivoInput = document.getElementById("archivoInput");
const botonSubir = document.getElementById("botonSubir");
const mensajeEstado = document.getElementById("mensajeEstado");
const imagenMostrada = document.getElementById("imagenMostrada");

botonSubir.addEventListener("click", function() {
    const archivo = archivoInput.files[0];
    
    if (!archivo) {
        mensajeEstado.textContent = "Selecciona una imagen";
        return;
    }
    
    botonSubir.disabled = true;
    mensajeEstado.textContent = "Subiendo...";
    
    const formData = new FormData();
    formData.append("file", archivo);
    formData.append("upload_preset", miPreset);
    
    fetch(`https://api.cloudinary.com/v1_1/${miCloudName}/image/upload`, {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        imagenMostrada.src = data.secure_url;
        mensajeEstado.textContent = "¡Subida exitosa!";
        botonSubir.disabled = false;
    })
    .catch(error => {
        mensajeEstado.textContent = "Error al subir";
        botonSubir.disabled = false;
    });
});