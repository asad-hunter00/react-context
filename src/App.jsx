import { useState } from "react";
import { userContext } from "./components/Button.styled.jsx";
import Form from "./components/Form.jsx";

function App() {
  const [theme, setTheme] = useState("light");

  const changeTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  return (
    <userContext.Provider value={theme}>
      <Form>
        <button onClick={changeTheme}>Changed</button>
      </Form>
    </userContext.Provider>
  );
}

export default App;