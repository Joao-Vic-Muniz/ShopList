import { useEffect, useState } from "react";

import { AddItem } from "./components/AddItem";
import { ShoppingItem } from "./components/ShoppingItem";

import {
  addItem,
  deleteItem,
  updateItem,
  subscribeItems,
} from "./services/itemsService";

type Item = {
  id: string;
  name: string;
  price: number;
};

function App() {
  const [item, setItem] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState<Item[]>([]);

  // 🔥 Lê do Firebase em tempo real
  useEffect(() => {
    const unsubscribe = subscribeItems(setItems);
    return () => unsubscribe();
  }, []);

  // CREATE (Firebase)
  async function handleAddItem() {
    if (!item.trim() || !price.trim()) return;

    await addItem(item, Number(price));

    setItem("");
    setPrice("");
  }

  // DELETE (Firebase)
  async function handleDeleteItem(id: string) {
    await deleteItem(id);
  }

  // UPDATE (Firebase)
  async function handleEditItem(id: string) {
    const newName = prompt("Novo nome:");
    const newPrice = prompt("Novo preço:");

    if (!newName || !newPrice) return;

    await updateItem(id, newName, Number(newPrice));
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white p-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-green-400">ShopList</h1>

        <AddItem
          item={item}
          setItem={setItem}
          price={price}
          setPrice={setPrice}
          handleAddItem={handleAddItem}
        />

        <div className="space-y-3">
          {items.map((item) => (
            <ShoppingItem
              key={item.id}
              item={item.name}
              price={item.price}
              handleDeleteItem={() => handleDeleteItem(item.id)}
              handleEditItem={() => handleEditItem(item.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;