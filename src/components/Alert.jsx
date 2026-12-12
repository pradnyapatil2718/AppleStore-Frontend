import { Modal, Button } from "react-bootstrap"

function Alert({ show, handleClose, title, message, type }) {

    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            backdrop="static"
            keyboard={false}
        >
            <Modal.Body className="text-center p-4">

                {type === "success" && (
                    <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "65px" }}></i>
                )}

                {type === "danger" && (
                    <i className="bi bi-x-circle-fill text-danger" style={{ fontSize: "65px" }}></i>
                )}

                {type === "warning" && (
                    <i className="bi bi-exclamation-triangle-fill text-warning" style={{ fontSize: "65px" }}></i>
                )}

                <h4 className="fw-bold mt-3">{title}</h4>

                <p className="text-secondary mb-4">
                    {message}
                </p>

                <Button
                    variant={type === "success" ? "success" : type === "warning" ? "warning" : "danger"}
                    className="px-5 rounded-pill"
                    onClick={handleClose}
                >
                    OK
                </Button>

            </Modal.Body>
        </Modal>
    )
}

export default Alert