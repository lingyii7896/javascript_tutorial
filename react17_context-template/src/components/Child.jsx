import React, { useContext } from "react";
import MyContext from "./Parent";

// 子组件
export default function ChildComponent() {
  //
  const contextValue = useContext(MyContext);

  return <div>{contextValue}</div>;
}
