fetch("http://localhost:3000/api/users")
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        obtenerOrdenes(data)
    })
    .catch((error) => {
        console.log(error)
    });
    const obtenerOrdenes = (data) => {
        const contenido = document.getElementById('usuarios');
        data.forEach((user) => {
            contenido.innerHTML = `
            ${contenido.innerHTML}
            <tr>
                <td>${user.username}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>
                <td>${user.email}</td>
                <td>${user.phone_number}</td>
                <td>
                    <a href="vistaEditarUsuario.html">
                    <button class="btn btn-warning mt-2" title="Editar">
                    Editar
                    </button></a>
                    <a href="#">
                    <button class=" btn btn-danger mt-2" title="Eliminar">
                    Eliminar
                    </button></a>
                </td>
            </tr>
            `;
        });
    };

    const formElement = document.querySelector("form#registerClient");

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
    const saveClient = (data) => {
        fetch("http://localhost:3000/api/clients",{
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

    /* <option selected>Open this select menu</option>
    <option value="1">One</option>
    <option value="2">Two</option>
    <option value="3">Three</option> */

    