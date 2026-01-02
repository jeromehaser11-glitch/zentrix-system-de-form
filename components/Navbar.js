import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{padding:"1rem", borderBottom:"1px solid #ddd"}}>
      <Link href="/">Home</Link>{" | "}
      <Link href="/shop">Shop</Link>{" | "}
      <Link href="/cart">Warenkorb</Link>{" | "}
      <Link href="/repair">Reparatur</Link>{" | "}
      <Link href="/contact">Kontakt</Link>
    </nav>
  );
}