const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"
const input1 = document.getElementById("input1")
const input2 = document.getElementById("input2")
const input3 = document.getElementById("input3")
const createBtn = document.getElementById("create")

async function createProduct (){
    const newData = {
        name: input1.value,
        price: input2.value,
        thumbnail: input3.value,
    }
    try {
        const res = await fetch (API,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body:JSON.stringify(newData)
        })
        const data = await res.json()
        console.log(res);
        console.log(data);
        
        
    
    }catch (error){

    }
}
    


createBtn.onclick = createProduct


