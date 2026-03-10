import { useEffect } from "react";
import "./App.css";
import { myClientApi } from "./data-access/client";

function App() {
  useEffect(() => {
    const fetchData = async () => {
      const result = await myClientApi.Stores.getInventory();
      console.log("result", result.data);
    };
    fetchData();
  }, []);

  return <>Hello world!</>;
}

export default App;
