import React, { useState } from "react";
import { ShoppingCart, X, Minus, Plus, Trash2 } from "lucide-react";

const CartSidebar = ({
  isCartOpen,
  setIsCartOpen,
  cartItems,
  updateQuantity,
  removeItem,
  subtotal,
  tax,
  delivery,
  total,
  totalItems,
  orderStatus,
  placeOrder,
}) => {
  // 🔥 Estados para cupones
  const [coupon, setCoupon] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);

  // 🎟 Función para aplicar cupones
  const applyCoupon = () => {
    if (coupon === "DESCUENTO10") {
      setCouponDiscount(subtotal * 0.1); // 10% descuento
    } else if (coupon === "ENVIOGRATIS") {
      setCouponDiscount(delivery); // elimina costo de envío
    } else {
      setCouponDiscount(0);
      alert("❌ Cupón inválido");
    }
  };

  // 🔢 Total final con descuento
  const finalTotal = total - couponDiscount;

  return (
    <div
      className={`fixed inset-y-0 right-0 w-full lg:w-96 bg-black/95 backdrop-blur-md border-l border-purple-500/30 transform transition-transform duration-300 z-50 ${
        isCartOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Cart Header */}
        <div className="flex items-center justify-between p-6 border-b border-purple-500/30">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-full">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Mi Carrito</h2>
              <p className="text-gray-400 text-sm">{totalItems} productos</p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-gray-700/50 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 mb-4">Tu carrito está vacío</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full hover:from-purple-700 hover:to-blue-700 transition-all"
              >
                Explorar Menú
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-800/50 rounded-xl p-4 hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{item.image}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{item.name}</h3>
                      <p className="text-gray-400 text-xs">{item.category}</p>
                      <p className="text-purple-400 font-bold">${item.price}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-8 h-8 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-full flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {cartItems.length > 0 && (
          <div className="border-t border-purple-500/30 p-6">
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Impuestos</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              {/* Mostrar descuento si hay */}
              {couponDiscount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Descuento aplicado</span>
                  <span>- ${couponDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-400">Envío</span>
                <span className={delivery === 0 ? "text-green-400" : ""}>
                  {delivery === 0 ? "Gratis" : `$${delivery.toFixed(2)}`}
                </span>
              </div>

              <div className="border-t border-gray-700 pt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-purple-400">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Input de cupón */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Ingresa un cupón"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none"
              />
              <button
                onClick={applyCoupon}
                className="mt-2 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg transition-all"
              >
                Aplicar cupón
              </button>
            </div>

            {/* Botón de pagar */}
            {orderStatus === "processing" ? (
              <div className="bg-yellow-600/20 text-yellow-400 p-4 rounded-xl text-center">
                <div className="animate-spin w-6 h-6 border-2 border-yellow-400 border-t-transparent rounded-full mx-auto mb-2"></div>
                Procesando pedido...
              </div>
            ) : orderStatus === "confirmed" ? (
              <div className="bg-green-600/20 text-green-400 p-4 rounded-xl text-center">
                ✅ ¡Pedido confirmado!
              </div>
            ) : (
              <button
                onClick={placeOrder}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                💳 Pagar
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
