let chuva = [];
let sliderVel;

function setup() {

  createCanvas(windowWidth, windowHeight);

  sliderVel = createSlider(1, 20);
  sliderVel.position(20, 20);

  for(let i = 0; i < 100; i++){

    chuva[i] = [];
    chuva[i][0] = random(width);
    chuva[i][1] = random(height);

  }

}

function draw() {

  background(0);

  let velocidade = sliderVel.value();

  let esquerda = 20;
  let direita = width - 80;
  let meio = 300;

  for(let i = 0; i < 100; i++){

    stroke(random(255), random(255), 255);

    line(chuva[i][0], chuva[i][1], chuva[i][0], chuva[i][1] + 15);

    chuva[i][1] = chuva[i][1] + velocidade;

    if(chuva[i][1] > height){

      chuva[i][0] = random(width);
      chuva[i][1] = random(-30, -5);

    }

  }

  fill(180);

  rect(esquerda, meio, 60, 60);
  rect(direita, meio, 60, 60);

  fill(0);

  textSize(35);

  text("<", 40, 340);
  text(">", direita + 20, 340);

}

function mouseClicked() {

  if(mouseX < 80)
    window.location.href = "index5.html";

  if(mouseX > width - 80)
    window.location.href = "index6.html";

}