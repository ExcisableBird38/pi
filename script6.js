let estrelaX = [];
let estrelaY = [];

let cometaX = 0;

function setup() {

  createCanvas(windowWidth, windowHeight);

  for(let i = 0; i < 100; i++){

    estrelaX[i] = random(width);
    estrelaY[i] = random(height);

  }

}

function draw() {

  background(0);

  for(let i = 0; i < 100; i++){

    fill(random(200, 255), random(200, 255), random(200, 255));

    circle(estrelaX[i], estrelaY[i], random(3, 8));

  }

  stroke(255);

  line(cometaX - 100, 200, cometaX, 200);
  line(cometaX - 80, 190, cometaX, 200);
  line(cometaX - 80, 210, cometaX, 200);

  fill(255, 255, 0);

  circle(cometaX, 200, 30);

  cometaX = cometaX + 5;

  if(cometaX > width + 100)
    cometaX = -100;

}