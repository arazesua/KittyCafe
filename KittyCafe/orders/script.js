fetch("http://localhost:3000/api/orders")
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        obtenerOrdenes(data)
    })
    .catch((error) => {
        console.log(error)
    });
    const obtenerOrdenes = (data) => {
        const contenido = document.getElementById('ordenes');
        data.forEach((order) => {
            contenido.innerHTML = `
            ${contenido.innerHTML}
            <tr>
                <td>${order.description}</td>
                <td>${order.date_order}</td>
                <td>$${order.total}</td>
                <td>${order.cliente}</td>
                <td>${order.atendido_por}</td>
                <td>
                    <a href="vistaEditarPedido.html">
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
    const formElement = document.querySelector("form#registerOrder");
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
            savePedidos(result);
        }
    }
    
    formElement.addEventListener("submit", handler);
    
    const savePedidos = (data) => {
        fetch("http://localhost:3000/api/orders",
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
                parent.location.href = "vistaGetPedidos.html";
            })
            .catch((error) => {
                console.log(error)
            })
        }