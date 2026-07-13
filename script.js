const message = document.getElementById("message");
const buttons = document.getElementById("buttons");

const mainBtn = document.getElementById("mainBtn");

let stage = 0;

mainBtn.onclick = () => {

    if(stage===0){

        message.innerHTML="Wehhh sure na talaga 😏";

        stage++;

    }

    else if(stage===1){

        message.innerHTML="Sure Padaba? 🥺";

        buttons.innerHTML=`

            <button id="yes1">Yes</button>

            <button id="yes2">Yes</button>

        `;

        document.getElementById("yes1").onclick=celebrate;

        document.getElementById("yes2").onclick=celebrate;

    }

}

function celebrate(){

    document.body.style.background="#F3E8FF";

    buttons.innerHTML="";

    message.classList.add("bigMessage");

    message.innerHTML="💜<br>HAPPY 13TH PADABA KO!<br>WABUUU SO MUCHIEEE!! 🥹❤️";

    confetti({

        particleCount:250,

        spread:360,

        origin:{y:0.6}

    });

    confetti({

        particleCount:250,

        spread:360,

        origin:{y:0.3}

    });

    confetti({

        particleCount:250,

        spread:360,

        origin:{y:0.8}

    });

    createHearts();

}

function createHearts(){

    setInterval(()=>{

        let heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="💜";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=(20+Math.random()*30)+"px";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },5000);

    },150);

}