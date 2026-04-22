let blendBtn=document.getElementById("blend-btn")
blendBtn.onclick=function(){
    let surname = document.getElementById("surname").value;
    let output = document.getElementById("output");
    output.innerHTML="";

    let font = document.getElementById("font").value;
    let sequential = document.getElementById("sequential").checked;
    let random = document.getElementById("random").checked;
    let reverse = document.getElementById("reverse").checked;

    let color =document.getElementById("color").value;
    let fontSize =document.getElementById("size").value;
    let spacing = document.getElementById("spacing").value;

     if(surname.trim("") === "" || fontSize == 0){
        alert("Please fill in input fields!")
        return;
    }

    let letters =surname.split("")

letters.forEach(function(letter, index) {
        let span=document.createElement("span");
        span.textContent= letter;

        span.style.fontFamily = font
        span.style.color =color;
        span.style.position ="absolute";
        span.style.fontSize = fontSize +"px";
        span.style.letterSpacing = spacing + "px";

        if (sequential || reverse) {
            let pos = (index + 1) *15;
            span.style.left = pos+ "px";
            span.style.top = pos +"px";
        }
        if (random) {
            span.style.left = Math.random() *300 +"px";
            span.style.top = Math.random() * 100 +"px";
        }
        output.appendChild(span)
    });

    if (reverse) {
        letters.reverse();
    }
}


let style=document.getElementById("apply-style");
style.onclick=function(){
    let color =document.getElementById("color").value
    let fontSize =document.getElementById("size").value
    let spacing=document.getElementById("spacing").value
    let letters =document.querySelectorAll("#output span");
    letters.forEach(function(span) {
        span.style.color = color;
        span.style.fontSize = fontSize+"px";
        span.style.letterSpacing = spacing +"px";
    })
};