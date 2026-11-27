const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const size = document.getElementById("size");
const color = document.getElementById("color");
let drawing = false;
let mode = "draw";

document.getElementById("draw").onclick = function(){
    mode = "draw";
};
document.getElementById("erase").onclick = function(){
    mode = "erase";
};

canvas.onmousedown = function(e){
    drawing = true;
    ctx.lineWidth = size.value;
    if (mode == "erase"){
        ctx.strokeStyle = "white";
    } else{
        ctx.strokeStyle = color.value;
    }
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