import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = "https://kkiipqwmwgfmyidkadtd.supabase.co";
const supabasekey = "sb_publishable_P4yiB295fgMtynpodMzSFQ_EATniVWE";

const supabase = createClient(supabaseUrl, supabasekey);

async function checkAuth() {
    const {data:{session},error} = await supabase.auth.getSession();

    if (error || !session) {
        window.location.replace("/auth/");
        return;
    }

    document.body.classList.remove("auth-checking");
}

checkAuth()


document.querySelectorAll(".install-card pre").forEach(pre => {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click",async () => {
        await navigator.clipboard.writeText(pre.querySelector("code").innerText.trim())
        btn.classList.add("copied");
        btn.textContent = "Copied";
        setTimeout(() => {
            btn.classList.remove("copied");
            btn.textContent = "Copy";
        }, 1500)
    });
    pre.style.position = "relative";
    pre.appendChild(btn)
})
