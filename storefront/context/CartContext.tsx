"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { medusa } from "@/lib/medusa";

interface CartContextType {
  cart: any | null;
  addToCart: (variantId: string) => Promise<void>;
  updateQuantity: (lineItemId: string, quantity: number) => Promise<void>;
  removeFromCart: (lineItemId: string) => Promise<void>;
  addShippingMethod: (optionId: string) => Promise<void>;
  createPaymentCollection: () => Promise<void>;
  completeCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<any | null>(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cartId = localStorage.getItem("cart_id");
        if (!cartId) {
          return;
        }
        const response = await medusa.store.cart.retrieve(cartId || "");
        setCart(response.cart);
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCart();
  }, []);

  console.log("CART ITEMS:", cart?.items);

  const createCart = async () => {
    try {
      const response = await medusa.store.cart.create({
        region_id: "reg_01KZE926Z11DCHDXSYRT98W46K",
      });

      setCart(response.cart);
      localStorage.setItem("cart_id", response.cart.id);

      return response.cart;
    } catch (error) {
      console.error("Error creating cart:", error);
      return null;
    }
  };

  const addToCart = async (variantId: string) => {
    const cartToUse = cart || (await createCart());

    if (!cartToUse) {
      console.error("Could not create cart");
      return;
    }

    const cartItem = {
      variant_id: variantId,
      quantity: 1,
    };

    try {
      const response = await medusa.store.cart.createLineItem(
        cartToUse.id,
        cartItem,
      );

      setCart(response.cart);
    } catch (error) {
      console.error("Error adding item to cart:", error);
    }
  };

  const updateQuantity = async (lineItemId: string, quantity: number) => {
    try {
      const response = await medusa.store.cart.updateLineItem(
        cart.id,
        lineItemId,
        { quantity },
      );

      setCart(response.cart);
    } catch (error) {
      console.error("Error updating item quantity:", error);
    }
  };

  const removeFromCart = async (lineItemId: string) => {
    if (!cart) return;

    try {
      const response = await medusa.store.cart.deleteLineItem(
        cart.id,
        lineItemId,
      );

      setCart(response.cart);
    } catch (error) {
      console.error("Error removing item from cart:", error);
    }
  };

  const addShippingMethod = async (optionId: string) => {
    if (!cart) return;

    try {
      const response = await medusa.store.cart.addShippingMethod(cart.id, {
        option_id: optionId,
      });

      setCart(response.cart);
    } catch (error) {
      console.error("Error adding shipping method:", error);
    }
  };

  const createPaymentCollection = async () => {
    if (!cart) return;

    try {
      await medusa.store.payment.initiatePaymentSession(cart, {
        provider_id: "pp_stripe_stripe",
      });

      const response = await medusa.store.cart.retrieve(cart.id);

      setCart(response.cart);

      console.log("Payment session created:", response.cart);
    } catch (error) {
      console.error("Error creating payment session:", error);
    }
  };

  const completeCart = async (): Promise<any> => {
    if (!cart) return;

    try {
      const response = await medusa.store.cart.complete(cart.id);

      return response;
    } catch (error) {
      console.error("Error completing cart:", error);
      throw error;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        addShippingMethod,
        createPaymentCollection,
        completeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
};
