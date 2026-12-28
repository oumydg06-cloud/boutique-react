
import type { Produit } from "../types.ts";
import { formatPrix } from "../outils.ts";

type CarteProduitProps = {
  produit: Produit;
  onAjouter: (produit: Produit) => void;
};

function CarteProduit({ produit, onAjouter }: CarteProduitProps) {
  return (
    <article className="carte">
      <h3>{produit.nom}</h3>

      <p className="prix">{formatPrix(produit.prix)}</p>

      <button
        type="button"
        disabled={produit.stock === 0}
        onClick={() => onAjouter(produit)}
      >
        {produit.stock === 0 ? "Épuisé" : "Ajouter au panier"}
      </button>
    </article>
  );
}

export default CarteProduit;
