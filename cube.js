

const WIDTH = 80;
const HEIGHT = 40;

let screen = [];
let depth = [];
let angleX = 0;
let angleY = 0;

// Rotate a 3D point
function rotate(x, y, z) {
    let y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
    let z1 = y * Math.sin(angleX) + z * Math.cos(angleX);
    let x2 = x * Math.cos(angleY) + z1 * Math.sin(angleY);
    let z2 = -x * Math.sin(angleY) + z1 * Math.cos(angleY);
    return { x: x2, y: y1, z: z2 };
}

// Draw a point on screen
function drawPoint(x, y, z, char) {
    let distance = 50;
    let scale = distance / (distance + z);
    
    
    let screenX = Math.floor(WIDTH / 2 + x * scale * 2);  // *2 for aspect ratio
    let screenY = Math.floor(HEIGHT / 2 + y * scale);
    let index = screenX + screenY * WIDTH;
    
    if (index >= 0 && index < screen.length && z > depth[index]) {
        depth[index] = z;
        screen[index] = char;
    }
}

function draw() {
    screen = Array(WIDTH * HEIGHT).fill(' ');
    depth = Array(WIDTH * HEIGHT).fill(-999);
    
    let size = 8;      
    let step = 0.5;    
    
    // Draw all 6 faces of the cube
    for (let i = -size; i <= size; i += step) {
        for (let j = -size; j <= size; j += step) {
            // Front face
            let p = rotate(i, j, -size);
            drawPoint(p.x, p.y, p.z, '@');
            
            // Back face
            p = rotate(i, j, size);
            drawPoint(p.x, p.y, p.z, '#');
            
            // Left face
            p = rotate(-size, i, j);
            drawPoint(p.x, p.y, p.z, '~');
            
            // Right face
            p = rotate(size, i, j);
            drawPoint(p.x, p.y, p.z, '$');
            
            // Top face
            p = rotate(i, -size, j);
            drawPoint(p.x, p.y, p.z, '*');
            
            // Bottom face
            p = rotate(i, size, j);
            drawPoint(p.x, p.y, p.z, '+');
        }
    }
    
    console.clear();
    console.log('\x1b[33m\x1b[1m');  
    
    let output = '';
    for (let i = 0; i < screen.length; i++) {
        output += screen[i];
        if ((i + 1) % WIDTH === 0) output += '\n';
    }
    console.log(output);
    console.log('\x1b[0m');  
    
    angleX += 0.03;
    angleY += 0.03;
}

setInterval(draw, 50);