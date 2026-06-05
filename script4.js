let angulo = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {

  background(0, 10);

  for(let i = 0; i < 200; i++){

    let raio = i * 2;

    let x = raio * cos(angulo + i) + width / 2;
    let y = raio * sin(angulo + i) + height / 2;

    fill(random(255), random(255), random(255));

    circle(x, y, 8);

  }

  angulo = angulo + 0.02;

}