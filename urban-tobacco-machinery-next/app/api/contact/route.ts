import {NextResponse} from 'next/server'
import nodemailer from 'nodemailer'
export async function POST(request:Request){
  try{
    const {name,email,message}=await request.json()
    if(!process.env.SMTP_HOST){
      console.log('[CONTACT]',{name,email,message})
      return NextResponse.json({ok:true,message:'Accepted (dev mode)'},{status:202})
    }
    const transporter=nodemailer.createTransport({
      host:process.env.SMTP_HOST, port:Number(process.env.SMTP_PORT||587), secure:false,
      auth:{user:process.env.SMTP_USER, pass:process.env.SMTP_PASS}
    })
    const to=process.env.CONTACT_TO||'info@urbantobaccomachinery.com'
    await transporter.sendMail({from:process.env.SMTP_FROM||'noreply@urbantobaccomachinery.com',to,subject:'New Inquiry — Urban Tobacco Machinery',text:`Name: ${name}\nEmail: ${email}\n\n${message}`})
    return NextResponse.json({ok:true})
  }catch(e){console.error(e); return NextResponse.json({ok:false},{status:500})}
}
