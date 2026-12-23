import { useState } from "react";

function UserForm(){
    const[name,setName] = useState('')

    return(
        <div>
            <input type="text" value={name} onChange={(event) => setName(event.target.value)}/>
            <p>{name ? `Ciao ${name}` : 'Inserisci il tuo nome'}</p>
        </div>
    )
}

export default UserForm