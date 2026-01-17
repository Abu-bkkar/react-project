import styled from "styled-components"

const DaseButton = styled.button`
border: none;
border-radius: 0.15rem;
outline: none;
text-transform: uppercase;
letter-spacing: 2px;
padding: 0.5rem 1rem;
cursor: 0.5rem;
`
const PrinarButton = styled(DaseButton)`
background: red;
color: white;
`

const App = () =>{
    return(
        <div>
            
        <h1>Hello Apple</h1>
        <DaseButton dard>I am a button</DaseButton>
        <PrinarButton>Primary Button</PrinarButton>
        </div>
    )
}
export default App