from flask import Flask, render_template
import os

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-key-change-en-prod")

# Données simulées pour les produits (remplaçable par une base de données plus tard)
# Données simulées pour les produits (facile à modifier)
PRODUITS = [
    {
        "id": 1,
        "nom": "Maillot Lions Indomptables",
        "description": "Maillot domicile Cameroun 2026 - Édition spéciale CAN",
        "prix": 89.99,
        "image": "maillot-cameroun.jpg",
        "categorie": "Équipes nationales",
        "stock": True,
        "tailles": ["S", "M", "L", "XL"],
    },
    {
        "id": 2,
        "nom": "Maillot Éléphants",
        "description": "Maillot extérieur Côte d'Ivoire - Champion d'Afrique",
        "prix": 94.99,
        "image": "maillot-ci.jpg",
        "categorie": "Équipes nationales",
        "stock": True,
        "tailles": ["M", "L", "XL"],
    },
    {
        "id": 3,
        "nom": "Maillot Lakers Vintage",
        "description": "Maillot basket rétro #23 - Édition limitée",
        "prix": 129.99,
        "image": "maillot-lakers.jpg",
        "categorie": "Basketball",
        "stock": True,
        "tailles": ["S", "M", "L"],
    },
    {
        "id": 4,
        "nom": "Maillot Bulls",
        "description": "Maillot NBA Chicago Bulls - Authentique",
        "prix": 119.99,
        "image": "maillot-bulls.jpg",
        "categorie": "Basketball",
        "stock": False,
        "tailles": ["M", "L"],
    },
    {
        "id": 5,
        "nom": "Maillot PSG",
        "description": "Maillot Paris Saint-Germain domicile 2025/2026",
        "prix": 99.99,
        "image": "maillot-psg.jpg",
        "categorie": "Clubs européens",
        "stock": True,
        "tailles": ["S", "M", "L", "XL", "XXL"],
    },
    {
        "id": 6,
        "nom": "Maillot Liverpool",
        "description": "Maillot Liverpool FC - Champion d'Angleterre",
        "prix": 97.99,
        "image": "maillot-liverpool.jpg",
        "categorie": "Clubs européens",
        "stock": True,
        "tailles": ["M", "L", "XL"],
    },
    {
        "id": 7,
        "nom": "Maillot Toronto Raptors",
        "description": "Maillot NBA Canada - Édition spéciale",
        "prix": 139.99,
        "image": "maillot-raptors.jpg",
        "categorie": "Basketball",
        "stock": True,
        "tailles": ["S", "M", "L", "XL"],
    },
    {
        "id": 8,
        "nom": "Maillot Sénégal",
        "description": "Maillot Lions de la Teranga - Wave of Champions",
        "prix": 89.99,
        "image": "maillot-senegal.jpg",
        "categorie": "Équipes nationales",
        "stock": True,
        "tailles": ["S", "M", "L"],
    },
]

# Routes existantes... (garde le reste du fichier identique)


@app.route("/")
def index():
    return render_template("index.html", produits=PRODUITS[:3])  # 3 premiers produits


@app.route("/produits")
def produits():
    return render_template("produits.html", produits=PRODUITS)


@app.route("/produit/<int:produit_id>")
def produit_detail(produit_id):
    produit = next((p for p in PRODUITS if p["id"] == produit_id), None)
    if produit is None:
        return "Produit non trouvé", 404
    return render_template("produit_detail.html", produit=produit)


@app.route("/comment-ca-marche")
def comment_ca_marche():
    return render_template("comment-ca-marche.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")


@app.route("/produits/<categorie>")
def produits_par_categorie(categorie):
    categories_valides = ["Équipes nationales", "Basketball", "Clubs européens"]
    if categorie not in categories_valides:
        return render_template("produits.html", produits=PRODUITS)

    produits_filtres = [p for p in PRODUITS if p["categorie"] == categorie]
    return render_template(
        "produits.html", produits=produits_filtres, categorie_active=categorie
    )


if __name__ == "__main__":
    app.run(debug=True)
