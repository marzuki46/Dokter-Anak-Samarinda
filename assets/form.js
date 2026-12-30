"use strict";
document.querySelectorAll("form[data-whatsapp]").forEach(form=>{
  form.querySelector("fieldset").disabled=false;
  form.querySelector("button[type=submit]").disabled=false;
  form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const f=new FormData(form);
    const safe=(v)=>String(v||"").replace(/[\r\n]+/g," ").trim().slice(0,90);
    const mode=safe(f.get("jenis"));
    const lines=["Halo, saya ingin menghubungi praktik dokter anak Antasari.",
      "Saya ingin "+(mode==="Pendaftaran kunjungan"?"meminta jadwal kunjungan":mode==="Kontrol"?"menanyakan jadwal kontrol":"menanyakan prosedur konsultasi")+" dengan dr. A. Wisnu Wardhana, Sp.A di APOTEK ANTASARI.",
      "Nama panggilan wali: "+safe(f.get("wali")),
      "Kelompok usia: "+safe(f.get("usia")),
      "Kebutuhan: "+safe(f.get("topik")),
      "Tanggal pilihan: "+(safe(f.get("tanggal"))||"Menyesuaikan jadwal"),
      "Mohon informasi jadwal, prosedur dan ketersediaannya. Terima kasih."];
    const url="https://wa.me/6281258350468?text="+encodeURIComponent(lines.join("\n"));
    location.assign(url);
  });
  const date=form.querySelector("input[type=date]");
  if(date){const now=new Date();const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Makassar",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);const get=t=>parts.find(p=>p.type===t).value;date.min=get("year")+"-"+get("month")+"-"+get("day");}
});
