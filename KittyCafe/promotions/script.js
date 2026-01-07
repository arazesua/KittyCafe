fetch("http://localhost:3000/api/promotions")
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        obtenerPromociones(data)
    })
    .catch((error) => {
        console.log(error)
    });
    const obtenerPromociones = (data) => {
        const contenido = document.getElementById('promociones');
        data.forEach((persona) => {
            contenido.innerHTML = `
            ${contenido.innerHTML}
            <tr>
                <td>${persona.title}</td>
                <td>${persona.description}</td>
                <td>${persona.start_date}</td>
                <td>${persona.end_date}</td>
    
                <td>
                    <a href="#">
                    <button class=" btn btn-danger mt-2" title="Eliminar">
                    Eliminar
                    </button></a>
                </td>
            </tr>
            `;
        });
    };