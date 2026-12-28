
import type { Produit } from "../types.ts";
import { formatPrix } from "../outils.ts";

type CarteProduitProps = {
  produit: Produit;
};

function CarteProduit({ produit }: CarteProduitProps) {
  return (
    <article className="carte">
      <h3>{produit.nom}</h3>

      <p className="prix">{formatPrix(produit.prix)}</p>

      <button type="button" disabled={produit.stock === 0}>
        {produit.stock === 0 ? "Épuisé" : "Ajouter au panier"}
      </button>
    </article>
  );
}

export default CarteProduit;
