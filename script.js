/*==========================================
            NAVBAR SCROLL
==========================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.style.background = "rgba(0,79,63,.98)";
        navbar.style.boxShadow = "0 15px 35px rgba(0,0,0,.2)";
        navbar.style.marginTop = "0";
        navbar.style.borderRadius = "0 0 18px 18px";

    } else {

        navbar.style.background = "rgba(0,79,63,.82)";
        navbar.style.boxShadow = "none";
        navbar.style.marginTop = "20px";
        navbar.style.borderRadius = "18px";

    }

});


/*==========================================
            CONTADORES
==========================================*/

const counters = document.querySelectorAll(".mini-card h2");

const startCounter = (counter)=>{

    const original = counter.innerText;

    const target = parseFloat(original.replace(/[^\d.]/g,""));

    let current = 0;

    const increment = target / 60;

    function update(){

        current += increment;

        if(current >= target){

            counter.innerText = original;

            return;

        }

        if(original.includes("%")){

            counter.innerText = current.toFixed(1)+"%";

        }

        else if(original.includes("+")){

            counter.innerText = Math.floor(current)+"+";

        }

        else{

            counter.innerText = Math.floor(current);

        }

        requestAnimationFrame(update);

    }

    update();

}

const observerCounter = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const nums = entry.target.querySelectorAll("h2");

            nums.forEach(startCounter);

            observerCounter.unobserve(entry.target);

        }

    })

})

document.querySelectorAll(".hero-stats").forEach(card=>{

    observerCounter.observe(card);

});


/*==========================================
        CALENDARIO
==========================================*/

const matches = document.querySelector(".matches");

const buttons = document.querySelectorAll(".tabs button");

const games = {

    futbol:`

    <div class="match">

        <h3>SENA Centro vs SENA Norte</h3>

        <span>14 Julio · 8:00 AM</span>

    </div>

    <div class="match">

        <h3>SENA Sur vs SENA Occidente</h3>

        <span>15 Julio · 10:00 AM</span>

    </div>

    `,

    voley:`

    <div class="match">

        <h3>Equipo A vs Equipo B</h3>

        <span>16 Julio · 9:30 AM</span>

    </div>

    <div class="match">

        <h3>Equipo C vs Equipo D</h3>

        <span>17 Julio · 2:00 PM</span>

    </div>

    `,

    tenis:`

    <div class="match">

        <h3>Jugador 1 vs Jugador 2</h3>

        <span>18 Julio · 11:00 AM</span>

    </div>

    <div class="match">

        <h3>Jugador 3 vs Jugador 4</h3>

        <span>18 Julio · 3:00 PM</span>

    </div>

    `

}

buttons.forEach((btn,index)=>{

    btn.addEventListener("click",()=>{

        buttons.forEach(b=>b.style.background="rgba(255,255,255,.12)");

        btn.style.background="#FF7A4A";

        matches.style.opacity="0";

        setTimeout(()=>{

            if(index==0){

                matches.innerHTML=games.futbol;

            }

            if(index==1){

                matches.innerHTML=games.voley;

            }

            if(index==2){

                matches.innerHTML=games.tenis;

            }

            matches.style.opacity="1";

        },250);

    })

});


/*==========================================
        SCROLL REVEAL
==========================================*/

const reveals = document.querySelectorAll(

".partners,.dashboard,.features,.calendar,.process,.metrics,.testimonials,.cta"

);

const reveal = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    })

},{
    threshold:.15
});

reveals.forEach(sec=>{

    sec.style.opacity="0";

    sec.style.transform="translateY(60px)";

    sec.style.transition=".8s";

    reveal.observe(sec);

});


/*==========================================
        EFECTO HERO
==========================================*/

const heroImage = document.querySelector(".hero-right img");

window.addEventListener("mousemove",(e)=>{

    const x = (window.innerWidth/2 - e.clientX)/40;

    const y = (window.innerHeight/2 - e.clientY)/40;

    heroImage.style.transform = `rotateY(${-x}deg) rotateX(${y}deg)`;

});


/*==========================================
        BOTONES
==========================================*/

document.querySelectorAll(".btn").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-5px) scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0) scale(1)";

    });

});


/*==========================================
        AÑO AUTOMÁTICO
==========================================*/

const copy=document.querySelector(".copyright");

if(copy){

    copy.innerHTML=`© ${new Date().getFullYear()} ViveSport | Todos los derechos reservados.`;

}