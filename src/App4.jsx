import { use, useEffect, useState } from "react";

const App = ()=>{
    const [user, setUser] = useState(null)
    const [loading , steLoading] = useState(false)
    const [id , setid] = useState(1)

    const max = 10;

   useEffect(()=>{
    steLoading(true)
     fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then((res,)=>res.json().then((data)=>setUser(data))).finally(()=>steLoading(false))
   },[id])

   const nextHandler = ()=>{
    if(id < max){
        setid(id+1)
    }
   } 
   const prevHandler = ()=>{
    if(id > 1){
        setid(id-1)
    }
   } 

    return(
       <div>
       <h1>User Detail - {id}</h1>

       {loading && <p>loading...</p> }

       {!loading && user && (
        <div>
            name: {user.name}
            <br />
            email:{user.email}
            <br />
            phone:{user.phone}
        </div>
       )}
       <div>
        <button disabled={id == 1} onClick={prevHandler} >Previous</button>
        <button disabled={id == max} onClick={nextHandler}>Next</button>
       </div>
       </div>
    )
}

export default App;