var enteredtext = document.getElementById("search")
var container = document.querySelector(".products")
var elements = container.querySelectorAll(".product-box")

enteredtext.addEventListener("keyup", function () {
    var search = event.target.value.toUpperCase()
    for (var i = 0; i < elements.length; i++) {
        var productname = elements[i].querySelector("p").textContent
        if (productname.toUpperCase().indexOf(search) < 0) {
            elements[i].style.display = "none"
        }
        else {
            elements[i].style.display = "block"
        }
    }
})

var sidenav=document.querySelector(".side-navbar")

function shownavbar(){
    sidenav.style.left="0"
}

function closenavbar(){
   sidenav.style.left="-60%" 
}