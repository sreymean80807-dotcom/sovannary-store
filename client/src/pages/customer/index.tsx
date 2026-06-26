import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import ProductCard from '@/components/Customer/ProductCard';
import Cart from '@/components/Customer/Cart';
import { apiFetch } from '@/lib/api';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  isAvailable: boolean;
}

interface Category {
  id: string;
  name: string;
  displayOrder: number;
}

export default function CustomerView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { cart, addToCart, removeFromCart, clearCart } = useStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          apiFetch('/api/products'),
          apiFetch('/api/categories'),
        ]);
        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Sovannary Store</h1>
          <div className="mt-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      </main>
      <Cart
        cart={cart}
        onRemove={removeFromCart}
        onClear={clearCart}
        onCheckout={async () => {
          const order = {
            customerName: 'Walk-in Customer',
            items: cart.map((item) => ({
              productId: item.id,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
            })),
            total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
          };
          try {
            const response = await apiFetch('/api/orders', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(order),
            });
            if (response.ok) {
              const result = await response.json();
              alert(`Order sent! Your order ID is ${result.orderId}`);
              clearCart();
            }
          } catch (error) {
            console.error('Failed to send order:', error);
            alert('Failed to send order. Please try again.');
          }
        }}
      />
    </div>
  );
}
