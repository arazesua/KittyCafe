fetch("http://localhost:3000/api/products")
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        obtenerProductos(data)
    })
    .catch((error) => console.log(error))

    const obtenerProductos = (data) => { // Función para obtener los productos
        const contenido = document.getElementById('productos')
        data.forEach((producto)=>{
            contenido.innerHTML = `
            ${contenido.innerHTML}
            <tr>
                <td>${producto.title}</td>
                <td>${producto.description}</td> 
                <td>${producto.stock}</td>
                <td>$${producto.price}</td>
                <td style="display:none">${producto.id}</td>

                <td>
                    <a href="vistaEditarProducto.html">
                    <button class="btn btn-warning mt-2" title="Editar">
                    Editar
                    </button></a>
                </td>
                <td>
                    <a href="#">
                    <button class=" btn btn-danger mt-2" title="Eliminar">
                    Eliminar
                    </button></a>
                </td>
            </tr>
            `;
        })
    }

const formElement = document.querySelector("form#registerClient");
const getFormJSON = (form) => {
    const data = new FormData(form);

    return Array.from(data.keys()).reduce((result, key) => {
        result[key] = data.get(key);
        return result;
    }, {})
}

const handler = (event) => {
    event.preventDefault();
    const valid = formElement.reportValidity();

    if (valid) {
        const result = getFormJSON(formElement);
        console.log(result);
        saveProduct(result);
    }
}

formElement.addEventListener("submit", handler);

const saveProduct = (data) => {
    fetch("http://localhost:3000/api/products",
        {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
            parent.location.href = "vistaGetProductos.html";
        })
        .catch((error) => {
            console.log(error)
        })
    }
