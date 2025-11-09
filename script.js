const canvas = document.getElementById("canvas");
const ctx = canvas.getContext('2d');

function setCanvasDims(){
  const [width , height] = getCanvasDims();
  canvas.width = width;
  canvas.height = height;
}


function getCanvasDims(){
  return [Number.parseInt(getComputedStyle(canvas).width) , Number.parseInt(getComputedStyle(canvas).height)];
}

(function init(){
  setCanvasDims();
  document.addEventListener('resize' , ()=>setCanvasDims);
})();

class Draw{
  static circle(x = 0 , y =0, radius = 10){
    ctx.beginPath();
    ctx.arc(x , y, radius , 0 , 2 * Math.PI , true);
    ctx.closePath();
  }



  static polygon( x , y  ,numberOfCorners , radius = 100 , dotRadius = 5 , color='orange'){
    for(let i = 0 ; i < numberOfCorners ; i++){
      ctx.fillStyle=color;
      const angle = 2 * Math.PI / numberOfCorners * i;
      this.circle(x + radius * Math.sin(angle) , y +radius * Math.cos(angle) , dotRadius);
      ctx.fill();
    }
  }
}


const angle = Math.PI / 8;
const radius = 100;

function radian(angle){
    return angle/180 * Math.PI;
}

console.log(Math.sin(radian(angle)));


function animate(){
  const canvasDims = getCanvasDims();
  ctx.clearRect(0,0, canvasDims[0] , canvasDims[1]);
  const center = canvasDims.map(value=>value/2);
  Draw.circle(center[0] , center[1] , 5);
  ctx.fillStyle = "yellow";
  ctx.fill();

  for(let i = 0; i < 1000 ; i++){
    Draw.polygon(center[0] , center[1] , i%50 , 10 + 0.5* i , 2 ,  `rgb(255 , ${50 + i %200} , ${2*i%255})`);

  }


  


  requestAnimationFrame(animate);
}

animate();


