const heart = document.getElementById("heart");

const total = 350;

const scale = 18;

let angle = 0;

const words = [];

for (let i = 0; i < total; i++) {

    const div = document.createElement("div");

    div.className = "love";

    div.innerText = "I Love You ❤️";

    heart.appendChild(div);

    words.push(div);

}

function drawHeart(){

    angle += 0.01;

    for(let i=0;i<total;i++){

        const t = (i / total) * Math.PI * 2;

        let x = 16 * Math.pow(Math.sin(t),3);

        let y =
            13 * Math.cos(t)
            -5 * Math.cos(2*t)
            -2 * Math.cos(3*t)
            -Math.cos(4*t);

        let z = Math.sin(angle + t) * 120;

        const rotateY = angle;

        const xx =
            x * Math.cos(rotateY)
            - z * Math.sin(rotateY);

        const zz =
            x * Math.sin(rotateY)
            + z * Math.cos(rotateY);

        const perspective = 700 / (700 - zz);

        const screenX =
            window.innerWidth/2
            + xx * scale * perspective;

        const screenY =
            window.innerHeight/2
            - y * scale * perspective;

        words[i].style.left = screenX + "px";
        words[i].style.top = screenY + "px";

        words[i].style.transform =
            `translate(-50%,-50%) scale(${perspective})`;

        words[i].style.opacity = perspective;
    }

    requestAnimationFrame(drawHeart);

}

drawHeart();
