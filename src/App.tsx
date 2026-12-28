
import { useState } from "react";
import type { LignePanier, Produit } from "./types.ts";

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

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <Catalogue
            produits={catalogue}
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
