let estrelaX = [];
let estrelaY = [];
let direita;

function setup() {

  createCanvas(windowWidth, windowHeight);

  for(let i = 0; i < 100; i++){

    estrelaX[i] = random(width);
    estrelaY[i] = random(height);

  }

}

function draw() {

  direita = width - 80;

  background(20, 20, 50);

  fill(255, 255, 0);

  for(let i = 0; i < 100; i++){

    circle(estrelaX[i], estrelaY[i], 5);

    line(mouseX, mouseY, estrelaX[i], estrelaY[i]);

  }

  fill(255);

  circle(mouseX, mouseY, 30);

  fill(180);

  rect(20, 300, 60, 60);
  rect(direita, 300, 60, 60);

  fill(0);

  textSize(35);

  text("<", 40, 340);
  text(">", direita + 20, 340);

}

function mouseClicked() {

  if(mouseX > 20 && mouseX < 80 && mouseY > 300 && mouseY < 360)
    window.location.href = "index1.html";

  if(mouseX > direita && mouseX < direita + 60 && mouseY > 300 && mouseY < 360)
    window.location.href = "index2.html";

}