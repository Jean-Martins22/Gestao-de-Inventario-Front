import React from "react";
import { FaSave } from "react-icons/fa";

interface ProductFormProps {
  formData: {
    name: string;
    description: string;
    price: number;
    quantity: number;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSave: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ formData, onChange, onSave }) => {
  return (
    <div>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 mb-1">
          Nome
        </label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={onChange}
          className="border p-2 rounded w-full"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="description" className="block text-gray-700 mb-1">
          Descrição
        </label>
        <input
          id="description"
          name="description"
          value={formData.description}
          onChange={onChange}
          className="border p-2 rounded w-full"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="price" className="block text-gray-700 mb-1">
          Preço
        </label>
        <input
          id="price"
          name="price"
          type="number"
          value={formData.price}
          onChange={onChange}
          className="border p-2 rounded w-full"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="quantity" className="block text-gray-700 mb-1">
          Quantidade
        </label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          value={formData.quantity}
          onChange={onChange}
          className="border p-2 rounded w-full"
        />
      </div>
      <div className="flex justify-center">
        <button
          onClick={onSave}
          className="bg-blue-500 text-white px-4 py-2 rounded flex items-center"
        >
          <FaSave className="mr-2" />
          Salvar
        </button>
      </div>
    </div>
  );
};

export default ProductForm;
