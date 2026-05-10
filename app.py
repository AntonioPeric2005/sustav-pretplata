from flask import Flask, render_template, request, jsonify
from models import db, Pretplata
from datetime import datetime, timedelta

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///pretplate.sqlite3"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/pretplate", methods=["GET"])
def dohvati_pretplate():
    pretplate = Pretplata.query.all()
    return jsonify([pretplata.to_dict() for pretplata in pretplate])


@app.route("/api/pretplate", methods=["POST"])
def dodaj_pretplatu():
    podaci = request.get_json()

    nova_pretplata = Pretplata(
        naziv=podaci["naziv"],
        cijena=float(podaci["cijena"]),
        kategorija=podaci["kategorija"],
        datum_pocetka=podaci["datum_pocetka"],
        datum_naplate=podaci["datum_naplate"],
        status=podaci["status"],
        opis=podaci.get("opis", "")
    )

    db.session.add(nova_pretplata)
    db.session.commit()

    return jsonify({"poruka": "Pretplata je uspješno dodana."}), 201


@app.route("/api/pretplate/<int:id>", methods=["PUT"])
def uredi_pretplatu(id):
    pretplata = Pretplata.query.get_or_404(id)
    podaci = request.get_json()

    pretplata.naziv = podaci["naziv"]
    pretplata.cijena = float(podaci["cijena"])
    pretplata.kategorija = podaci["kategorija"]
    pretplata.datum_pocetka = podaci["datum_pocetka"]
    pretplata.datum_naplate = podaci["datum_naplate"]
    pretplata.status = podaci["status"]
    pretplata.opis = podaci.get("opis", "")

    db.session.commit()

    return jsonify({"poruka": "Pretplata je uspješno uređena."})


@app.route("/api/pretplate/<int:id>", methods=["DELETE"])
def obrisi_pretplatu(id):
    pretplata = Pretplata.query.get_or_404(id)

    db.session.delete(pretplata)
    db.session.commit()

    return jsonify({"poruka": "Pretplata je uspješno obrisana."})


@app.route("/api/statistika", methods=["GET"])
def statistika():
    pretplate = Pretplata.query.all()
    aktivne = [p for p in pretplate if p.status == "Aktivna"]

    ukupni_trosak = sum(p.cijena for p in aktivne)
    broj_aktivnih = len(aktivne)

    najskuplja = None
    if aktivne:
        najskuplja_pretplata = max(aktivne, key=lambda p: p.cijena)
        najskuplja = najskuplja_pretplata.to_dict()

    danas = datetime.today().date()
    za_7_dana = danas + timedelta(days=7)

    nadolazece = []
    for p in aktivne:
        try:
            datum_naplate = datetime.strptime(p.datum_naplate, "%Y-%m-%d").date()
            if danas <= datum_naplate <= za_7_dana:
                nadolazece.append(p.to_dict())
        except ValueError:
            pass

    trosak_po_kategoriji = {}
    for p in aktivne:
        trosak_po_kategoriji[p.kategorija] = trosak_po_kategoriji.get(p.kategorija, 0) + p.cijena

    return jsonify({
        "ukupni_trosak": ukupni_trosak,
        "broj_aktivnih": broj_aktivnih,
        "najskuplja": najskuplja,
        "nadolazece": nadolazece,
        "trosak_po_kategoriji": trosak_po_kategoriji
    })


if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(host="0.0.0.0", port=8080, debug=True)