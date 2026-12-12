import API_BASE_URL from "../Config"
import { useEffect, useMemo, useState } from "react"
import axios from "axios"
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from "recharts"
import "./AdminDashboard.css"

function AdminDashboard() {
    const API = `${API_BASE_URL}/api/`

    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [customers, setCustomers] = useState([])
    const [orders, setOrders] = useState([])
    const [payment, setPayment] = useState([])
    const [orderDetails, setOrderDetails] = useState([])

    const [period, setPeriod] = useState("Monthly")
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const getArray = (data) => {
        if (Array.isArray(data)) return data
        if (Array.isArray(data?.results)) return data.results
        return []
    }

    const loadDashboard = async () => {
        try {
            setLoading(true)
            setError("")

            const responses = await Promise.all([
                axios.get(`${API}product/`),
                axios.get(`${API}category/`),
                axios.get(`${API}customer/`),
                axios.get(`${API}orders/`),
                axios.get(`${API}payment/1`),
                axios.get(`${API}orderdetails/`)
            ])

            setProducts(getArray(responses[0].data))
            setCategories(getArray(responses[1].data))
            setCustomers(getArray(responses[2].data))
            setOrders(getArray(responses[3].data))
            setPayment(getArray(responses[4].data))
            setOrderDetails(getArray(responses[5].data))
        }
        catch (error) {
            console.log(error.response?.data || error)
            setError("Unable to load dashboard data. Check your Django APIs.")
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadDashboard()
    }, [])

    const outOfStockProducts = products.filter(
        product => Number(product.Quantity) === 0
    )

    const lowStockProducts = products.filter(
        product =>
            Number(product.Quantity) > 0 &&
            Number(product.Quantity) <= 5
    )

    const totalRevenue = payment.reduce(
        (total, payment) => total + Number(payment.Amount || 0),
        0
    )
const paidOrderIds = new Set(
    payment.map(payment =>
        Number(payment.OrderId?.OrderId || payment.OrderId)
    )
)

const completedOrders = orders.filter(order =>
    paidOrderIds.has(Number(order.OrderId))
)

const pendingOrders = orders.filter(order =>
    !paidOrderIds.has(Number(order.OrderId))
)

    const getDate = (value) => {
        if (!value) return null

        const date = new Date(value)

        return Number.isNaN(date.getTime()) ? null : date
    }

    const salesData = useMemo(() => {
        const now = new Date()
        const groups = {}

        payment.forEach(payment => {
            const date = getDate(payment.PaymentDate)

            if (!date) return

            let label

            if (period === "Weekly") {
                const difference = Math.floor(
                    (now - date) / (1000 * 60 * 60 * 24)
                )

                if (difference < 0 || difference >= 7) return

                label = date.toLocaleDateString("en-IN", {
                    weekday: "short"
                })
            }
            else if (period === "Monthly") {
                if (
                    date.getMonth() !== now.getMonth() ||
                    date.getFullYear() !== now.getFullYear()
                ) return

                label = date.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short"
                })
            }
            else {
                if (date.getFullYear() !== now.getFullYear()) return

                label = date.toLocaleDateString("en-IN", {
                    month: "short"
                })
            }

            groups[label] = (groups[label] || 0) +
                Number(payment.Amount || 0)
        })

        return Object.entries(groups).map(([name, sales]) => ({
            name,
            sales
        }))
    }, [payment, period])

    const topProducts = useMemo(() => {
        const totals = {}

        orderDetails.forEach(detail => {
            const productId = detail.ProductId?.ProductId ||
                detail.ProductId

            if (!productId) return

            totals[productId] = (totals[productId] || 0) +
                Number(detail.Quantity || 0)
        })

        return Object.entries(totals)
            .map(([id, quantity]) => {
                const product = products.find(
                    item => Number(item.ProductId) === Number(id)
                )

                return product ? { ...product, sold: quantity } : null
            })
            .filter(Boolean)
            .sort((a, b) => b.sold - a.sold)
            .slice(0, 5)
    }, [orderDetails, products])

    const getCategoryName = (categoryId) => {
        if (categoryId && typeof categoryId === "object") {
            return categoryId.CategoryName || "Unknown"
        }

        const category = categories.find(
            item => Number(item.CategoryId) === Number(categoryId)
        )

        return category?.CategoryName || "Unknown"
    }


    const formatCurrency = (amount) => {
        return Number(amount || 0).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        })
    }

    if (loading) {
        return (
            <div className="admin-loading">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3">Loading dashboard...</p>
            </div>
        )
    }

    return (
        <div>
            {error && (
                <div className="alert alert-danger">
                    {error}
                    <button
                        className="btn btn-sm btn-outline-danger ms-3"
                        onClick={loadDashboard}
                    >
                        Retry
                    </button>
                </div>
            )}

            <div className="section-heading">
                <h4>Quick Overview</h4>

                <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={loadDashboard}
                >
                    <i className="bi bi-arrow-clockwise me-2"></i>
                    Refresh
                </button>
            </div>

          <div className="row g-3 mb-4">
    <div className="col-xl-3 col-md-6">
        <div className="overview-card revenue-card">
            <div className="overview-icon">
                <i className="bi bi-currency-rupee"></i>
            </div>
            <p>Total Revenue</p>
            <h3>{formatCurrency(totalRevenue)}</h3>
        </div>
    </div>

    <div className="col-xl-3 col-md-6">
        <div className="overview-card orders-card">
            <div className="overview-icon">
                <i className="bi bi-bag-check-fill"></i>
            </div>
            <p>Total Orders</p>
            <h3>{orders.length}</h3>
        </div>
    </div>

    <div className="col-xl-3 col-md-6">
        <div className="overview-card customers-card">
            <div className="overview-icon">
                <i className="bi bi-people-fill"></i>
            </div>
            <p>Total Customers</p>
            <h3>{customers.length}</h3>
        </div>
    </div>

    <div className="col-xl-3 col-md-6">
        <div className="overview-card products-card">
            <div className="overview-icon">
                <i className="bi bi-box-seam-fill"></i>
            </div>
            <p>Total Products</p>
            <h3>{products.length}</h3>
        </div>
    </div>
</div>

            <div className="row g-3 mb-4">
                <div className="col-xl-8">
                    <div className="admin-panel h-100">
                        <div className="panel-heading">
                            <div>
                                <h5>Sales Analytics</h5>
                                <small className="text-muted">
                                    Revenue from payment records
                                </small>
                            </div>

                            <select
                                className="form-select form-select-sm sales-select"
                                value={period}
                                onChange={e => setPeriod(e.target.value)}
                            >
                                <option>Weekly</option>
                                <option>Monthly</option>
                                <option>Yearly</option>
                            </select>
                        </div>

                        <div className="sales-chart">
                            {salesData.length === 0 ? (
                                <div className="text-center text-muted py-5">
                                    No sales data available for this period.
                                </div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={salesData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip
                                            formatter={value =>
                                                formatCurrency(value)
                                            }
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="sales"
                                            stroke="#2563eb"
                                            strokeWidth={3}
                                            dot={{ r: 4 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-xl-4">
                    <div className="admin-panel h-100">
                        <h5 className="mb-3">Order Overview</h5>

                        <div className="status-box pending-box">
                            <div>
                                <span>Pending Orders</span>
                                <h3>{pendingOrders.length}</h3>
                            </div>
                            <i className="bi bi-clock-history"></i>
                        </div>

                        <div className="status-box completed-box">
                            <div>
                                <span>Completed Orders</span>
                                <h3>{completedOrders.length}</h3>
                            </div>
                            <i className="bi bi-check-circle"></i>
                        </div>

                        <div className="status-box inventory-box">
                            <div>
                                <span>Low Stock Products</span>
                                <h3>{lowStockProducts.length}</h3>
                            </div>
                            <i className="bi bi-exclamation-triangle"></i>
                        </div>

                        <div className="status-box outstock-box">
                            <div>
                                <span>Out of Stock</span>
                                <h3>{outOfStockProducts.length}</h3>
                            </div>
                            <i className="bi bi-box-seam"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-xl-7">
                    <div className="admin-panel">
                        <div className="panel-heading">
                            <h5>Recent Orders</h5>
                            <a
                                href="/dashboard/order"
                                className="btn btn-outline-primary btn-sm"
                            >
                                View All
                            </a>
                        </div>

                        <div className="table-responsive">
                            <table className="table align-middle">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Order Date</th>
                                        <th>Amount</th>
                                        
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.slice(-5).reverse().map(order => (
                                        <tr key={order.OrderId}>
                                            <td>#{order.OrderId}</td>
                                            <td>{order.OrderDate || "-"}</td>
                                            <td>
                                                {formatCurrency(order.TotalAmount)}
                                            </td>
                                           
                                        </tr>
                                    ))}

                                    {orders.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="text-center">
                                                No orders found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-xl-5">
                    <div className="admin-panel">
                        <div className="panel-heading">
                            <h5>Top Selling Products</h5>
                        </div>

                        {topProducts.length === 0 ? (
                            <p className="text-muted text-center py-4">
                                No sales details available.
                            </p>
                        ) : (
                            topProducts.map(product => (
                                <div
                                    className="top-product"
                                    key={product.ProductId}
                                >
                                    {product.ProductImage ? (
                                        <img
                                           src={`${API_BASE_URL}/media/products/${product.ProductImage}`}
                                            alt={product.ProductName}
                                        />
                                    ) : (
                                        <div className="product-placeholder">
                                            <i className="bi bi-image"></i>
                                        </div>
                                    )}

                                    <div className="flex-grow-1">
                                        <h6>{product.ProductName}</h6>
                                        <small className="text-muted">
                                            {getCategoryName(product.CategoryId)}
                                        </small>
                                    </div>

                                    <span className="badge bg-primary">
                                        {product.sold} sold
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <footer className="admin-footer">
                Admin Dashboard | Shopping Website
            </footer>
        </div>
    )
}

export default AdminDashboard
