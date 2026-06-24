let form = document.querySelector('form')
let input = document.querySelector('input')
let ul = document.querySelector('ul')
let savedToast = document.querySelector('#saved-toast')
let deletedToast = document.querySelector('#deleted-toast')
let count=document.querySelector("#count")

const updateCount = () => {
    count.innerText = ul.children.length;
}



const saveTodo = (e) => {
    e.preventDefault()

    let li = document.createElement('li')
    let p = document.createElement('p')
    let delBtn = document.createElement('button')

    p.innerText = input.value
    delBtn.innerText = "Delete"

    li.className = "border border-gray-400 p-4 rounded-md shadow-xl flex items-center justify-between my-2"
    p.className = "text-xl font-bold"
    delBtn.className = "delete text-sm bg-red-500 hover:bg-red-600 cursor-pointer p-1 text-white font-bold rounded-md"

    li.appendChild(p)
    li.appendChild(delBtn)

    ul.appendChild(li)

    updateCount()

    savedToast.className = "duration-300 px-8 py-2 bg-green-500 text-center text-white font-bold"

    setTimeout(() => {
        savedToast.className = "hidden"
    }, 1000)

    form.reset()
}

form.addEventListener("submit", saveTodo)


const removeTodo = (e) => {
    if (e.target.className.includes("delete")) {
        ul.removeChild(e.target.parentElement)
        updateCount()
        deletedToast.className = "px-8 py-2 bg-red-500 text-center text-white font-bold"

        setTimeout(() => {
            deletedToast.className = "hidden"
        }, 500)

    }
}

ul.addEventListener("click", removeTodo)