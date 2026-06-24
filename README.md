# Sustav za praćenje pretplata

## Opis projekta

Sustav za praćenje pretplata je web aplikacija za evidenciju i upravljanje različitim pretplatama poput Netflixa, Spotifyja, teretane i drugih servisa.

Aplikacija omogućuje:
- dodavanje pretplata,
- uređivanje pretplata,
- brisanje pretplata,
- pregled svih pretplata,
- filtriranje po statusu,
- prikaz ukupnog mjesečnog troška,
- prikaz statistike i grafikona,
- pregled nadolazećih naplata.

Cilj aplikacije je omogućiti jednostavan pregled i kontrolu troškova pretplata kroz moderno web sučelje.

---

## Tehnologije

- Python
- Flask
- SQLite
- SQLAlchemy
- HTML
- CSS
- Bootstrap
- JavaScript
- Chart.js
- Docker

---

## Use Case funkcionalnosti

Korisnik može:
- dodati pretplatu,
- urediti pretplatu,
- obrisati pretplatu,
- pregledati pretplate,
- filtrirati pretplate,
- pregledati statistiku troškova,
- pregledati nadolazeće naplate.

---

## Instalacija
Skidanje koda s GitHub-a:
git clone https://github.com/AntonioPeric2005/sustav-pretplata
cd sustav-pretplata
Instalacija potrebnih biblioteka:
pip install -r requirements.txt
Pokretanje aplikacije lokalno:
python app.py
Aplikacija će biti dostupna na:
http://127.0.0.1:8080

## Docker pokretanje
Build Docker image-a:
docker build -t sustav-pretplata .
Pokretanje Docker containera:
docker run -p 8080:8080 sustav-pretplata
Nakon pokretanja aplikacija je dostupna na:
http://127.0.0.1:8080
