import { useState } from "react";
import { createContext } from "react";

export const counterContext = createContext();

export default function CounterContextProvider(props){
    const[counter , setCounter]=useState(0);

    return(
        <counterContext.Provider value={{counter,setCounter}}>
        {props.children}
        </counterContext.Provider>
    );
}
