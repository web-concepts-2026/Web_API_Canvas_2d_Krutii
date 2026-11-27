const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const size = document.getElementById("size");
const color = document.getElementById("color");
let drawing = false;

canvas.onmousedown = function(e){
    drawing = true;
    ctx.lineWidth = size.value;
    ctx.strokeStyle = color.value;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
};

canvas.onmousemove = function(e){
    if (drawing) {
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    }
};

canvas.onmouseup = function(){
    drawing = false;
};