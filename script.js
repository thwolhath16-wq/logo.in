let button = document.querySelectorAll(".btn");
button.forEach(function(button){
     button.addEventListener("click",function(e){
        e.preventDefault();
        alert("Ordered Placed successfully!!");
    })
})