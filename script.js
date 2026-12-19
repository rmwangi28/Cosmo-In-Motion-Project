const flower = document.getElementById("flower");
const animationButton = document.getElementById("animationButton");
//character grid elements
const width = 60;  //columns (X-axis)
const height = 45; //row (Y-axis)

const centerX = Math.floor(width / 2);  //calculates the center of the character grid
const centerY = 13; //calculates the center of the character grid, the circle needs a center and a radius
const radius = 7;  //Defining the circle's radius
const aspectRatio = 2;
const petalCount = 8; //how many petals the flower has
const petalLength = 4; // how much the radius expands and contract around the base 
const stemLength = 27; //length of the stem
const leafLength = 7; //length of the leaf
const leafWidth = 2; // width of the leaf
const leafStartY = centerY + 20; //where the first leaf connects to the stem
const leafOffset = 5; // vertical seperation between the leaves
let rotationAngle = 0; //initial rotation angle
const rotationSpeed = 0.02;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let isAnimating = !prefersReducedMotion;
let animationId = null; // assign null because we dont have a scheduled animation frame yet
const viewingDistance = 80; //the distance between the viewer and the flower 
const petalColor = "#F4A7C5";
const petalHightlight = "#FFD1E8";
const petalShadow = "#B66A9B";
const centerColor = "#F5D76E";
const stemColor = "#8FAF8B";
const leafColor = "#A8C69F"; //color for the flower

const grid = []; // stores characters we display
const points = []; //stores the points about the flower
const depthBuffer = []; //keeps track of how close the points are
const colorGrid = []; // storing the color for the characters

//character grid dimensions
for (let y = 0; y < height; y++){
    const row = [];
    const depthRow = [];
    const colorRow = [];
    
    //fill each row with spaces
    for( let x = 0; x < width; x++){
        row.push(" ");
        depthRow.push(Infinity);
        colorRow.push("");
    }
    grid.push(row);
    depthBuffer.push(depthRow);
    colorGrid.push(colorRow);
}

//Store individual points of the flower
function addPoint(x, y, z, character, color){
   points.push({
        x: x,
        y: y,
        z: z,
        character: character,
        color: color
    });
}
//shading function for the colors 
function getShadedColor(color, depth){
    if (color === petalColor){
        if (depth > 5){
            return petalHightlight;
        }
        else if(depth < -5){
            return petalShadow;
        }
    }
    return color;
}
//resuable function to generate a circle
function drawCircle(cx, cy, r, character, color) {
    //Generate points around the circumference
for (let angle = 0; angle < 2 * Math.PI; angle+= 0.05) {
   const x = Math.round(cx + r * Math.cos(angle)* aspectRatio);
   const y  = Math.round(cy + r * Math.sin(angle));
    
    
    addPoint(x, y, 0, character, color); //storing the flower's center in points array
   }
}
//Draw a leaf function
function drawLeaf(startX, startY, direction){
    for (let i = 0; i <= leafLength; i++){
        const progress = i / leafLength;
        const thickness = leafWidth * Math.sin(progress * Math.PI); {
            const x = startX + i * direction;
            const y = startY - i * 0.6;

            for (let offset = -thickness; offset <= thickness; offset += 0.5){
                addPoint(Math.round(x), Math.round(y + offset), 0, "▪", leafColor);
            }
        }
    }
}
//draw the flower stem
for(let y = centerY; y < centerY + stemLength; y++){
   addPoint(centerX, y, 0, "|", stemColor);  //0 is the z coordinate
}
//Store the leaf coordinates
drawLeaf(centerX, leafStartY, -1); //left side of the leaf
drawLeaf(centerX, leafStartY - leafOffset, 1); //right side of the leaf direction

//generate the flower outline and fill flower petals
for(let angle = 0; angle < 2 * Math.PI; angle += 0.025) {
    
    const dynamicRadius = radius + petalLength * Math.cos(petalCount * angle);

    for(let distance = 0; distance <= dynamicRadius; distance += 0.25){
    
    const x = Math.round(centerX + distance * Math.cos(angle) * aspectRatio); // control how far the point is from the center, controls the shape
    const y = Math.round(centerY + distance * Math.sin(angle)); 

     addPoint(x, y, 0, "*", petalColor); 
    }
}

//Fill the flower center using concentric circles
for(let r = 0; r <= 2; r+= 0.25){
   drawCircle(centerX, centerY, r, "o", centerColor);
}

console.log(points[points.length - 1]); //inspect stored points

//render the flower
function renderFlower() {

    // Clear the previous frame
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            grid[y][x] = " ";
            depthBuffer[y][x] = -Infinity;
            colorGrid[y][x] = "";
        }
    }

//show the stored points onto the character grid
for (const point of points){
    //calculate the horizontal distance from the rotation axis
    const relativeX = point.x - centerX;

    //calculate the rotated coordinates
    const rotatedX = relativeX * Math.cos(rotationAngle);
    const rotatedZ = -relativeX * Math.sin(rotationAngle);

    //calculating perspective
    const scale = viewingDistance / (viewingDistance - rotatedZ);

    // Convert the rotated coordinates into screen coordinates
    const screenX = Math.round(centerX + rotatedX * scale);
    const screenY = Math.round(centerY + (point.y - centerY) * scale);

     // Check that the coordinates are inside the grid
    if (screenX >= 0 && screenX < width &&
        screenY >= 0 && screenY < height) {
            if (rotatedZ >= depthBuffer[screenY][screenX]){
                grid[screenY][screenX] = point.character;
                depthBuffer[screenY][screenX] = rotatedZ;
                colorGrid[screenY][screenX] = getShadedColor(point.color, rotatedZ);
            }
        
    }

}


//Convert the row into a string
let output = "";
for (let y = 0; y < height; y++){
    for(let x = 0; x < width; x++){
        const character = grid[y][x];
        const color =colorGrid[y][x];

        if(character === " "){
            output += " ";
        }
        else{
            output += `<span style="color: ${color};">${character}</span>`;
        }
    }
    output += "\n";
}
flower.innerHTML = output;

} // closing of renderFlower()

//animate the flower
function animate(){
    if(isAnimating){
    rotationAngle += rotationSpeed;
    renderFlower();
    animationId = requestAnimationFrame(animate);
    //request the next animation frame and assign the value to its id
    }
}
if(!isAnimating){
    animationButton.textContent = "Press to Resume";
}
renderFlower();
animate();
//button to pause animation
animationButton.addEventListener("click", function() {
if (isAnimating){
    isAnimating = false;
    cancelAnimationFrame(animationId);
    animationId = null;
    animationButton.textContent = "Resume";

} else{
    isAnimating = true;
    animationButton.textContent = "Press to Pause";
    animate();
}
});

