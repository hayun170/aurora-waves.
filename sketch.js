let t = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {

  // 배경
  background(8, 10, 25, 35);

  // 별
  fill(255,40);
  for(let i=0;i<30;i++){
    circle(random(width),random(height),random(1,3));
  }

  let amp = map(mouseY,0,height,30,180);
  let freq = map(mouseX,0,width,0.005,0.03);

  for(let j=0;j<7;j++){

    beginShape();

    let r = 80 + j*20;
    let g = 180 + j*8;
    let b = 255;

    fill(r,g,b,35);
    stroke(r,g,b,120);
    strokeWeight(2);

    vertex(0,height);

    for(let x=0;x<=width;x+=10){

      let y =
      height*0.35+
      j*45+
      sin(x*freq+t+j)*amp*0.6+
      sin(x*0.01+t*0.7)*25;

      vertex(x,y);

    }

    vertex(width,height);

    endShape(CLOSE);

    noStroke();
  }

  fill(255);
  textSize(18);
  text("Move Mouse",30,40);
  text("← → : Frequency",30,70);
  text("↑ ↓ : Amplitude",30,95);

  t+=0.02;
}

function windowResized(){
  resizeCanvas(windowWidth,windowHeight);
}