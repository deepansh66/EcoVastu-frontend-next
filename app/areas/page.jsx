import { pageMeta } from "@/lib/seo";
import { areasHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Areas We Serve | EcoVastu Spaces — On-Site Across Punjab, Haryana, Himachal & Tricity, Online Across India & Abroad", description: "Where you live changes only how we reach you, never the method: 16 directions, an exact degree reading, a clear written report.", path: "/areas" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: areasHtml }} />
      <section>
        <div className="wrap">
          <h2 data-en="City pages" data-hi="Shehar ke pages">City pages</h2>
          <div className="area-grid">
            <div className="area-card">
              <h3><a href="/vastu-consultant-barnala">Vastu Consultant in Barnala</a></h3>
              <p data-en="Barnala, Bhadaur, Dhanaula, Tapa, Handiaya, Mehal Kalan, Sanghera, Badbar — homes, plots, factories and shops." data-hi="Barnala, Bhadaur, Dhanaula, Tapa, Handiaya, Mehal Kalan, Sanghera, Badbar — ghar, plot, factory, dukaan.">Barnala, Bhadaur, Dhanaula, Tapa, Handiaya, Mehal Kalan, Sanghera, Badbar — ghar, plot, factory, dukaan.</p>
            </div>
            <div className="area-card">
              <h3><a href="/vastu-consultant-sangrur">Vastu Consultant in Sangrur</a></h3>
              <p data-en="Sangrur, Sunam, Dhuri, Lehragaga, Longowal — starting with plot checks and the map stage." data-hi="Sangrur, Sunam, Dhuri, Lehragaga, Longowal — plot check aur map stage se shuruaat.">Sangrur, Sunam, Dhuri, Lehragaga, Longowal — plot check aur map stage se shuruaat.</p>
            </div>
            <div className="area-card">
              <h3><a href="/vastu-consultant-ludhiana">Vastu Consultant in Ludhiana</a></h3>
              <p data-en="Model Town, Sarabha Nagar, BRS Nagar, Dugri, Jamalpur, Haibowal, Civil Lines — factory, dukaan, ghar, flat." data-hi="Model Town, Sarabha Nagar, BRS Nagar, Dugri, Jamalpur, Haibowal, Civil Lines — factory, dukaan, ghar, flat.">Model Town, Sarabha Nagar, BRS Nagar, Dugri, Jamalpur, Haibowal, Civil Lines — factory, dukaan, ghar, flat.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
