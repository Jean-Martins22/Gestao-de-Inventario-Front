# 🖥️ Inventory Management – Front-End

Interface desenvolvida em **React + Vite + TypeScript**, responsável pelo consumo da API e exibição das telas de login, cadastro, home e listagem/gerenciamento de produtos.

---

## 🚀 Tecnologias Utilizadas
- React  
- TypeScript  
- Vite  
- Axios  
- TailwindCSS / CSS  
- React Router  
- Componentização Reutilizável  

---

## 🖼 Telas do Sistema
- Login  
- Cadastro  
- Home  
- Listagem de Produtos  
- Modal de Adicionar/Editar Produto  
- Modal de Excluir Produto  

---

## ▶️ Como Executar

### 1. Instalar dependências:
```code
npm install
```

### 2. Rodar a aplicação:
```code
npm run dev
```

---

## 🔗 Configuração da API
Definida em:
```code
src/services/api.ts
```


### Exemplo:
```ts
export const api = axios.create({
  baseURL: "http://localhost:5000"
});
```
---

## 🎨 Destaques

- Telas responsivas
- Modais elegantes para ações de CRUD
- Tratamento visual com Toasts
- Código modular e organizado
