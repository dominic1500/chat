const formularioRegistro = document.getElementById("formulario");

formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const turno = document.getElementById("turno").value.trim();
    const especialidad = document.getElementById("especialidad").value.trim();
    const semestre = document.getElementById("semestre").value.trim();

    // Obtener usuarios existentes
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Verificar duplicados
    const existe = usuarios.some(usuario =>
        usuario.control === control
    );

    if (existe) {
        alert("El número de control ya está registrado.");
        return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        nombre: nombre,
        apellido: apellido,
        control: control,
        password: password,
        turno: turno,
        especialidad: especialidad,
        semestre: semestre,
        
    };

    usuarios.push(nuevoUsuario);

    // Guardar en localStorage
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("¡Registro exitoso!");

    window.location.href = "login.html";
});
