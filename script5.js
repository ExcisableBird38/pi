let peixeX = 0;

function setup() {

  createCanvas(windowWidth, windowHeight);

}

function draw() {

  background(0, 100, 200);

  fill(220, 220, 100);
  rect(0, 850, 2000, 300);

  stroke(0);

  for(let x = 50; x < width; x = x + 50){

    line(x, 850, x, 700);

    line(x, 850, x - 10, 730);

    line(x, 850, x + 10, 760);

  }

  fill(255);

  circle(150, 700, 20);
  circle(160, 650, 15);
  circle(170, 600, 10);

  circle(900, 750, 20);
  circle(910, 700, 15);
  circle(920, 650, 10);

  circle(1400, 720, 20);
  circle(1410, 670, 15);
  circle(1420, 620, 10);

  fill(255, 100, 0);

  circle(peixeX, 400, 80);

  line(peixeX - 40, 400, peixeX - 70, 370);
  line(peixeX - 40, 400, peixeX - 70, 430);

  fill(0);

  circle(peixeX + 15, 390, 10);

  peixeX = peixeX + 3;

  if(peixeX > width + 300)
    peixeX = -300;

}