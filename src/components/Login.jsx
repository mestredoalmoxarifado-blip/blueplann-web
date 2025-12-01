import React from 'react'
import { auth, provider, db } from '../firebase'
import { signInWithPopup } from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import axios from 'axios'

export default function Login(){
  async function sendWelcomeEmail(email){
    try{
      await axios.post('https://api.emailjs.com/api/v1.0/email/send', {
        service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
        template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        template_params: {
          to_email: email,
          message: `Bem-vindo(a)! 🎉
Estamos muito felizes por ter você aqui. Prepare-se para aproveitar ao máximo tudo o que o nosso app oferece. Se precisar de qualquer ajuda, estamos sempre por perto!`
        }
      })
    }catch(e){
      console.error('Email send error', e)
    }
  }

  async function loginGoogle(){
    try{
      const result = await signInWithPopup(auth, provider)
      const u = result.user
      const ref = doc(db, 'users', u.uid)
      const snap = await getDoc(ref)
      if(!snap.exists()){
        await setDoc(ref, { email: u.email, createdAt: new Date() })
        await sendWelcomeEmail(u.email)
      }
    }catch(e){
      console.error(e)
    }
  }

  async function loginDummy(){
    // fallback dummy login - for local testing
    // will use Firebase anonymous sign-in if configured
    console.log('test login')
  }

  return (
    <div className="login-root">
      <div className="login-card">
        <img src="/logo.svg" alt="DarkPlann" className="logo-img" />
        <h2>Entrar</h2>
        <button className="btn google" onClick={loginGoogle}>Entrar com Google</button>
        <p className="muted">ou</p>
        <button className="btn" onClick={loginDummy}>Entrar (teste)</button>
      </div>
    </div>
  )
}
