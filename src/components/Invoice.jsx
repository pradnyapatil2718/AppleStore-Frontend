
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import API_BASE_URL from "../Config"

function Invoice() {
    const order_API = `${API_BASE_URL}/api/orders/`
    const product_API = `${API_BASE_URL}/api/product/`
    const customer_API = `${API_BASE_URL}/api/customer/`
    const orderDetail_API = `${API_BASE_URL}/api/orderdetails/`
    const payment_API = `${API_BASE_URL}/api/payment/2`

    const { orderID } = useParams()

    const [order, setOrder] = useState(null)
    const [customer, setCustomer] = useState(null)
    const [orderDetail, setOrderDetail] = useState([])
    const [payment, setPayment] = useState(null)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)

    const fetchOrder = async () => {
        try {
            setLoading(true)
            setError("")

            const token = localStorage.getItem("access")

            if (!token) {
                setError("Please login again. Authentication token not found.")
                return
            }

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

            const orderResponse = await axios.get(
                `${order_API}${orderID}/`,
                config
            )

            const orderData = orderResponse.data
            setOrder(orderData)

            const customerResponse = await axios.get(customer_API, config)

            const customerData = customerResponse.data.find(
                m => Number(m.CustomerId) === Number(orderData.CustomerId)
            )

            setCustomer(customerData)

            const detailResponse = await axios.get(orderDetail_API, config)

            const detailData = detailResponse.data.filter(
                m => Number(m.OrderId) === Number(orderID)
            )

            const productResponse = await axios.get(product_API, config)

            const orderedProducts = detailData.map(item => {
                const product = productResponse.data.find(
                    p => Number(p.ProductId) === Number(item.ProductId)
                )

                return {
                    ...item,
                    ProductName: product?.ProductName || "Product",
                    ProductImage: product?.ProductImage || ""
                }
            })

            setOrderDetail(orderedProducts)

            const paymentResponse = await axios.get(payment_API, config)

            console.log("Payment API Response:", paymentResponse.data)

            const paymentData = paymentResponse.data.find(
                m => Number(m.OrderId) === Number(orderID)
            )

            console.log("Matched Payment:", paymentData)

            setPayment(paymentData || null)

        } catch (error) {
            console.log("Invoice API Error:", error.response?.data || error.message)

            if (error.response?.status === 401) {
                setError("Authentication failed. Please login again.")
            } else if (error.response?.status === 403) {
                setError("You do not have permission to view this invoice.")
            } else {
                setError("Unable to load invoice details")
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchOrder()
    }, [orderID])

    const subtotal = orderDetail.reduce(
        (sum, item) => sum + Number(item.Amount || 0), 0
    )

    const sgst = subtotal * 0.09
    const cgst = subtotal * 0.09
    const total = Number(order?.TotalAmount ?? 0)

    const formatAmount = amount => Number(amount || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })

    if (loading) {
        return <h4 className="text-center mt-5">Loading Invoice...</h4>
    }

    if (error) {
        return <h4 className="text-danger text-center mt-5">{error}</h4>
    }

    if (!order) {
        return <h4 className="text-center mt-5">Order Not Found</h4>
    }

    return (
        <div style={{ backgroundColor: "#e9ecef", minHeight: "100vh", padding: "20px 0", overflowX: "auto" }}>
            <div className="card rounded-0" style={{ width: "210mm", minHeight: "297mm", border: "2px solid black", boxSizing: "border-box", margin: "20px auto", display: "block" }}>
                <div className="card-body p-4">
                    <div className="container mb-5 mt-3">
                        <div className="row d-flex align-items-center">
                            <div className="col-xl-9">
                                <p style={{ color: "#7e8d9f", fontSize: "20px" }}>Apple Store</p>
                                Laxmipuri, Kolhapur<br />
                                Phone: 0231-1234567<br />
                                Email: applestoreKolhapur@gmail.com<br />
                                GSTIN: 27AAACD1234F1Z5<br />
                                State: 27 - Maharashtra
                            </div>

                            <div className="col-xl-1 text-md-end">
                                <img src="/apple.svg" alt="Apple Logo" width="40" height="40" />
                            </div>
                        </div>

                        <hr />

                        <div className="text-center">
                            <h4>Tax Invoice</h4>
                        </div>

                        <div className="row mt-4">
                            <div className="col-xl-8">
                                <p className="text-muted">Bill To:</p>

                                {customer && (
                                    <ul className="list-unstyled">
                                        <li className="text-muted"><b>{customer.CustomerName}</b></li>
                                        <li className="text-muted">{customer.Mobile}</li>
                                        <li className="text-muted">{customer.Address}</li>
                                    </ul>
                                )}
                            </div>

                            <div className="col-xl-4">
                                <p className="text-muted">Invoice Details</p>

                                <ul className="list-unstyled">
                                    <li><b>Invoice ID:</b> {order.OrderId}</li>
                                    <li><b>Order Date:</b> {order.OrderDate}</li>
                                    <li><b>Payment Date:</b> {payment?.PaymentDate || "N/A"}</li>
                                </ul>
                            </div>
                        </div>

                        <hr />

                        <div className="table-responsive">
                            <table className="table table-bordered align-middle">
                                <thead className="text-white" style={{ backgroundColor: "#84B0CA" }}>
                                    <tr>
                                        <th>#</th>
                                        <th>Image</th>
                                        <th>Description</th>
                                        <th>Qty</th>
                                        <th>Unit Price</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orderDetail.length > 0 ? (
                                        orderDetail.map((item, index) => (
                                            <tr key={item.OrderDetailId || index}>
                                                <td>{index + 1}</td>

                                                <td>
                                                    {item.ProductImage && (
                                                        <img
                                                            src={`${API_BASE_URL}/media/products/${item.ProductImage}`}
                                                            alt={item.ProductName}
                                                            width="65"
                                                            height="65"
                                                            style={{ objectFit: "contain" }}
                                                        />
                                                    )}
                                                </td>

                                                <td>{item.ProductName}</td>
                                                <td>{item.Quantity}</td>
                                                <td>₹{formatAmount(item.Price)}</td>
                                                <td>₹{formatAmount(item.Amount)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="text-center">No order details found</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="row mt-4">
                            <div className="col-xl-7">
                                <p className="ms-3">Thank you for shopping with Apple Store.</p>
                                <p>Payment Mode: <b>{payment?.PaymentMode || "N/A"}</b></p>
                            </div>

                            <div className="col-xl-5">
                                <ul className="list-unstyled">
                                    <li className="mb-2">
                                        <span className="me-4">Subtotal</span>
                                        ₹{formatAmount(subtotal)}
                                    </li>

                                    <li className="mb-2">
                                        <span className="me-4">SGST (9%)</span>
                                        ₹{formatAmount(sgst)}
                                    </li>

                                    <li className="mb-2">
                                        <span className="me-4">CGST (9%)</span>
                                        ₹{formatAmount(cgst)}
                                    </li>

                                    <hr />

                                    <li className="fw-bold">
                                        <span className="me-3">Total Amount</span>
                                        <span style={{ fontSize: "20px" }}>₹{formatAmount(total)}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <hr />

                        <div className="row align-items-center">
                            <div className="col-xl-8">
                                <p>Thank you for your purchase!</p>
                            </div>

                            <div className="col-xl-4 text-end">
                                <p style={{ fontSize: "18px" }}>Authorised Signatory</p>
                            </div>
                        </div>

                        <div className="text-center mt-4">
                            <button className="btn btn-primary" onClick={() => window.print()}>
                                <i className="fas fa-print"></i> Print Invoice
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style>
                {`
                    @page {
                        size: A4;
                        margin: 0;
                    }
                    @media print {
                        body {
                            margin: 0;
                            background: white;
                        }
                        body * {
                            visibility: hidden;
                        }
                        .card, .card * {
                            visibility: visible;
                        }
                        .card {
                            position: absolute;
                            left: 0;
                            top: 0;
                            width: 210mm !important;
                            min-height: 297mm !important;
                            margin: 0 !important;
                            border: 2px solid black !important;
                            box-shadow: none !important;
                        }
                        button {
                            display: none !important;
                        }
                    }
                `}
            </style>
        </div>
    )
}

export default Invoice
