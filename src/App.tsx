
import { useState } from "react";
import type { LignePanier, Produit } from "./types.ts";

import Entete from "./components/entete.tsx";
import Catalogue from "./components/Catalogue.tsx";
import { catalogue } from "./catalogue.ts";

import {
  ajouterAuPanier,
  nombreArticles,
} from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit) {
    setPanier((ancienPanier) =>
      ajouterAuPanier(ancienPanier, produit)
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

        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}

export default App;
