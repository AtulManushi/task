import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import "bootstrap/dist/css/bootstrap.min.css";
import PrivateRoute from "./components/PrivateRoute";
import UserList from "./components/Users/UserList";
import UserForm from "./components/Users/UserForm";
import ProductList from "./components/Products/ProductList";
import ProductForm from "./components/Products/ProductForm";
import Layout from "./components/Layout"; 
import "./App.css";
import OrderList from "./components/Orders/OrderList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

    
        <Route
          path="/users"
          element={
            <PrivateRoute>
              <Layout>
                <UserList />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/users/add"
          element={
            <PrivateRoute>
              <Layout>
                <UserForm />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/users/edit/:id"
          element={
            <PrivateRoute>
              <Layout>
                <UserForm />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <Layout>
                <ProductList />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/products/add"
          element={
            <PrivateRoute>
              <Layout>
                <ProductForm />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/products/edit/:id"
          element={
            <PrivateRoute>
              <Layout>
                <ProductForm />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* Add orders route if needed */}
        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <Layout>
                <OrderList />
              </Layout>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
