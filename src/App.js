import * as React from "react";
import { createContext } from "react";
import Header from "./component/Header";
import Input from "./component/Input";
import "./App.css";

let UserContext = createContext();
function App() {
  return (
    <div className="App">
        <Header />
        <Input />
    </div>
  );
}

export default App;
