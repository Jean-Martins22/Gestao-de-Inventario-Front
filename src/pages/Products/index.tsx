import { useEffect, useState } from "react";
import { FaRegTrashAlt, FaPencilAlt, FaPlus } from "react-icons/fa";
import Modal from "../../components/Modal";
import ProductForm from "../../components/ProductForm";
import ProductsService, { Product } from "../../services/ProductsService";
import { useToast } from "../../components/ToastProvider";

const ProductsPage = () => {
  const { showToast } = useToast();

  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [searchTermFinal, setSearchTermFinal] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const pageSize = 10;

  // Controle de modais
  const [isInsertModalOpen, setInsertModalOpen] = useState(false);
  const [isUpdateModalOpen, setUpdateModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // Dados do formulário
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    quantity: 0,
  });

  // Carrega produtos do back-end
  const fetchProducts = async (term: string = searchTerm) => {
    try {
      const response = await ProductsService.getProducts(term, currentPage, pageSize);
      if (response?.products) {
        setProducts(response.products);
        setTotalPages(Math.ceil(response.totalCount / pageSize));
      } else {
        setProducts([]); // Garante que `products` seja um array
        showToast("error", "Erro ao carregar produtos");
      }
    } catch (error: any) {
      console.error(error);
      setProducts([]); // Garante que `products` seja um array
      showToast("error", `${error}`);
    }
  };

  useEffect(() => {
    fetchProducts(searchTermFinal); // Busca apenas com searchTermFinal
  }, [searchTermFinal, currentPage]);

  // Lida com mudanças nos campos do formulário
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Abre modal de inserção
  const handleInsert = () => {
    setFormData({ name: "", description: "", price: 0, quantity: 0 });
    setInsertModalOpen(true);
  };

  // Abre modal de edição e preenche formulário
  const handleUpdate = (product: Product) => {
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: product.quantity,
    });
    setUpdateModalOpen(true);
  };

  // Salva (inserindo ou atualizando) o produto
  const handleSave = async () => {
    try {
      if (isInsertModalOpen) {
        // Inserir
        await ProductsService.insertProduct(formData);
        showToast("success", "Produto adicionado com sucesso!");
      } else if (isUpdateModalOpen && currentProduct) {
        // Atualizar
        await ProductsService.updateProduct(currentProduct.id, {
          ...formData,
          id: currentProduct.id,
        });
        showToast("success", "Produto atualizado com sucesso!");
      }

      // Recarrega lista e fecha modais
      fetchProducts();
      setInsertModalOpen(false);
      setUpdateModalOpen(false);
    } catch (error) {
      console.error(error);
      showToast("error", `${error}`);
    }
  };

  // Deleta um produto
  const handleDelete = (product: Product) => {
    setProductToDelete(product);
    setDeleteModalOpen(true);
  };

  // Paginação
  const handlePageChange = (direction: "next" | "prev") => {
    setCurrentPage((prev) => {
      if (direction === "next" && prev < totalPages) {
        return prev + 1;
      } else if (direction === "prev" && prev > 1) {
        return prev - 1;
      }
      return prev;
    });
  };

  return (
    <div className="p-4 rounded-lg">
      {/* Cabeçalho e Botão de Adicionar */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={handleInsert}
        >
          <FaPlus />
          Adicionar Produto
        </button>
      </div>
      {/* Campo de busca */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setCurrentPage(1); // Reinicia para a primeira página
          setSearchTermFinal(searchTerm); // Atualiza o termo final e dispara o useEffect
        }}
      >
        <input
          type="text"
          placeholder="Pesquisar por nome"
          className="border p-2 rounded mb-4 w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // Apenas atualiza o estado local
        />
      </form>
      {/* Tabela de produtos */}
      <table className="table-auto w-full border-separate border-spacing-2 border border-gray-300 rounded-lg">
        <thead>
          <tr className="bg-gray-800 text-white rounded-lg">
            <th className="border border-gray-300 px-2 py-2 w-20">Ações</th>
            <th className="border border-gray-300 px-4 py-2">Nome</th>
            <th className="border border-gray-300 px-4 py-2">Descrição</th>
            <th className="border border-gray-300 px-4 py-2">Preço</th>
            <th className="border border-gray-300 px-4 py-2">Quantidade</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr key={product.id}>
                <td className="border border-gray-300 px-2 py-3 w-20 flex gap-2 justify-center">
                  <button
                    className="text-blue-600 hover:text-blue-800"
                    onClick={() => handleUpdate(product)}
                  >
                    <FaPencilAlt />
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800"
                    onClick={() => handleDelete(product)}
                  >
                    <FaRegTrashAlt />
                  </button>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {product.name}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {product.description}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {`R$ ${product.price.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {product.quantity}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-4">
                Nenhum produto encontrado
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {/* Botões de Paginação */}
      <div className="flex justify-between mt-4">
        <button
          className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
          onClick={() => handlePageChange("prev")}
          disabled={currentPage === 1}
        >
          Anterior
        </button>
        <span>
          Página {currentPage} de {totalPages}
        </span>
        <button
          className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
          onClick={() => handlePageChange("next")}
          disabled={currentPage === totalPages}
        >
          Próxima
        </button>
      </div>
      {/* Modal de Inserção */}
      <Modal
        title="Adicionar Produto"
        isOpen={isInsertModalOpen}
        onClose={() => setInsertModalOpen(false)}
      >
        <ProductForm
          formData={formData}
          onChange={handleInputChange}
          onSave={handleSave}
        />
      </Modal>
      {/* Modal de Atualização */}
      <Modal
        title="Editar Produto"
        isOpen={isUpdateModalOpen}
        onClose={() => setUpdateModalOpen(false)}
      >
        <ProductForm
          formData={formData}
          onChange={handleInputChange}
          onSave={handleSave}
        />
      </Modal>
      {/* Modal de Exclusão */}
      <Modal
        title="Confirmar Exclusão"
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
      >
        <p>
          Tem certeza que deseja excluir o produto "{productToDelete?.name}"?
        </p>
        <div className="flex justify-end gap-4 mt-4">
          <button
            className="px-4 py-2 bg-gray-300 text-black rounded"
            onClick={() => setDeleteModalOpen(false)}
          >
            Cancelar
          </button>
          <button
            className="px-4 py-2 bg-red-600 text-white rounded"
            onClick={async () => {
              if (productToDelete) {
                try {
                  await ProductsService.deleteProduct(productToDelete.id);
                  showToast(
                    "success",
                    `Produto "${productToDelete.name}" excluído com sucesso!`
                  );
                  fetchProducts();
                } catch (error) {
                  console.error(error);
                  showToast("error", `${error}`);
                }
                setDeleteModalOpen(false);
              }
            }}
          >
            Excluir
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ProductsPage;
