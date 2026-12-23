import { useState } from "react";

function RegisterForm() {
  const [message,setMessage] = useState('');
  const [form,setForm] = useState({
    name:'',
    email:'',
    password:''
  });

  return (
    <>
        <form onSubmit={(event) => {
            event.preventDefault()
            
            if(form.name === ''){
              setMessage('Inserisci il nome utente')
            }else if (form.email === ''){
              setMessage('Inserisci Email')
            }else if(form.password === ''){
              setMessage('Inserisci Password')
            }else if(form.password.length < 6){
              setMessage('La password deve avere almeno 6 caratteri')
            }else{
              setMessage('Registrazione effettuata!')
            }
        }}>

          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm(prevForm => ({
              ...prevForm,
              name: event.target.value
            }))
          }
          />
          <input
            type="text"
            value={form.email}
            onChange={(event) => setForm(prevForm => ({
              ...prevForm,
              email: event.target.value
            }))
          }
          />
          <input
            type="text"
            value={form.password}
            onChange={(event) => setForm(prevForm => ({
                ...prevForm,
                password: event.target.value
              }))
            }
          />
          <button type="submit">Registrati</button>
          <p>{message}</p>
        </form>
    </>
  );
}

export default RegisterForm;
