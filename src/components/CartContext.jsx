
import { createContext, useState, useEffect, useContext } from "react"
import axios from "axios"
import { AuthContext } from "./AuthContext"
import API_BASE_URL from "../Config"

export const CartContext = createContext()

function CartProvider({ children }) {
    const Cart_API = API_BASE_URL + "/api/cart/"
    const Product_API = API_BASE_URL + "/api/product/"

    const { custId, isLogin, isAdmin } = useContext(AuthContext)

    const [cart, setCart] = useState([])
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const token = localStorage.getItem("access")

    const tokenHeader = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }

    const showCart = async () => {
        if (!custId || !isLogin || isAdmin) {
            setCart([])
            setProducts([])
            return
        }

        setLoading(true)
        setError("")

        try {
            const [cartRes, productRes] = await Promise.all([
                axios.get(Cart_API, tokenHeader),
                axios.get(Product_API, tokenHeader)
            ])

            const customerCart = cartRes.data.filter(
                item => Number(item.CustomerId) === Number(custId)
            )

            setCart(customerCart)
            setProducts(productRes.data)

        } catch (err) {
            console.log(err.response?.data || err.message)
            setError("Failed to load cart data")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        showCart()
    }, [custId, isLogin, isAdmin])

    const checkStock = (productId, requestedQuantity) => {
        const product = products.find(
            p => Number(p.ProductId) === Number(productId)
        )

        if (!product) {
            setError("Product not found")
            return false
        }

        if (Number(requestedQuantity) > Number(product.Quantity)) {
            setError(`Only ${product.Quantity} items available`)
            return false
        }

        setError("")
        return true
    }

    const increaseQuantity = (cartId) => {
        const cartItem = cart.find(
            item => Number(item.CartId) === Number(cartId)
        )

        if (!cartItem) return

        const product = products.find(
            p => Number(p.ProductId) === Number(cartItem.ProductId)
        )

        if (!product) return

        if (Number(cartItem.Quantity) >= Number(product.Quantity)) {
            setError(`Only ${product.Quantity} items available in stock`)
            return
        }

        setError("")

        setCart(previous =>
            previous.map(item =>
                Number(item.CartId) === Number(cartId)
                    ? {
                        ...item,
                        Quantity: Number(item.Quantity) + 1
                    }
                    : item
            )
        )
    }

    const decreaseQuantity = (cartId) => {
        setError("")

        setCart(previous =>
            previous.map(item =>
                Number(item.CartId) === Number(cartId)
                    ? {
                        ...item,
                        Quantity: Math.max(1, Number(item.Quantity) - 1)
                    }
                    : item
            )
        )
    }

    const removeCartItem = async (cartId) => {
        try {
            await axios.delete(`${Cart_API}${cartId}/`, tokenHeader)

            setCart(previous =>
                previous.filter(
                    item => Number(item.CartId) !== Number(cartId)
                )
            )

        } catch (err) {
            console.log(err.response?.data || err.message)
            setError("Failed to remove cart item")
            throw err
        }
    }

    const clearCart = () => {
        setCart([])
    }

    const saveCart = async () => {
        try {
            for (const item of cart) {
                await axios.put(`${Cart_API}${item.CartId}/`, {
                    CustomerId: item.CustomerId,
                    ProductId: item.ProductId,
                    Quantity: Number(item.Quantity)
                }, tokenHeader)
            }

            return true

        } catch (err) {
            console.log(err.response?.data || err.message)
            setError("Failed to save cart quantities")
            throw err
        }
    }

    const cartCount = cart.reduce(
        (total, item) => total + Number(item.Quantity), 0
    )

    const subtotal = cart.reduce((total, item) => {
        const product = products.find(
            p => Number(p.ProductId) === Number(item.ProductId)
        )

        return total + (
            product
                ? Number(product.Price) * Number(item.Quantity)
                : 0
        )
    }, 0)

    const gst = subtotal * 0.18
    const grandTotal = subtotal + gst

    return (
        <CartContext.Provider value={{
            cart,
            setCart,
            products,
            loading,
            error,
            cartCount,
            subtotal,
            gst,
            grandTotal,
            showCart,
            increaseQuantity,
            decreaseQuantity,
            removeCartItem,
            clearCart,
            saveCart,
            checkStock
        }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider
