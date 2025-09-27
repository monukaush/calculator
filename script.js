console.log("js start");

let string = "";

let buttons  = document.querySelectorAll(".btn");

Array.from(buttons).forEach(btn => {
    btn.addEventListener("click",(e) => {
        console.log(e.target);

    if(e.target.innerHTML == "="){
        string  = eval(string)
      document.querySelector(".input").value = string;
    }
    else if(e.target.innerHTML == "C"){
        string = " ";
        document.querySelector(".input").value = string;
    }
      else{
        string += e.target.innerHTML;

        
        document.querySelector(".input").value = string;
      }

    })
});
