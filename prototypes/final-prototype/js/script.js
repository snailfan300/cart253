/**
 * "Longevity"
 * Joel P.
 *
 * Project about chronic fatigue and decaying bubbles. Heavy emphasis on the project's decay mechanic; without user input, the project eventually goes blank. All bubbles created will color shift, and new bubbles created will be color mapped to the current population of existing bubbles. More so meant to be abstract.
 */

"use strict";

const object = { // sets up the keycode for the space bar, as well as a starting hue for my hue variable, which otherwise returns pure white for the first instance (very jarring)
  hues: 0,
  keyNumber: 32,
};

let bubbles = []; // array that holds all bubble objects

function setup() { // uses hsb color mode so that the hue can be shifted/calculated very easily
  createCanvas(1200, 900);
  ellipseMode(CENTER);
  colorMode(HSB);
}

function draw() { // background has a very faint alpha to give all moving bubbles a slight "afterimage"
  background(0, 0, 0, 0.4);

  for (let bubble of bubbles) { // calls all functions related to creating, moving, and expiring
    bubble.create();

    bubble.move();

    bubble.boundaries();

    bubble.decrease();

    bubble.lossVelocity();
  }

  for (let i = 0; i < bubbles.length; i++) { // if the size OR opacity of an individual bubble is less than or equal to zero, splice it from the array. this saves on space, and also allows map() to work correctly (instead of having invisible bubbles everywhere contributing to the population count) additionally, bubble size will continue to grow negatively if not spliced, which has the opposite intended effect
    if (bubbles[i].size <= 0 || bubbles[i].opac <= 0) {
      bubbles.splice(i, 1);
    }
  }

  bubbles.forEach(hueChange);
}

function hueChange(hue) { // maps the colors of the newest bubble instances to the current population count
  object.hues = map(bubbles.length, 0, 300, 0, 360) + random(-50, 10);

  for (let i = 0; i < bubbles.length; i++) {
    if (bubbles[i].hues >= 360) {
      bubbles[i].hues = 0;
    }
  }
}

function keyPressed(event) {
  if (event.keyCode === object.keyNumber) {
    for (let i = 0; i < 5; i++) {
      let bubble = new bubbleClass(
        random(0, width),
        random(0, height),
        random(120, 360),
        random(-9, 9),
        random(-9, 9),
        object.hues,
        random(0.05, 0.4)
      );
      bubbles.push(bubble);
    }
  }
}

class bubbleClass {
  constructor(x, y, size, velocityX, velocityY, hues, opac) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.velocityX = velocityX;
    this.velocityY = velocityY;
    this.hues = object.hues;
    this.opac = opac;
  }

  create() {
    push();
    noStroke();
    fill(this.hues, 67, 95, this.opac);
    ellipse(this.x, this.y, this.size);
    pop();
  }

  move() {
    this.x += this.velocityX;
    this.y += this.velocityY;
  }

  boundaries() { // checks canvas edges and allows bubbles to bounce off when colliding
    if (this.x < 0 || this.x > width) {
      this.velocityX = this.velocityX * -1;
    }

    if (this.y < 0 || this.y > height) {
      this.velocityY = this.velocityY * -1;
    }
  }

  decrease() { // lowers size and opacity with time. increases hue, which visibly appears as any bubble cycling through the spectrum
    this.size = this.size - 0.2;
    this.hues = this.hues + 0.5;
    this.opac -= 0.0003;
  }

  lossVelocity() { // slowly lowers velocity with time
    this.velocityX = this.velocityX * 0.996;
    this.velocityY = this.velocityY * 0.996;

    // uses absolute value to account for positive and negative velocity, which both occur
    if (abs(this.velocityX) < 0.01) {
      this.velocityX = 0;
    }

    if (abs(this.velocityY) < 0.01) {
      this.velocityY = 0;
    }
  }
}
