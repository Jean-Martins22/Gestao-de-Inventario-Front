import api from "../services/api";
import { AxiosError } from "axios";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
}

export namespace ProductsServiceRequest {
  export type Insert = Omit<Product, "id">;
  export type Update = Partial<Product>;
}

export namespace ProductsServiceResponse {
  export type GetProducts = {
    products: Product[];
    totalCount: number;
  };
}

export default class ProductsService {
  private static getAuthHeaders() {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Usuário não autenticado");
    return { Authorization: `Bearer ${token}` };
  }

  static async getProducts(
    name: string,
    page: number,
    pageSize: number
  ): Promise<ProductsServiceResponse.GetProducts> {
    try {
      const response = await api.get("/Product/buscarProdutos", {
        params: { name, page, pageSize },
        headers: this.getAuthHeaders(),
      });

      if (response.status !== 200) {
        throw new Error("Não foi possível buscar os produtos");
      }

      return response.data;
    } catch (error: AxiosError | unknown) {
      const msg = (error as AxiosError)?.response?.data as string;
      console.error(msg);
      throw new Error(msg || "Erro ao buscar os produtos");
    }
  }

  static async insertProduct(
    formData: ProductsServiceRequest.Insert
  ): Promise<void> {
    try {
      const response = await api.post("/Product/inserir", formData, {
        headers: this.getAuthHeaders(),
      });

      if (response.status !== 200) {
        throw new Error("Não foi possível inserir o produto");
      }
    } catch (error: AxiosError | unknown) {
      const msg = (error as AxiosError)?.response?.data as string;
      console.error(msg);
      throw new Error(msg || "Erro ao inserir o produto");
    }
  }

  static async updateProduct(
    id: number,
    formData: ProductsServiceRequest.Update
  ): Promise<void> {
    try {
      const response = await api.put(`/Product/atualizar/${id}`, formData, {
        headers: this.getAuthHeaders(),
      });

      if (response.status !== 200) {
        throw new Error("Não foi possível atualizar o produto");
      }
    } catch (error: AxiosError | unknown) {
      const msg = (error as AxiosError)?.response?.data as string;
      console.error(msg);
      throw new Error(msg || "Erro ao atualizar o produto");
    }
  }

  static async deleteProduct(id: number): Promise<void> {
    try {
      const response = await api.delete(`/Product/deletar/${id}`, {
        headers: this.getAuthHeaders(),
      });

      if (response.status !== 200) {
        throw new Error("Não foi possível deletar o produto");
      }
    } catch (error: AxiosError | unknown) {
      const msg = (error as AxiosError)?.response?.data as string;
      console.error(msg);
      throw new Error(msg || "Erro ao deletar o produto");
    }
  }
}
