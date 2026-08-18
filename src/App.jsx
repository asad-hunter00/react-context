import { useState } from 'react'
import styled from "styled-components"
import {UserContext} from "./components/Button.styled.jsx"
import { userContext } from './components/Button.styled'
import Form from './components/Form.jsx'





 const Color = useContext(userContext)

function App() {
 

  return (
   <>
   <Form>
    <button>Changed</button>
   </Form>
   </>
  ) 
}

export default App
