'use client'
import {useState} from 'react'
export default function Page(){
  const [status,setStatus]=useState<string|undefined>()
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    const fd=new FormData(e.currentTarget)
    const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:fd.get('name'),email:fd.get('email'),message:fd.get('message')})})
    setStatus(res.ok?'Thanks! We will reply shortly.':'Something went wrong. Please email us.')
  }
  return (
    <main className="container py-10">
      <h1 className="text-3xl font-extrabold mb-6">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <form onSubmit={submit} className="card space-y-3">
          <label className="block">Name<input className="w-full mt-1 rounded-xl bg-black/20 border border-white/15 px-3 py-2" name="name" required/></label>
          <label className="block">Email<input type="email" className="w-full mt-1 rounded-xl bg-black/20 border border-white/15 px-3 py-2" name="email" required/></label>
          <label className="block">Message<textarea className="w-full mt-1 rounded-xl bg-black/20 border border-white/15 px-3 py-2" name="message" rows={5} required/></label>
          <button className="btn btn-primary" type="submit">Send</button>
          {status&&<p className="text-[#cbd5e1]">{status}</p>}
          <p className="text-sm text-[#cbd5e1]">WhatsApp: <a href="https://wa.me/27786552242">+27 786 552 242</a></p>
        </form>
        <div className="card">
          <h3 className="font-semibold mb-2">Regional Sales</h3>
          <ul className="list-disc pl-5 space-y-1 text-[#cbd5e1]">
            <li>Africa — Sales Representatives</li>
            <li>Middle East — Sales Representatives</li>
            <li>Russia & CIS — Sales Representatives</li>
            <li>Turkey — Key Market</li>
            <li>Spanish-speaking markets — Supported</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
