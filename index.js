// CRUD
// C = create,POST
// R = READ GET
// U = Update PUT 
// D + DElete DELETE

const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"
const products = document.getElementById("products")

async function getProduct() {
    try {
        const res = await fetch(API)
        const data = await res.json()

        console.log(data);
        products.innerHTML = data.map((item) => {
            return `<div class="card">
            <img src="${item.thumbnail}"/>
            <h4>${item.name}</h4>
            <p>${item.price}</p>
            <div class="btns">
               <button onclick ="openModal('${item.id}')"class="update">Update<button/>
                <button class="delete">Delete<button/>
            </div>
            </div>`

        }).join("")

    } catch (error) {
        console.log(error);
    }
}

getProduct()

const content = document.querySelector(".content")
const submitBtn = document.getElementById("submit")
const closeBtn = document.getElementById("close")
const titleInput = document.getElementById("title")
const priceInput = document.getElementById("price")
const imageInput = document.getElementById("image")


async function openModal(id) {
    content.style.display = "flex"
    try {
        const res = await fetch(`${API}/${id}`)
        const data = await res.json()

        console.log(data);
        titleInput.value = data.name;
        priceInput.value = data.name;
        priceInput.value = data.price
        imageInput.value = data.thumbnail

        submitBtn.onclick = function (){
            updateProduct(data.id)
        }

    } catch (error) {
        console.log(error);
    }
}

function closeModal() {
    content.style.display = "none"
}

closeBtn.onclick = closeModal



async function updateProduct (id) {
    const payload = {
        name:titleInput.value,
        price:priceInput.value,
        thumbnail:imageInput.value

    }
    try {
        const res = await fetch(`${API}/${id}`,{
          method: "put",  
          headers: {
            "Content-Type":"application/json"
          },
          body:JSON.stringify(payload)
        })
        const data = await res.json()
        console.log(res);
        console.log(data);
        if (res.status == 200){
            closeModal()
            getProduct()
        }
        

    } catch(error){

    }
}