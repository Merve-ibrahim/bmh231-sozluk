
let kavramlar = [];
let seciliHafta = "tum";

const kartlar = document.getElementById("kartlar");
const arama = document.getElementById("arama");
const durum = document.getElementById("durum");
const sonucSayisi = document.getElementById("sonuc-sayisi");

async function kavramlariYukle() {
    try {
        const yanit = await fetch("kavramlar.json");

        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }

        kavramlar = await yanit.json();
        durum.textContent = "";
        filtrele();

    } catch (hata) {
        durum.textContent = "Kavramlar yüklenirken bir hata oluştu.";
        console.log(hata);
    }
}

function kartlariCiz(liste) {
    kartlar.innerHTML = "";

    liste.forEach(kavram => {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim;

        const ingilizce = document.createElement("span");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;

        const hafta = document.createElement("span");
        hafta.className = "etiket";
        hafta.textContent = "Hafta " + kavram.hafta;

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;

        const buton = document.createElement("button");
        buton.textContent = "Örneği göster";
        buton.type = "button";

        const ornek = document.createElement("p");
        ornek.className = "ornek";
        ornek.textContent = "Örnek: " + kavram.ornek;
        ornek.hidden = true;

        buton.addEventListener("click", function () {
            ornek.hidden = !ornek.hidden;

            if (ornek.hidden) {
                buton.textContent = "Örneği göster";
            } else {
                buton.textContent = "Örneği gizle";
            }
        });

        kart.appendChild(baslik);
        kart.appendChild(ingilizce);
        kart.appendChild(hafta);
        kart.appendChild(tanim);
        kart.appendChild(buton);
        kart.appendChild(ornek);

        kartlar.appendChild(kart);
    });
}

function filtrele() {
    const aranan = arama.value.toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(kavram => {
        const terim = kavram.terim.toLocaleLowerCase("tr");
        const tanim = kavram.tanim.toLocaleLowerCase("tr");

        const aramaUygun =
            terim.includes(aranan) || tanim.includes(aranan);

        const haftaUygun =
            seciliHafta === "tum" ||
            String(kavram.hafta) === seciliHafta;

        return aramaUygun && haftaUygun;
    });

    sonucSayisi.textContent =
        sonuc.length + " kavram gösteriliyor";

    if (sonuc.length === 0) {
        durum.textContent = "Aramanıza uygun kavram yok.";
    } else {
        durum.textContent = "";
    }

    kartlariCiz(sonuc);
}

arama.addEventListener("input", filtrele);

const haftaButonlari = document.querySelectorAll("[data-hafta]");

haftaButonlari.forEach(buton => {
    buton.addEventListener("click", function () {
        seciliHafta = buton.dataset.hafta;

        haftaButonlari.forEach(b => {
            b.classList.remove("secili");
        });

        buton.classList.add("secili");

        filtrele();
    });
});

kavramlariYukle();
