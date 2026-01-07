fetch("http://localhost:3000/api/providers")
    .then((response) => response.json())
    .then((data) =>{
        console.log(data)
        obtenerProveedores(data)
    })
    .catch((error)=>{
        console.log(error)
    })

    const obtenerProveedores = (data) =>{
        const contenido = document.getElementById('proveedores')
        data.forEach((proveedor)=>{
            contenido.innerHTML=`
            ${contenido.innerHTML}
            <tr>
                <td>${proveedor.fullname}</td>
                <td>${proveedor.address}</td>
                <td>${proveedor.phone_number}</td>
                <td>${proveedor.provides}</td>

                <td>
                    <a href="vistaEditarProveedor.html">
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
            `
        })
    }

    const formElement = document.querySelector("form#registerProvider");

    const getFormJSON = (form) => {
        const data = new FormData(form);
        return Array.from(data.keys()).reduce((result, key) => {
            result[key] = data.get(key);
            return result;
        },{})
    }
    const handler = (event) => {
        event.preventDefault();
        const valid = formElement.reportValidity();
        if(valid) {
            const result = getFormJSON(formElement);
            console.log(result)
        }
    }
    formElement.addEventListener("submit", handler);
    const saveProvider = (data) => {
        fetch("http://localhost:3000/api/provider",{
            method:'POST',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify(data)
        })
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
        })
        .catch((error) => {
            console.log(error)
        })
    }