import { generateAreaMetadata } from '@/lib/utils/seo';
import { PublicDealGrid } from '@/components/sections/PublicDealGrid';
import { Footer } from '@/components/layout/Footer';

export async function generateMetadata({ params }) {
  const { city, area } = await params;
  return generateAreaMetadata(city, area);
}

export default async function AreaPage({ params }) {
  const { city, area } = await params;
  const decodedArea = area.replace(/-/g, ' ');
  const decodedCity = city.replace(/-/g, ' ');
  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <h1 className="text-3xl font-bold text-gradient mb-2 capitalize">
          Cheapest Food in {decodedArea}
        </h1>
        <p className="text-[var(--text-muted)] mb-6 capitalize">
          {decodedCity} · Real prices · No signup needed
        </p>
        <PublicDealGrid area={decodedArea} city={decodedCity} />
      </div>
      <Footer />
    </main>
  );
}
