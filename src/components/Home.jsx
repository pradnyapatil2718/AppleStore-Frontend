
import { Link } from "react-router-dom"

function Home() {

    return (
        <>
            <div>
                 <nav className="navbar navbar-expand-lg border-bottom">
                <div className="container">

                    <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
                        <img
                            src="https://cdn.simpleicons.org/apple/000000"
                            width="30"
                            height="30"
                            alt="Apple Logo"
                        />
                        <span className="fw-semibold">Apple Store</span>
                    </Link>


                        <div className="navbar-nav ms-auto">
                            <Link to="/admin" className="nav-link text-black">
                                Admin Login
                            </Link>

                            <Link to="/login" className="nav-link text-black">
                                Customer Login
                            </Link>
                            <Link to="/searchAll" className="nav-link text-black">
                                Searchall
                            </Link>
                        </div>

                    </div>
                </nav>

                <div className="container-fluid p-0">
                     <img
                         src="/allp.png"
       className="w-100 d-block"
        style={{
            height: "calc(100vh - 56px)",
            objectFit: "cover",
            objectPosition: "center"
        }}  
    />
                </div>

            </div>
        </>
    )
}

export default Home
