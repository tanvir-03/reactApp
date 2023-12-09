import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";
import Icon from "./components/Icon";
import Test from "./components/Test";
import Immer from "./components/Immer";
import NavBar from "./components/NavBar";
import Cart from "./components/Cart";

function App() {
  let cityName = ["Dhaka", "Chattogram", "Khulna", "Barishal"];
  function handleSelectItem(item: string) {
    console.log(item);
  }
  const [alertVisible, setAlertVisible] = useState(false);

  const [cartItem, setCartItem] = useState(["Apple", "Mango", "Banana"]);

  return (
    <div>

      {/* <ListGroup
        items={cityName}
        heading={"Cities"}
        onSelectItem={handleSelectItem}
      /> */}

      {/* {alertVisible && <Alert onClose={()=>setAlertVisible(false)}>Hello World</Alert>}

      <Button color="success" onClickSet={()=>setAlertVisible(true)}>My Button</Button> */}

      {/* <Icon onClick={()=> console.log("Cliked")}/> */}

      {/* <Test/> */}

      {/* <Immer/> */}

      <NavBar carItemCount={cartItem.length}/>
      <Cart carItem={cartItem} onClear={()=>setCartItem([])}/>

    </div>
  );
}

export default App;
