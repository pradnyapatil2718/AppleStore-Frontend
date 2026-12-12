
import { Outlet } from "react-router-dom"
import Menu from "./Menu"

function Dashboard() {
    return (
        <div className="admin-layout">
            <Menu />

            <main className="admin-main">
                <header className="admin-navbar">
                    <div>
                        <h5 className="mb-1">Dashboard Overview</h5>
                        <small className="text-muted">
                            Welcome back, Admin!
                        </small>
                    </div>

                    <div className="admin-profile">
                        <i className="bi bi-bell"></i>
                        <div className="admin-avatar">A</div>
                        <span>Admin</span>
                    </div>
                </header>

                <div className="admin-content">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default Dashboard
