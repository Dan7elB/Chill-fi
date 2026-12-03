
// variables
const element = document.getElementById('element');
const background = document.getElementById('background');
let mode = null
mode = "menu"



function update(){
    setTimeout(function(){
        let posXElementINPUT = document.getElementById("posXElementINPUT").value / 10 + "vw";
        let posYElementINPUT = document.getElementById("posYElementINPUT").value / 10 + "vh";
        let sizeElementINPUT = document.getElementById("sizeElementINPUT").value;
        let rotateElementINPUT = document.getElementById("rotateElementINPUT").value / 2;
        let opacityElementINPUT = document.getElementById("opacityElementINPUT").value;
        let sizeBackgroundINPUT = document.getElementById("sizeBackgroundINPUT");
        let parallaxINPUT = document.getElementById("parallaxINPUT");

        
        element.style.left = posXElementINPUT;
        element.style.top = posYElementINPUT;
        element.style.rotate = rotateElementINPUT + "deg";

        //document.getElementById("element").style.left = posXElementINPUT + "vw";
        //document.getElementById("element").style.top = posYElementINPUT + "vh";
        document.getElementById("element").style.width = sizeElementINPUT + "px";
        document.getElementById("element").style.opacity = opacityElementINPUT / 100;
        (sizeBackgroundINPUT.checked) ? document.getElementById("background").style.backgroundSize = 'contain': document.getElementById("background").style.backgroundSize = 'cover';

        if(mode == "settings"){
            document.getElementById("menu").style.backdropFilter = "blur(4px)";
        }else{
            document.getElementById("menu").style.backdropFilter = "blur(0px)";
        }

        if(parallaxINPUT.checked){
            background.style.width = '105vw';
            background.style.height = '105vh';
            element.style.width = +sizeElementINPUT + (window.innerWidth / 100 * 0.5) + "px";
        }else{
            background.style.width = '100vw';
            background.style.height = '100vh';
            element.style.width = +sizeElementINPUT - (window.innerWidth / 100 * 0.5) + "px";
        }
        update()
    },1000/30);
}
update()

document.addEventListener('mousemove', function(event) {
    const x = Math.floor((event.clientX / window.innerWidth) * 100);
    const y = Math.floor((event.clientY / window.innerHeight) * 100);
    if(window.innerWidth >= 768 && event.clientX <= 125 && y >= 60 && mode == "menu" || window.innerWidth <= 768 && y >= 50 && mode == "menu"){
        mode = "settings";
        document.getElementById("settings").style.left = "0px";
    }
    if(window.innerWidth >= 768 && event.clientX >= 500 && mode == "settings" || window.innerWidth <= 768 && y <= 50 && mode == "settings"){
        mode = "settings";
        if(window.innerWidth <= 768){
            document.getElementById("settings").style.left = "-100vw";
            mode = "menu";
        }else{
            document.getElementById("settings").style.left = "-500px";
            mode = "menu";
        }
    }

    WTX = (window.innerWidth/2 - event.clientX) / -1000;
    WTY = (window.innerHeight/2 - event.clientY) / -1000;
    if(mode == "menu"){
        if(document.getElementById('parallaxINPUT').checked){
            background.style.transform = 'translateX(' + (WTX) + 'vw) translateY(' + WTY + 'vh)';
            element.style.transform = 'translateX(' + (WTX * 1.5) + 'vw) translateY(' + (WTY * 1.5) + 'vh)';
        }
    }else{
        background.style.transform = 'translateX(0px) translateY(0px)';
        element.style.transform = 'translateX(0px) translateY(0px)';
    }

});