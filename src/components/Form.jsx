import styled from "styled-components";
import { useContext } from "react";
import { userContext } from "./Button.styled.jsx";

const OuterCard = styled.div`
  border: 2px solid black;
  width: 400px;
  padding: 20px;
`;

const InnerCard = styled.div`
  border: 2px solid black;
  padding: 20px;

  background-color: ${(props) => {
    if (props.theme === "dark") {
      return "black";
    } else {
      return "white";
    }
  }};

  color: ${(props) => {
    if (props.theme === "dark") {
      return "white";
    } else {
      return "black";
    }
  }};
`;

function Form({ children }) {
  const theme = useContext(userContext);

  return (
    <OuterCard>
      <InnerCard theme={theme}>
        <h1>Welcome</h1>

        <button>Sign up</button>
        <button>Sign in</button>
      </InnerCard>

      {children}
    </OuterCard>
  );
}

export default Form;