from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class Pretplata(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    naziv = db.Column(db.String(100), nullable=False)
    cijena = db.Column(db.Float, nullable=False)
    kategorija = db.Column(db.String(50), nullable=False)
    datum_pocetka = db.Column(db.String(20), nullable=False)
    datum_naplate = db.Column(db.String(20), nullable=False)
    status = db.Column(db.String(20), nullable=False)
    opis = db.Column(db.Text, nullable=True)

    def to_dict(self):
        return {
            "id": self.id,
            "naziv": self.naziv,
            "cijena": self.cijena,
            "kategorija": self.kategorija,
            "datum_pocetka": self.datum_pocetka,
            "datum_naplate": self.datum_naplate,
            "status": self.status,
            "opis": self.opis
        }