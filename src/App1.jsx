import { useState } from "react";

/**
 * any function that return a JSX is a function component in React 
 * Nane must be capital ** Required 
 * Must return a piece of HTML (JSX)** Required
 * -It always accept an Object as an argument ** Opional 
 * - We can't call or invoke this function 
 * We have use the component as a html tag
 */
// 

// function ProductListItem ({ProductName, stock}){
// const [count , setCount] = useState(0)
//     const increment = ()=>{
//         if (count < stock){
//           setCount(count + 1)
//         }

        
//     }
//     const Decrement = ()=>{
//         if (count > 0){
//           setCount(count - 1)
//         }


//     }
    
//     return(
//         <div>
//             <p>{ProductName}</p>
//             <p>{count} / {stock}</p>
//           <div>
//               <button onClick = {increment} disabled= {count == stock} >Increment</button>
//             <button onClick = {Decrement} disabled={count == 0} >Decrement</button>

            
//           </div>  
        
//         </div>
//     )
// }
// const App =()=>{
//    return(
//     <div>
//        <ProductListItem ProductName={"Keyboard"} stock={15} />
//        <ProductListItem ProductName={'muche'} stock={5} />
//     </div>
     
//    )
// }

const ProductListItem =[
  { 
    id: '111221',
    ProductName: "Keyboard",
    Stock: 10,
    Price: 1500,
  },

  { 
    id: '111222',
    ProductName: "Mouse",
    Stock: 6,
    Price: 500,
  },
  { 
    id: '111223',
    ProductName: "HeadPhone",
    Stock: 30,
    Price: 1000,
  },
  { 
    id: '111224',
    ProductName: "PC",
    Stock: 15,
    Price: 5000,
  },
  { 
    id: '111225',
    ProductName: "Cabule",
    Stock: 20,
    Price: 400,
  },
];


const TableRow = ({id, ProductName, Stock, Price, quantity, total, increment,decrement})=>{
  return(
    <tr>
          <td>{id}</td>
          <td>{ProductName}</td>
          <td>{Stock}</td>
          <td>{Price}</td>
          <td>{quantity}</td>
          <td>{total}</td>
          <td>
            <button disabled={quantity== Stock} onClick={()=>increment(id)} >+</button>
            <button disabled={quantity== 0} onClick={()=>decrement(id)} >-</button>
          </td>
        </tr>
  )
}

const App=()=>{
const [products, setProducts] = useState(
  ProductListItem.map((item)=>({
    ...item,
    quantity: 0,
    total:0,
  }))
);

const incremwntQuantity= (id)=>{
  setProducts(products.map((product)=>{
    if(id== product.id && product.Stock > product.quantity){
      product.quantity++;
      product.total= product.quantity * product.Price;
    }
    return product;
  })
  
)
}
const decremwntQuantity= (id)=>{
  setProducts(products.map((product)=>{
    if(id== product.id && product.quantity > 0){
      product.quantity--;
      product.total= product.quantity * product.Price;
    }
    return product;
  })
  
)
}



const total = products.reduce((acc, cur)=> acc + cur.total,0)

  return(
    <div style={{background:"#dfdfdfff", padding:'100px 100px', color:'#000000ff'}} >
      <h1>Product List</h1>
      <table  >
        <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Stock</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
          {products.map((product)=>(
            <TableRow key={product.id} {...product} increment= {incremwntQuantity} decrement = {decremwntQuantity} />
          ))}
        </tbody>
        
      </table>
     
      {total > 0 && <p>TotalPrice : {total} BDT</p> }
    </div>
  )
}

export default App;