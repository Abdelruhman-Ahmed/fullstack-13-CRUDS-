

const proName = document.getElementById('name')
const proCat = document.getElementById('cat')
const proPrice = document.getElementById('price')
const proDiscount = document.getElementById('discount')
const proAmount = document.getElementById('amount')
const labelAmount = document.getElementById('labelAmount')
const btn = document.getElementById('btn')
const form = document.getElementById('form')
const tbody = document.getElementById('tbody')
const deleteAll = document.getElementById('deleteAll')
const search = document.getElementById('search')
const searchBtns = document.getElementById('searchBtns')
const searchName = document.getElementById('searchName')
const searchCat = document.getElementById('searchCat')
let btnMood = 'creating'
let updatingIndex // undefined



//---create-----//

let allProducts = JSON.parse(localStorage.getItem('allProducts')) || [] //Global State

form.onsubmit = function(e){
  
  e.preventDefault()
  
  let product = {

    Name : proName.value ,
    cat : proCat.value , 
    price : proPrice.value ,
    discount : proDiscount.value

  }

  if(btnMood == 'creating'){

    if( proAmount.value > 1   ){
  
      for(let i = 0 ; i < proAmount.value ; i++){
        allProducts.push(product)
  
      }
  
    }else{
  
      allProducts.push(product)
    }

  }else{
    


    allProducts[updatingIndex] = product
    labelAmount.style.display = 'block'
    proAmount.style.display = 'block'

    btn.innerHTML = 'Add Product'
    btn.style.background = 'black'

    btnMood = 'creating'

  }


  localStorage.setItem('allProducts' , JSON.stringify(allProducts))

  
  displayAllProducts()
  clearAllInputs()
  
  
}

function clearAllInputs(){
  proName.value = ''
  proCat.value = ''
  proPrice.value = ''
  proDiscount.value = ''
  proAmount.value = ''
}


//--read--//

function displayAllProducts(){


  let item = ''

  for(let i = 0 ; i < allProducts.length ; i++){
    item += `
    <tr>
          <td>${i + 1}</td>
          <td>${allProducts[i].Name}</td>
          <td>${allProducts[i].cat}</td>
          <td>$${allProducts[i].price}</td>
          <td><del>$${allProducts[i].discount}</del></td>
          <td><button onclick = "updateProduct(${i})" >Update</button></td>
          <td><button class="del" onclick="deleteProduct(${i})">Delete</button></td>
    </tr>
    `
    
  }

  tbody.innerHTML = item

  deleteAllProducts()
  


}

displayAllProducts()


//--delete--//

function deleteProduct(number){

  allProducts.splice( number , 1)
  localStorage.setItem('allProducts' , JSON.stringify(allProducts))
  displayAllProducts()
}

function deleteAllProducts(){

  if( allProducts.length == 0 ){
    deleteAll.style.display = 'none'
  }else{
    deleteAll.style.display = 'block'
  }

  deleteAll.onclick = function(){
    allProducts.splice(0)
  localStorage.setItem('allProducts' , JSON.stringify(allProducts))
    displayAllProducts()
  }


}

deleteAllProducts()


//--update --//

function updateProduct(number){
  updatingIndex = number
  proName.value = allProducts[number].Name
  proCat.value = allProducts[number].cat
  proPrice.value = allProducts[number].price
  proDiscount.value = allProducts[number].discount


  labelAmount.style.display = 'none'
  proAmount.style.display = 'none'

  btn.innerHTML = 'Update Product'
  btn.style.background = 'rgb(20, 176, 238)'

  btnMood = 'update'



  
}



//-- search --//



search.onfocus = function(){
  searchBtns.style.display = 'flex'

  
  
  searchName.onclick = function(){
    search.placeholder = 'Search By Name...'
    
    search.disabled = false
    search.focus()
  }
  
  searchCat.onclick = function(){
    search.placeholder = 'Search By Category...'
    search.disabled = false
  
    search.focus()
  }

  if(search.placeholder == 'Search By Name...' || search.placeholder == 'Search By Category...'){
    search.disabled = false
  }else{
    
    search.disabled = true
  }

  if( search.placeholder == 'Search By Name...' ){
    
    search.onkeyup = function(){
      
    
      let item = ''
    
      for(let i = 0 ; i < allProducts.length ; i++){
    
        if( allProducts[i].Name.toLowerCase().includes(search.value.toLowerCase()) ){
          //block of code
    
          item += `
          <tr>
                <td>${i + 1}</td>
                <td>${allProducts[i].Name}</td>
                <td>${allProducts[i].cat}</td>
                <td>$${allProducts[i].price}</td>
                <td><del>$${allProducts[i].discount}</del></td>
                <td><button>Update</button></td>
                <td><button class="del" onclick="deleteProduct(${i})">Delete</button></td>
          </tr>
          `
        }
        
      }
    
      tbody.innerHTML = item
      
      
    
      
    }
  }

  if(search.placeholder == 'Search By Category...'){
    search.onkeyup = function(){
      
    
      let item = ''
    
      for(let i = 0 ; i < allProducts.length ; i++){
    
        if( allProducts[i].cat.toLowerCase().includes(search.value.toLowerCase()) ){
    
          item += `
          <tr>
                <td>${i + 1}</td>
                <td>${allProducts[i].Name}</td>
                <td>${allProducts[i].cat}</td>
                <td>$${allProducts[i].price}</td>
                <td><del>$${allProducts[i].discount}</del></td>
                <td><button>Update</button></td>
                <td><button class="del" onclick="deleteProduct(${i})">Delete</button></td>
          </tr>
          `
        }
        
      }
    
      tbody.innerHTML = item
      
      
    
      
    }
  }


}

































