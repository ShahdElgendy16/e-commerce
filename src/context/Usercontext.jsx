import React, { useState } from 'react';
import { createContext } from 'react';

export let Usercontext = createContext();

export default function UsercontextProvider(props) {
    const [isLogin, setIsLogin] = useState(() => localStorage.getItem('user token'));
    return (
        <Usercontext.Provider value={{ isLogin, setIsLogin }}>
            {props.children}
        </Usercontext.Provider>
    );
}
