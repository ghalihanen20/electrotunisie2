import Link from "next/link";

export default function Home() {
  return (
    <section
      className="relative h-screen w-full flex items-center justify-center bg-white bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/banner.avif')",
      }}
    >
      <div className="bg-black/50 p-10 rounded-xl text-center text-white max-w-xl">
        <h1 className="text-4xl font-bold mb-4">
          Trouvez votre éléctroménager idéal
        </h1>

        <p className="text-lg mb-8">
          Équipez votre maison avec les meilleures marques d&apos;électroménager
          en Tunisie, au meilleur prix
        </p>

        <div className="flex justify-center gap-6">
          <Link
            href="/produits"
            className="px-6 py-3 bg-primary hover:bg-secondary rounded-md font-semibold transition"
          >
            Voir les produits
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 bg-secondary hover:bg-primary rounded-md font-semibold transition"
          >
            Contactez-nous
          </Link>
        </div>
      </div>
    </section>
  );
}
