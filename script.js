let ship = document.getElementById("ship")
let shipLeft = window.innerWidth/2-50
let commet = document.getElementById("commet")
let commetTop = 0
let commetBottom = 100
let commetLeft =  window.innerWidth/2-50
let loop = true
let gravity = 10
let crashed = false
commet.style.left = commetLeft+"px" 
ship.style.left = shipLeft+"px" 
ship.style.bottom =0
document.addEventListener("keydown", (e)=>{
    if(e.key == "ArrowRight"){
        moveRight()
    }
    if(e.key == "ArrowLeft"){
        moveLeft()        
    }
    //reset
    if(e.key == "R"){
        gravity=10        
    }
})
function moveRight(){
    shipLeft+=10
    ship.style.left = shipLeft+"px"         
}
function moveLeft(){
    shipLeft-=10
    ship.style.left = shipLeft+"px"       
}
function fall(){
    commetTop+=gravity
    commet.style.top = commetTop+"px"
    if(commetTop > window.innerHeight){
        reset_commet()
    }
}
function reset_commet(){
    commetTop = 0
    commetLeft = Math.floor(Math.random()*window.innerWidth)
    ship.style.left = shipLeft+"px" 
    commet.style.top = commetTop+"px"
}
function gameLoop(){
    fall()
    if(crashed){
        commetTop = 0
        reset_commet()
    } 
}
function shipCollision(shipLeft, commetLeft, commetTop){
    let size = 100
    let ship = {
        top: window.innerHeight-size,
        bottom: window.innerHeight,
        left: shipLeft,
        right: shipLeft+size 
    }
    let commet = {
        top: commetTop,
        bottom: commetTop+size,
        left: commetLeft,
        right: commetLeft+size         
    }
    // c1 commetB > shipT
    //c2 commmetR > shipL
    //c3 commetL < shipR
    let c1 = commet.bottom > ship.top 
    let c2 = commet.right > ship.left
    let c3 = commet.left < ship.right
    if(c1 && c2 && c3 == true){
        crashed =true
        console.log("bog")
        return true
    }
}
setInterval(gameLoop,40)