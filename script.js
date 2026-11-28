const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", {willReadFrequently: true});
const size = document.getElementById("size");
const color = document.getElementById("color");
let drawing = false;
let mode = "draw";
let history = [];

function save(){
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
}

document.getElementById("draw").onclick = function(){
    mode = "draw";
};
document.getElementById("erase").onclick = function(){
    mode = "erase";
};

canvas.onmousedown = function(e){
    save();
    drawing = true;
    ctx.lineWidth = size.value;
    if (mode == "erase"){
        ctx.strokeStyle = "white";
    }
    else{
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

document.getElementById("undo").onclick = function(){
    if (history.length > 0){
        ctx.putImageData(history.pop(), 0, 0);
    }
};

document.getElementById("clear").onclick = function(){
    save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
};