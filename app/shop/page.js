const products = [
  { id: 1, name: "Testprodukt A", price: 1 },
  { id: 2, name: "Testprodukt B", price: 1 },
  { id: 3, name: "Testprodukt C", price: 1 },
];

export default function Shop() {
  return (
    <>
      <h1>Shop</h1>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} – {p.price} €
            <button style={{marginLeft:"1rem"}}>In den Warenkorb</button>
          </li>
        ))}
      </ul>
    </>
  );
}