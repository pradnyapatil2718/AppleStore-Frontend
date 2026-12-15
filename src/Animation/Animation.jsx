import { motion } from "motion/react";
import "./Animation.css"; // Import the CSS file for styling
function Animation() {

    return (
        <div className="animation-container">

            <motion.h1
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                Welcome to Apple Store
            </motion.h1>

            <motion.img
                src="/allp.png"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5 }}
            />

        </div>
    );
}

export default Animation;