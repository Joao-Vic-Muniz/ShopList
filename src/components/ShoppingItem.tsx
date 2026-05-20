type ShoppingItemProps = {
  item: string;
  price: number;
  handleDeleteItem: () => void;
  handleEditItem: () => void;
};

export function ShoppingItem({
  item,
  price,
  handleDeleteItem,
  handleEditItem,
}: ShoppingItemProps) {
  return (
    <div className="bg-zinc-800 p-4 rounded flex items-center justify-between">
      <div>
        <h2 className="font-semibold text-lg">
          {item}
        </h2>

        <span className="text-zinc-400">
          R$ {price}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleEditItem}
          className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-400 transition"
        >
          Editar
        </button>

        <button
          onClick={handleDeleteItem}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-500 transition"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}