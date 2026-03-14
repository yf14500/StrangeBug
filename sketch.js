let t = 0;

function setup() {
    createCanvas(windowWidth, windowHeight);
    stroke(255, 96);
    background(9);
}

function draw() {
    clear();

    // ??????
    t += PI / 160;

    for (let i = 100000; i > 0; i--) {
        let x = i;
        let y = i / 235.0;
        drawFishPoint(x, y);
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function drawFishPoint(x, y) {
    let k = (4 + sin(y*2 - t) * 3) * cos(x/29);
    let e = y / 8 - 13;
    let d = sqrt(k*k + e*e);
    let q = 3*sin(2*k) + 0.3/k + sin(y/25) * k * (9 + 4*sin(e*9 - d*3 + t*2));
    let c = d - t;
    let u = q + 30*cos(c) + width / 2;
    let v = q * sin(c) + 39 * d - 200;
    point(u, v);
}
