const container=document.querySelector("#container");
const CONTAINER_SIZE=960;

function randomRGB(){
    const r=Math.floor(Math.random()*256);
    const g=Math.floor(Math.random()*256);
    const b=Math.floor(Math.random()*256);

    return `rgb(${r},${g},${b})`;
}

function createGrid(size){
    container.innerHTML="";
    const squareSize=CONTAINER_SIZE/size;
    for(let i=0;i<size*size;i++){
        const square=document.createElement("div");

        square.style.width=`${squareSize}px`
        square.style.height=`${squareSize}px`
        square.classList.add("square");
        square.style.backgroundColor=randomRGB();
        square.style.opacity=0;

        square.opacityLevel=0;
        square.addEventListener("mouseenter",()=>{
            if(square.opacityLevel<1){
                square.opacityLevel+=0.1;
                square.style.opacity=square.opacityLevel;
            }
        });
        
        square.textContent=" ";
        container.appendChild(square);
    }
}

const button=document.querySelector("#grid");
button.addEventListener("click",() =>{
    let input=prompt("Enter number of squares per side");
    if(input===null || input.trim()==="")return;

    let size=Number(input);
    if(isNaN(size) || size<1 || size>100)return;

    createGrid(size);

});
createGrid(16);
