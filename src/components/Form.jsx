import styled from "styled-components"




const FormStyled = styled.form`
    border: 1px solid #ccc;
    width: 300px;
    height: 200px;
`


function Form() { 
    return (
       <>
       <form>
         <h1>Welcome</h1>
        <button>Sign up</button>
        <button>Sign in</button>
       </form>
       </>
    )
}

export default Form