fetch("http://localhost:3000/api/clients")
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        obtenerClients(data)
    })
    .catch((error) => {
        console.log(error)
    });
    const obtenerClients = (data) => {
        const contenido = document.getElementById('clients');
        data.forEach((client) => {
            contenido.innerHTML = `
            ${contenido.innerHTML}
            <tr>
            <input type="hidden" value="${client.id_client}">
                <td>${client.fullname}</td>
                <td>${client.email}</td>
                <td>${client.visits}</td>
                <td>
                    <a href="vistaEditarCliente.html">
                    <button class="btn btn-warning mt-2" title="Editar" onclick="findOne(${client.id_client})">
                    Editar
                    </button></a>
                    <a href="#">
                    <button class=" btn btn-danger mt-2" title="Eliminar" onclick='Borrar(${client.id_client})'>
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
    }, {})
}

const handler = (event) => {
    event.preventDefault();
    const valid = formElement.reportValidity();

    if (valid) {
        const result = getFormJSON(formElement);
        console.log(result);
        saveClient(result);
    }
}

formElement.addEventListener("submit", handler);

const saveClient = (data) => {
    fetch("http://localhost:3000/api/clients",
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
            parent.location.href = "vistaGetClientes.html";
        })
        .catch((error) => {
            console.log(error)
        })
    }

    function Borrar(id){

        fetch(`http://localhost:3000/api/clients/${id}`, {
            method: 'DELETE',
            headers: {
                       "Content-Type" : "application/json"
                      }
           })
      .then(res => res.json())
      .then(res=> {
            console.log(res);
            parent.location.href = "vistaGetClientes.html";
      });
        
       }

       // Update con fetch


         const formElement2 = document.querySelector("form#registerClient");
    const getFormJSON2 = (form) => {
        const data = new FormData(form);
    
        return Array.from(data.keys()).reduce((result, key) => {
            result[key] = data.get(key);
            return result;
        }, {})
    }

    const handler2 = (event) => {
        event.preventDefault();
        const valid = formElement2.reportValidity();
    
        if (valid) {
            const result = getFormJSON2(formElement2);
            console.log(result);
            saveClient(result);
        }
    }

    formElement2.addEventListener("submit", handler);

    const saveClient2 = (data) => {
        fetch(`http://localhost:3000/api/clients/${data.id_client}`,
            {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                parent.location.href = "vistaGetClientes.html";
            })
            .catch((error) => {
                console.log(error)
            })
        }

        function findOne(id){

            fetch(`http://localhost:3000/api/clients/${id}`)
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                document.getElementById('fullname').value = data.fullname;
                document.getElementById('email').value = data.email;
                document.getElementById('visits').value = data.visits;
            })
            .catch((error) => {
                console.log(error)
            });
        }
