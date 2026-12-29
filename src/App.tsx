
import { useState } from "react";
import type { Categorie, LignePanier, Produit } from "./types.ts";

import Entete from "./components/entete.tsx";
import Catalogue from "./components/Catalogue.tsx";
import Panier from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";

import {
  ajouterAuPanier,
  retirerDuPanier,
  nombreArticles,
} from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<Categorie | "toutes">("toutes");

  function ajouter(produit: Produit) {
    setPanier((ancienPanier) =>
      ajouterAuPanier(ancienPanier, produit)
    );
  }

  function retirer(idProduit: number) {
    setPanier((ancienPanier) =>
      retirerDuPanier(ancienPanier, idProduit)
    );
  }

  const texte = recherche.trim().toLowerCase();

  const produitsAffiches = catalogue.filter((produit) => {
    const correspondRecherche = produit.nom.toLowerCase().includes(texte);

    const correspondCategorie =
      categorie === "toutes" || produit.categorie === categorie;

    return correspondRecherche && correspondCategorie;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <div className="filtres">
            <input
              type="search"
              placeholder="Rechercher un produit"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />

            <select
              value={categorie}
              onChange={(e) =>
                setCategorie(e.target.value as Categorie | "toutes")
              }
            >
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>

          <Catalogue
            produits={produitsAffiches}
            onAjouter={ajouter}
          />
        </section>

        <Panier
          lignes={panier}
          onRetirer={retirer}
        />
      </main>
    </>
  );
}

export default App;
