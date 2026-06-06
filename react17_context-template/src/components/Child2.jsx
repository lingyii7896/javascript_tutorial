import React from "react";
import MyContext from "./Parent";

// 組件
export default function Child() {
  return (
    <MyContext.Consumer>
      {(value) => <div>{value}</div>}
    </MyContext.Consumer>
  );
}