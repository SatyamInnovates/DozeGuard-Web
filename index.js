import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = "https://kkiipqwmwgfmyidkadtd.supabase.co";
const supabasekey = "sb_publishable_P4yiB295fgMtynpodMzSFQ_EATniVWE";

const supabase = createClient(supabaseUrl, supabasekey);

const userMenu = document.getElementById("user-menu");
const userIcon = document.getElementById("user-icon");
const userDropdown = document.getElementById("user-dropdown");
const userEmail = document.getElementById("user-email");
const logoutBtn = document.getElementById("logout-btn");



async function checkUser() {
    const { data : {session}} = await supabase.auth.getSession();

    if (session){
        userMenu.style.display = "block";
        userEmail.textContent = session.user.email;
    } else {
        userMenu.style.display = "none";
    }
}
checkUser()

supabase.auth.onAuthStateChange((event, session) => {

    if (session) {
        userMenu.style.display = "block";
        userEmail.textContent = session.user.email;
    } else {
        userMenu.style.display = "none";
    }

});

userIcon.addEventListener("click", () => {
    userDropdown.classList.toggle("active");
});


logoutBtn.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error(error.message);
        return;
    }

    window.location.href = "/";
});

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".how-it-works");
    if (!section) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const steps = section.querySelector(".steps")
                steps.classList.add("active");  
                steps.querySelectorAll(".step").forEach(step => {
                    step.classList.add("show");
                });

                observer.unobserve(section);
            }
        });
    }, {threshold: 0.2});
    observer.observe(section);}
);


const hero = document.querySelector('.hero');
const actions = document.querySelector('.actions');

// actions.addEventListener('mouseenter', () => {
//     hero.classList.add('curve-active');
// });

// actions.addEventListener('mouseleave', () => {
//     hero.classList.remove('curve-active');
// });


const faqItems = document.querySelectorAll(".faq-item")

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    answer.style.display = "none";

    question.addEventListener("click",() => {
        const isOpen = answer.style.display==="block";
        const icon = question.querySelector("[data-lucide]");

        answer.style.display = isOpen ? "none" : "block";

        icon.setAttribute("data-lucide", isOpen ? "plus" : "minus");

        lucide.createIcons();
    });
    lucide.createIcons();
})

const size = 2.5;
const dots = [[0,8,2,10], [12,4,14,6], [3,11,1,9], [15,7,13,5]];

function setupWave(canvas) {
    const ctx = canvas.getContext("2d");
    const offset = Math.random() * 3000; 
    const base = "greenyellow";

    function draw(time = 0) {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const t = time * 0.0004;
        const cols = canvas.width / size;
        const rows = canvas.height / size;
        const mid = rows / 2;


        const center = (((time + offset) * 0.0003) % 1.5 - 0.25) * cols;
        const head = cols * 0.015;   
        const tail = cols * 0.12;  

        let current = base;
        ctx.fillStyle = base;
        for (let x = 0; x < cols; x++) {
            const middle = mid + Math.sin(x * 0.02 + t) * 1.5;
            const thick = 6 + Math.sin(x * 0.04 - t * 1.5) * 1.9; 

            for (let y = 0; y < rows; y++) {
                const glow = 1 - Math.abs(y - middle) / thick;
                if (glow <= (dots[y % 4][x % 4] + 0.5) / 16) continue;

  
                const dist = x + (y - mid) * 1.5 - center;
                let shine = dist <= 0
                    ? Math.max(0, 1 + dist / tail)   
                    : Math.max(0, 1 - dist / head);  
                shine *= 0.8 + 0.2 * Math.sin(x * 3.1 + y * 5.7 + time * 0.02);

                const color = shine > 0.03
                    ? `rgb(${173 * (1 - shine * 1) | 0}, ${255 * (1 - shine * 1) | 0}, ${47 * (1 - shine * 1) | 0})`
                    : base;

                if (color !== current) {
                    ctx.fillStyle = color;
                    current = color;
                }
                ctx.fillRect(x * size, y * size, size, size);
            }
        }

        requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

document.querySelectorAll(".wave").forEach(setupWave);

function drawVerticalWave(canvas) {
    const ctx = canvas.getContext("2d");
    const phase = Number(canvas.dataset.phase || 0);

    function render() {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // still gradient along the wave, no motion
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, "greenyellow");
        grad.addColorStop(0.5, "#35e6a1");
        grad.addColorStop(1, "greenyellow");
        ctx.fillStyle = grad;

        const cols = canvas.width / size;
        const rows = canvas.height / size;

        for (let y = 0; y < rows; y++) {
            const middle = cols / 2 + Math.sin(y * 0.03 + phase) * 6;
            const thick = 7 + Math.sin(y * 0.05 - phase) * 2.5;

            for (let x = 0; x < cols; x++) {
                const glow = 1 - Math.abs(x - middle) / thick;
                if (glow > (dots[y % 4][x % 4] + 0.5) / 16) {
                    ctx.fillRect(x * size, y * size, size, size);
                }
            }
        }
    }

    render();
    new ResizeObserver(render).observe(canvas);
}

document.querySelectorAll(".wave-v").forEach(drawVerticalWave);







const storySteps = document.querySelectorAll(".story-step");
const visuals = document.querySelectorAll(".visual");

const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const active = [...storySteps].indexOf(entry.target);
    storySteps.forEach((s, i) => s.classList.toggle("active", i === active));
    visuals.forEach((v, i) => v.classList.toggle("show", i === active));
  });
}, { rootMargin: "-50% 0px -50% 0px" });

storySteps.forEach((s) => watcher.observe(s));




const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");

mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    mobileMenuBtn.setAttribute("aria-expanded", isOpen);

    mobileMenuBtn.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    lucide.createIcons();
});


navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        mobileMenuBtn.setAttribute("aria-expanded", "false");

        mobileMenuBtn.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons();
    });
});



const comparison = document.querySelector(".comparison");

new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0 }).observe(comparison);

