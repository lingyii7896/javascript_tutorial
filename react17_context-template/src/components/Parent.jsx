import React, { createContext, useState } from "react";
import Child from "./Child";

// 创建一个 Context 对象
const MyContext = createContext();

// 組件
export function Parent() {
  //
  const [value, setValue] = useState("Hello, world!");

  return (
    // MyContext.Provider
    <MyContext.Provider value={value}>
      <Child />
    </MyContext.Provider>
  );
}

export default MyContext;
