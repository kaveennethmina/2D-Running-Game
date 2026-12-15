function controller(event){

    if(event.key == "Enter"){
        if(runWorker == 0){
         run();
         runSound.play();
         scoreUpdate();
         movebackground();
         
         flameMarginLeft.forEach(createFlame);
        }
   }

   if(event.key == " "){
     if(jumpworker == 0) {
         if(runWorker != 0){
         clearInterval(runWorker);
         runSound.pause();
         jump();
         jumpSound.play();
         } 

        }

    }

}

var runImage = 1;
var runWorker = 0;
var runSound = new Audio("image/run.mp3");
runSound.loop = true;

function run(){
    runWorker = setInterval(()=>{
        runImage = runImage + 1;


         if(runImage == 9){
            runImage = 1;
        }
    
        
  document.getElementById("boy").src="image/run"+ runImage +".png";
    },150);

}
var jumpImage = 1;
var jumpworker = 0;
var jumpMarginTop = 502;
var jumpSound = new Audio("image/jump.mp3");
function jump (){
    jumpworker = setInterval(()=>{
        jumpImage = jumpImage + 1;

        if(jumpImage < 8){
            jumpMarginTop = jumpMarginTop - 10;
            document.getElementById("boy").style.marginTop = jumpMarginTop +"px";
         }
         if(jumpImage > 7){ jumpMarginTop = jumpMarginTop + 10;
            document.getElementById("boy").style.marginTop = jumpMarginTop +"px";


        }

     if(jumpImage == 13){
        jumpImage = 1;
        clearInterval(jumpworker);
        run();
        runSound.play();
        jumpworker = 0;
    }

    document.getElementById("boy").src = "image/jump"+jumpImage+".png";
    },150);

}

var score = 0;
var scoreWorker = 0;
function scoreUpdate(){
    scoreWorker = setInterval(()=>{

        if(score == 10000){
            alert("you won");
            window.location.reload();
        }

        score = score + 50;
        document.getElementById("score").innerHTML = score;
    },150);
}
var backgroundX = 0;
var backgroundWorker = 0;
function movebackground(){
    backgroundWorker = setInterval(()=>{
        backgroundX = backgroundX - 10;
        document.getElementById("background").style.backgroundPositionX = backgroundX +"px";
    },50);
}
var deadImage = 1;
var deadworker = 0;
var deadSound = new Audio("image/dead.mp3");
function dead(){
    deadworker = setInterval(()=>{
        deadImage = deadImage + 1;
        if(deadImage == 11){
            deadImage = 1;
            deadSound.pause();
            clearInterval(jumpworker);
            alert("Game over!");
            window.location.reload();
        }
        document.getElementById("boy").src="image/dead" + deadImage + ".png";
    },100);
}


var flameMarginLeft = [1500,2000,3000,4000,5000,6000,7000,8000,9000];
var flameWokwer = 0;

function createFlame(x){


    var f = document.createElement("img")  
    f.src = "image/flame.gif"; 
    f.className = "flame"; 
    f.style.marginLeft = x +"px";  
    document.getElementById("background").appendChild(f);

    flameWokwer = setInterval(()=>{

        if(flameWokwer != 0){
           x = x - 20;
           f.style.marginLeft = x + "px";
        }

        if(x == 200){
            if(jumpworker == 0){
                clearInterval(runWorker);
                runSound.pause();
                
                clearInterval(scoreWorker);

                clearInterval(flameWokwer);
                flameWokwer = 0;

                clearInterval(backgroundWorker);

                dead();
                deadSound.play();

            }

        }

    },75);
}