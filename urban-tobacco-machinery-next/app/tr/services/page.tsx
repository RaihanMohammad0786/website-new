export default function Page(){
  return (
    <main className="container py-10">
      <h1 className="text-3xl font-extrabold mb-6">Services</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card"><h3 className="font-semibold">Contract Manufacturing</h3><p>Private-label cigarettes, molasses & tobacco products.</p></div>
        <div className="card"><h3 className="font-semibold">Machine Manufacturing</h3><p>Design & build to spec; retrofit and modernization.</p></div>
        <div className="card"><h3 className="font-semibold">Plant Setup</h3><p>Turnkey plants including civil, MEP, utilities.</p></div>
        <div className="card"><h3 className="font-semibold">Installation & Commissioning</h3><p>On-site installation, calibration, FAT/SAT, training.</p></div>
        <div className="card"><h3 className="font-semibold">Regulatory Compliance</h3><p>Documentation, SOPs, GMP, traceability & labeling.</p></div>
        <div className="card"><h3 className="font-semibold">After-Sales Support</h3><p>24/7 support contracts and rapid spare parts.</p></div>
      </div>
    </main>
  )
}
