'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader, DataTable } from '@/components/admin/data-table';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '@/app/actions/admin';
import { LoadingSpinner, EmptyState } from '@/components/admin/dashboard-card';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  isAvailable: boolean;
  stock: number;
}

const categories = [
  'COFFEE',
  'EQUIPMENT',
  'ACCESSORIES',
  'FRANCHISE_KIT',
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'COFFEE',
    price: '',
    imageUrl: '',
    sku: '',
    stock: '0',
  });

  useEffect(() => {
    loadProducts();
  }, [searchTerm, filterCategory]);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const result = await getProducts({
        search: searchTerm,
        category: filterCategory,
      });
      setProducts(result.data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, {
          name: formData.name,
          description: formData.description,
          category: formData.category as any,
          price: parseFloat(formData.price),
          imageUrl: formData.imageUrl,
          stock: parseInt(formData.stock),
        });
      } else {
        await createProduct({
          name: formData.name,
          description: formData.description,
          category: formData.category as any,
          price: parseFloat(formData.price),
          imageUrl: formData.imageUrl,
          sku: formData.sku,
          stock: parseInt(formData.stock),
        });
      }
      setFormData({
        name: '',
        description: '',
        category: 'COFFEE',
        price: '',
        imageUrl: '',
        sku: '',
        stock: '0',
      });
      setEditingProduct(null);
      setShowForm(false);
      await loadProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: '',
      category: product.category,
      price: String(product.price),
      imageUrl: '',
      sku: '',
      stock: String(product.stock),
    });
    setShowForm(true);
  };

  const handleDelete = async (productId: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(productId);
        await loadProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  if (isLoading && products.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Products"
        description="Manage your product inventory"
        action={
          <button
            onClick={() => {
              setEditingProduct(null);
              setFormData({
                name: '',
                description: '',
                category: 'COFFEE',
                price: '',
                imageUrl: '',
                sku: '',
                stock: '0',
              });
              setShowForm(!showForm);
            }}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            <Plus size={20} />
            Add Product
          </button>
        }
      />

      {/* Product Form */}
      {showForm && (
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            {editingProduct ? 'Edit Product' : 'Create New Product'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Stock
                </label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              {!editingProduct && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    SKU
                  </label>
                  <input
                    type="text"
                    required={!editingProduct}
                    value={formData.sku}
                    onChange={(e) =>
                      setFormData({ ...formData, sku: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Image URL
              </label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                {editingProduct ? 'Update Product' : 'Create Product'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 md:flex-row md:items-center">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <select
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      {products.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white">
          <EmptyState
            title="No products found"
            description="Create your first product to get started"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <DataTable<Product>
            columns={[
              { header: 'Name', accessor: 'name' },
              {
                header: 'Category',
                accessor: (row) =>
                  row.category.replace(/_/g, ' '),
              },
              {
                header: 'Price',
                accessor: (row) => `₹${Number(row.price).toFixed(2)}`,
              },
              {
                header: 'Stock',
                accessor: (row) => (
                  <span
                    className={`font-semibold ${
                      row.stock > 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {row.stock}
                  </span>
                ),
              },
              {
                header: 'Status',
                accessor: (row) => (
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                      row.isAvailable
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {row.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                ),
              },
            ]}
            data={products}
            actions={(product) => (
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-200"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-200"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          />
        </div>
      )}
    </div>
  );
}
