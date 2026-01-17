import { useState } from "react"

import ContactForm from "./Components/contact-app/ContactForm";
import Table from "./Components/contact-app/Table";








const App = ()=>{
    const [contacts, setContacts] = useState([])
    const getContact = (contact)=>{
        setContacts([].concat(contacts, contact))
        
    }
    return(
        <div>
            <h1>Creact APP</h1>
        <ContactForm getContact={getContact} />
        <Table contacts={contacts} />
        </div>
    )
}

export default App;