let svePretplate = [];
let graf = null;

document.addEventListener("DOMContentLoaded", () => {
    dohvatiPretplate();
    dohvatiStatistiku();

    document.getElementById("pretplataForma").addEventListener("submit", spremiPretplatu);
    document.getElementById("filterStatus").addEventListener("change", prikaziPretplate);
    document.getElementById("odustaniBtn").addEventListener("click", resetirajFormu);
});

async function dohvatiPretplate() {
    const odgovor = await fetch("/api/pretplate");
    svePretplate = await odgovor.json();
    prikaziPretplate();
}

function prikaziPretplate() {
    const tabela = document.getElementById("pretplateTabela");
    const filter = document.getElementById("filterStatus").value;

    tabela.innerHTML = "";

    let filtrirane = svePretplate;

    if (filter !== "Sve") {
        filtrirane = svePretplate.filter(p => p.status === filter);
    }

    filtrirane.forEach(p => {
        const red = document.createElement("tr");

        red.innerHTML = `
            <td>${p.naziv}</td>
            <td>${p.cijena.toFixed(2)} €</td>
            <td>${p.kategorija}</td>
            <td>${p.datum_pocetka}</td>
            <td>${p.datum_naplate}</td>
            <td>${p.status}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="urediPretplatu(${p.id})">Uredi</button>
                <button class="btn btn-sm btn-danger" onclick="obrisiPretplatu(${p.id})">Obriši</button>
            </td>
        `;

        tabela.appendChild(red);
    });
}

async function spremiPretplatu(event) {
    event.preventDefault();

    const id = document.getElementById("pretplataId").value;

    const pretplata = {
        naziv: document.getElementById("naziv").value,
        cijena: document.getElementById("cijena").value,
        kategorija: document.getElementById("kategorija").value,
        datum_pocetka: document.getElementById("datum_pocetka").value,
        datum_naplate: document.getElementById("datum_naplate").value,
        status: document.getElementById("status").value,
        opis: document.getElementById("opis").value
    };

    if (id) {
        await fetch(`/api/pretplate/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pretplata)
        });
    } else {
        await fetch("/api/pretplate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pretplata)
        });
    }

    resetirajFormu();
    await dohvatiPretplate();
    await dohvatiStatistiku();
}

function urediPretplatu(id) {
    const p = svePretplate.find(pretplata => pretplata.id === id);

    document.getElementById("pretplataId").value = p.id;
    document.getElementById("naziv").value = p.naziv;
    document.getElementById("cijena").value = p.cijena;
    document.getElementById("kategorija").value = p.kategorija;
    document.getElementById("datum_pocetka").value = p.datum_pocetka;
    document.getElementById("datum_naplate").value = p.datum_naplate;
    document.getElementById("status").value = p.status;
    document.getElementById("opis").value = p.opis;

    document.getElementById("formaNaslov").innerText = "Uredi pretplatu";
    document.getElementById("odustaniBtn").classList.remove("d-none");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function obrisiPretplatu(id) {
    if (!confirm("Jeste li sigurni da želite obrisati ovu pretplatu?")) {
        return;
    }

    await fetch(`/api/pretplate/${id}`, {
        method: "DELETE"
    });

    await dohvatiPretplate();
    await dohvatiStatistiku();
}

function resetirajFormu() {
    document.getElementById("pretplataForma").reset();
    document.getElementById("pretplataId").value = "";
    document.getElementById("formaNaslov").innerText = "Dodaj pretplatu";
    document.getElementById("odustaniBtn").classList.add("d-none");
}

async function dohvatiStatistiku() {
    const odgovor = await fetch("/api/statistika");
    const statistika = await odgovor.json();

    document.getElementById("brojAktivnih").innerText = statistika.broj_aktivnih;
    document.getElementById("ukupniTrosak").innerText = statistika.ukupni_trosak.toFixed(2) + " €";
    document.getElementById("najskuplja").innerText = statistika.najskuplja ? statistika.najskuplja.naziv : "-";
    document.getElementById("nadolazeceBroj").innerText = statistika.nadolazece.length;

    prikaziNadolazece(statistika.nadolazece);
    prikaziGraf(statistika.trosak_po_kategoriji);
}

function prikaziNadolazece(nadolazece) {
    const lista = document.getElementById("nadolazeceLista");
    lista.innerHTML = "";

    if (nadolazece.length === 0) {
        lista.innerHTML = "<li>Nema nadolazećih naplata u sljedećih 7 dana.</li>";
        return;
    }

    nadolazece.forEach(p => {
        const stavka = document.createElement("li");
        stavka.innerText = `${p.naziv} - ${p.cijena.toFixed(2)} € - datum naplate: ${p.datum_naplate}`;
        lista.appendChild(stavka);
    });
}

function prikaziGraf(podaci) {
    const ctx = document.getElementById("grafKategorije");

    const kategorije = Object.keys(podaci);
    const troskovi = Object.values(podaci);

    if (graf !== null) {
        graf.destroy();
    }

    graf = new Chart(ctx, {
        type: "bar",
        data: {
            labels: kategorije,
            datasets: [{
                label: "Trošak po kategoriji (€)",
                data: troskovi
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}