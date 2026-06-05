let angulo = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {

  background(0);

  let centroX = width / 2;
  let centroY = height / 2;

  fill(255, 255, 0);
  circle(centroX, centroY, 100);

  noFill();
  stroke(100);

  circle(centroX, centroY, 200);
  circle(centroX, centroY, 350);
  circle(centroX, centroY, 500);

  fill(0, 0, 255);

  let x1 = 100 * cos(angulo) + centroX;
  let y1 = 100 * sin(angulo) + centroY;

  circle(x1, y1, 30);

  fill(255, 0, 0);

  let x2 = 175 * cos(angulo + 50) + centroX;
  let y2 = 175 * sin(angulo + 50) + centroY;

  circle(x2, y2, 40);

  fill(0, 255, 0);

  let x3 = 250 * cos(angulo + 100) + centroX;
  let y3 = 250 * sin(angulo + 100) + centroY;

  circle(x3, y3, 50);

  angulo = angulo + 0.02;

}