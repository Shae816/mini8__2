let b1=false
let b2=false
let b3=false
let linesaved=[]
let pick=[]
let barr=[]
let truenum=0
function setup() {
  createCanvas(400, 400);
  
  
}

function draw() {
  background(220);
barr=[b1,b2,b3]
  circle(100,200,30)
  circle(200,40,50)
  circle(300,200,30)
  truenum=0
  for(let i=0;i<barr.length;i++){
   
    if(barr[i]===true){
      truenum+=1
    }
     
  }
  
     if(truenum>=2){
 linesaved.push(pick[0],pick[1],pick[2],pick[3])
  for(let i=0;i<linesaved.length;i+=4){
    line(linesaved[i],linesaved[i+1],linesaved[i+2],linesaved[i+3])
  }
  

  }
 
  
}
function mousePressed(){
  if(pick.length>=4){
    pick.splice(0,2)
    
  }
  if(mouseX<120&&mouseX>80&&mouseY>180&&mouseY<220){
    b1=true
    pick.push(100)
    pick.push(200)
  }
  if(mouseX<220&&mouseX>180&&mouseY>20&&mouseY<60){
    b2=true
    pick.push(200)
     pick.push(40)
  }
  if(mouseX<320&&mouseX>280&&mouseY>180&&mouseY<220){
    b3=true
    pick.push(300)
    pick.push(200)
  }
  

  
  
     
    
    
    
  
  
}