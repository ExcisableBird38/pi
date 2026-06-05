let angulo = 0;
let direita;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {

  direita = width - 80;

  let centroX = width / 2;
  let centroY = height / 2;

  background(0, 20);

  for(let i = 0; i < 100; i++){

    let x = 300 * cos(angulo + i) + centroX;
    let y = 300 * sin(angulo + i) + centroY;

    stroke(random(255), random(255), random(255));

    line(centroX, centroY, x, y);

  }

  angulo = angulo + 0.01;

  fill(180);

  rect(20, centroY - 30, 60, 60);
  rect(direita, centroY - 30, 60, 60);

  fill(0);

  textSize(35);

  text("<", 40, centroY + 10);
  text(">", direita + 20, centroY + 10);

}

function mouseClicked() {

  if(mouseX < 80)
    window.location.href = "index3.html";

  if(mouseX > direita)
    window.location.href = "index4.html";

}