(function(){
  const cfg = window.SITE_CONFIG || {};
  function set(id, val){ const el=document.getElementById(id); if(el && val) el.textContent = val; }
  set("brandName", cfg.brandName);
  set("brandNameFooter", cfg.brandName);
  set("brandNameCopy", cfg.brandName);
  set("address", cfg.address);
  const emailEl=document.getElementById("email"); if(emailEl && cfg.email){ emailEl.textContent = cfg.email; emailEl.href = "mailto:"+cfg.email; }
  set("phone", cfg.phone);
  set("gst", "GST: "+(cfg.gst||"—"));
  set("pan", "PAN: "+(cfg.pan||"—"));
  set("epfo", "EPFO: "+(cfg.epfo||"—"));
  set("esic", "ESIC: "+(cfg.esic||"—"));
  set("iso", (cfg.iso && cfg.iso.join(", ")) || "ISO");
  set("year", new Date().getFullYear().toString());
  set("kpiYears", (cfg.yearsInBusiness||"3+") + "+");
  set("kpiProjects", (cfg.projectsDelivered||"24").toString());
  set("kpiOnTime", (cfg.onTimeRate||"98%").toString());

  // Contact form (Formspree)
  const FORMSPREE_URL = "https://formspree.io/f/yourid"; // Replace with your Formspree endpoint
  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", async (e)=>{
      e.preventDefault();
      const honeypot = document.getElementById("website");
      if(honeypot && honeypot.value){ return; } // bot
      const data = Object.fromEntries(new FormData(form).entries());
      const alertBox = document.getElementById("formAlert");
      try{
        const res = await fetch(FORMSPREE_URL, {
          method: "POST",
          headers: {"Accept":"application/json","Content-Type":"application/json"},
          body: JSON.stringify(data)
        });
        if(res.ok){
          alertBox.className = "alert success";
          alertBox.style.display = "block";
          alertBox.textContent = "Thanks! Your message has been sent.";
          form.reset();
        } else {
          throw new Error("Failed");
        }
      }catch(err){
        alertBox.className = "alert error";
        alertBox.style.display = "block";
        alertBox.textContent = "Sorry, something went wrong. Please email us at "+(cfg.email||"info@yourdomain.in");
      }
    });
  }
})();