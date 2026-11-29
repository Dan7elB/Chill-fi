var element = document.getElementById('element');
var background = document.getElementById('background');

function update(){
    setTimeout(function(){
        var posXElementINPUT = document.getElementById("posXElementINPUT").value / 10 + "vw";
        var posYElementINPUT = document.getElementById("posYElementINPUT").value / 10 + "vh";
        var sizeElementINPUT = document.getElementById("sizeElementINPUT").value;
        var rotateElementINPUT = document.getElementById("rotateElementINPUT").value;
        var opacityElementINPUT = document.getElementById("opacityElementINPUT").value;
        var sizeBackgroundINPUT = document.getElementById("sizeBackgroundINPUT");
        
        element.style.transform = `translate(${posXElementINPUT},${posYElementINPUT}) rotate(${rotateElementINPUT}deg)`;

        //document.getElementById("element").style.left = posXElementINPUT + "vw";
        //document.getElementById("element").style.top = posYElementINPUT + "vh";
        document.getElementById("element").style.width = sizeElementINPUT + "px";
        document.getElementById("element").style.opacity = opacityElementINPUT / 100;
        (sizeBackgroundINPUT.checked) ? document.getElementById("background").style.backgroundSize = 'contain': document.getElementById("background").style.backgroundSize = 'cover';

        update()
    },1000/60);
}
update()