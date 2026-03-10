import { Children, createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext();

export const UserProvider = ({ children }) => {


  const [cart, setCart] = useState([]);

  const AddCart = (e) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === e.id);
      if (existing) {
        return prev.map((p) =>
          p.id === e.id ? { ...p, quantity: p.quantity + 1 } : p,
        );
      } else {
        return [...prev, { ...e, quantity: 1 }];
      }
    });
  };
  const RemoveCart=(id)=>{
    const NewCart=[...cart]
    NewCart.splice(id,1)
    setCart(NewCart)
  }
  
  const decriment=(id)=>{
    setCart((prev)=>
      prev.map((p) =>
          p.id === id ? { ...p, quantity: p.quantity - 1 } : p
        )
    )
  }
  const incriment=(id)=>{
    setCart((prev)=>
      prev.map((p)=>
         p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    )
  }

  
  
  
  return (
    <UserContext.Provider value={{ AddCart, cart,setCart ,RemoveCart,decriment,incriment}}>
      {children}
    </UserContext.Provider>
  );
};
