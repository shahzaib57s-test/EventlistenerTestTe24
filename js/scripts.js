console.log("Det funkar!!");

document.addEventListener("keydown", (event) => {

    console.log(event.key);

    if(event.key == "s"){
        document.getElementById("Shahzaib").style = "color:blue";
    }
    else{
        document.body.style = "background-color:red";
    }

});