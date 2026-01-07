fetch("http://localhost:3000/api/categories")
    .then((response) => response.json())
    .then((data) =>{
        console.log(data)
        obtenerCategorias(data)
    })
    .catch((error)=>{
        console.log(error)
    })

    const obtenerCategorias = (data) =>{
        const contenido = document.getElementById('categorias')
        data.forEach((categoria)=>{
            contenido.innerHTML=`
            ${contenido.innerHTML}
            <tr>
                <td>${categoria.title}</td>
          
            </tr>
            `
        })
    }

    const formElement = document.querySelector("form#registerCategory");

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
    const saveCategory = (data) => {
        fetch("http://localhost:3000/api/categories",{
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