import Hero from '@/components/Hero'
export default function Page(){
  return (<>
    <Hero/>
    <section className="container py-10">
      <h2 className="text-2xl font-bold mb-4">Primary & Secondary Processing</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card"><span className="badge">Primary</span><h3 className="font-semibold">GLT & Conditioning</h3><p>Cutting, drying, conditioning, expansion, blending.</p></div>
        <div className="card"><span className="badge">Cigarette</span><h3 className="font-semibold">High-Speed Makers</h3><p>Makers, filters, packers, wrappers, QC & traceability.</p></div>
        <div className="card"><span className="badge">Molasses & Vape</span><h3 className="font-semibold">Filling & Flavor</h3><p>Filling, sealing, flavor dosing, packaging lines.</p></div>
      </div>
    </section>
  </>)
}
