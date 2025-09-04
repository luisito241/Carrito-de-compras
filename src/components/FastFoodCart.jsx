import React, { useState, useEffect } from 'react';
import { Plus, Minus, Trash2, ShoppingCart, Clock, Star, Search, Filter, Heart, User, Menu, X, MapPin, CreditCard, Gift, Zap } from 'lucide-react';
import CartSidebar from "./CartSidebar";

const FastFoodCart = () => {
const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Big Burger Deluxe",
      price: 12.99,
      quantity: 1,
      image: "🍔",
      category: "Hamburguesas",
      rating: 4.8,
      time: "15 min",
      calories: 650,
      popular: true
    },
    {
      id: 2,
      name: "Papas Fritas Crujientes",
      price: 5.99,
      quantity: 2,
      image: "🍟",
      category: "Acompañantes",
      rating: 4.5,
      time: "10 min",
      calories: 320,
      popular: false
    }
  ]);

  const [availableItems] = useState([
    { id: 3, name: "Pizza Margarita", price: 14.99, image: "🍕", category: "Pizza", rating: 4.6, time: "20 min", calories: 520, popular: true },
    { id: 4, name: "Nuggets x10", price: 8.99, image: "🍗", category: "Pollo", rating: 4.4, time: "12 min", calories: 480, popular: false },
    { id: 5, name: "Milkshake Chocolate", price: 6.99, image: "🥤", category: "Bebidas", rating: 4.9, time: "5 min", calories: 340, popular: true },
    { id: 6, name: "Tacos Mexicanos x3", price: 9.99, image: "🌮", category: "Mexicana", rating: 4.7, time: "18 min", calories: 420, popular: false },
    { id: 7, name: "Sushi Roll", price: 16.99, image: "🍣", category: "Japonesa", rating: 4.8, time: "25 min", calories: 280, popular: true },
    { id: 8, name: "Hot Dog Premium", price: 7.99, image: "🌭", category: "Clásicos", rating: 4.3, time: "8 min", calories: 380, popular: false }
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [favorites, setFavorites] = useState([]);
  const [showNotification, setShowNotification] = useState('');
  const [orderStatus, setOrderStatus] = useState('');

  const categories = ['Todos', 'Hamburguesas', 'Pizza', 'Bebidas', 'Pollo', 'Mexicana', 'Japonesa', 'Clásicos', 'Acompañantes'];

  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => setShowNotification(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(items => 
      items.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
    setShowNotification('Producto eliminado del carrito');
  };

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      updateQuantity(product.id, existingItem.quantity + 1);
      setShowNotification(`+1 ${product.name}`);
    } else {
      setCartItems(items => [...items, { ...product, quantity: 1 }]);
      setShowNotification(`${product.name} agregado al carrito`);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    );
  };

  const filteredItems = availableItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const delivery = subtotal > 25 ? 0 : 4.99;
  const discount = subtotal > 30 ? subtotal * 0.1 : 0;
  const total = subtotal + tax + delivery - discount;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const placeOrder = () => {
    setOrderStatus('processing');
    setTimeout(() => {
      setOrderStatus('confirmed');
      setShowNotification('¡Pedido confirmado! Tiempo estimado: 25-35 min');
      setCartItems([]);
      setTimeout(() => setOrderStatus(''), 5000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 animate-pulse"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-bounce"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>{showNotification}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-md border-b border-purple-500/30 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-purple-600/20 rounded-lg transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold">🍕</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  FastRequest
                </span>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <div className="flex items-center space-x-2 bg-gray-800/50 rounded-full px-4 py-2">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span className="text-sm">Medellin, Colombia</span>
              </div>
              <div className="flex items-center space-x-2 bg-gray-800/50 rounded-full px-4 py-2">
                <Clock className="w-4 h-4 text-green-400" />
                <span className="text-sm">Abierto 24/7</span>
              </div>
            </div>
                <div className="flex items-center space-x-4">
      {/* Botón Usuario */}
      <div className="relative">
        <button
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          className="p-2 hover:bg-purple-600/20 rounded-full transition-colors"
        >
          <User className="w-6 h-6" />
        </button>

        {/* Menú desplegable de usuario */}
        {isUserMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-black/90 border border-purple-500/30 rounded-xl shadow-lg z-50">
            <ul className="p-2 space-y-2 text-sm text-gray-300">
              <li
                className="hover:bg-purple-600/20 p-2 rounded-lg cursor-pointer"
                onClick={() => alert("Abrir perfil")}
              >
                👤 Mi Perfil
              </li>
              <li
                className="hover:bg-purple-600/20 p-2 rounded-lg cursor-pointer"
                onClick={() => alert("Abrir configuración")}
              >
                ⚙️ Configuración
              </li>
              <li
                className="hover:bg-purple-600/20 p-2 rounded-lg cursor-pointer"
                onClick={() => alert("Cerrar sesión")}
              >
                🚪 Cerrar Sesión
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Botón Carrito */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
      >
        <ShoppingCart className="w-6 h-6 text-white" />
      </button>
    </div>
            
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h1 className="text-5xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Comida Deliciosa
          </h1>
          <p className="text-xl text-gray-300 mb-8">Entrega rápida • Sabores únicos • 24/7</p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar comida deliciosa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800/50 border border-purple-500/30 rounded-full pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>
        </section>

        {/* Category Filter */}
        <section className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Filter className="w-5 h-5 text-purple-400" />
            <span className="font-semibold">Categorías:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Products Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-700/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative mb-4">
                <div className="text-6xl text-center mb-2">{item.image}</div>
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-0 right-0 p-2 rounded-full hover:bg-gray-600/50 transition-colors"
                >
                  <Heart className={`w-5 h-5 ${favorites.includes(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} />
                </button>
                {item.popular && (
                  <span className="absolute top-0 left-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-1 rounded-full">
                    🔥 Popular
                  </span>
                )}
              </div>

              <h3 className="font-bold text-lg mb-2 text-center">{item.name}</h3>
              <p className="text-gray-400 text-center mb-3">{item.category}</p>

              <div className="flex items-center justify-center space-x-4 mb-4 text-sm text-gray-400">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>{item.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{item.time}</span>
                </div>
                <span>{item.calories} cal</span>
              </div>

              <div className="text-center mb-4">
                <span className="text-2xl font-bold text-purple-400">${item.price}</span>
              </div>

              <button
                onClick={() => addToCart(item)}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Agregar al Carrito
              </button>
            </div>
            ))}
            </section>
        </main>


    <CartSidebar
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        subtotal={subtotal}
        tax={tax}
        discount={discount}
        delivery={delivery}
        total={total}
        totalItems={totalItems}
        orderStatus={orderStatus}
        placeOrder={placeOrder}
/>

    </div>
    );
};

export default FastFoodCart;