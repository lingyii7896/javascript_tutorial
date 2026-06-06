//引入react核心
import React from "react";
//引入ReactDOM
import ReactDOM from "react-dom";
//引入ReactRouter
import { BrowserRouter } from "react-router-dom"; //router dep   //react-router 又是另外

//引入App组件
import App from "./App";

//渲染App
ReactDOM.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  document.getElementById("root")
);
