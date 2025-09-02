import './App.css';
import { motion } from 'framer-motion';

function App() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const slideFromTop = {
        hidden: {
            opacity: 0,
            y: -30
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6
            }
        }
    };

    const slideFromBottom = {
        hidden: {
            opacity: 0,
            y: 30
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6
            }
        }
    };

    return (
        <div className="app">
            <main className="main">
                <div className="container">
                    <motion.div className="content-wrapper" variants={containerVariants} initial="hidden" animate="visible">
                        <div className="left-content">
                            <div className="header-text">
                                <motion.p className="portfolio-label" variants={slideFromTop}>
                                    JOURNAL
                                </motion.p>
                                <motion.h1 className="name" variants={slideFromTop}>
                                    Building The
                                    <br />
                                    Pillow Forts
                                </motion.h1>
                                <motion.p className="role" variants={slideFromTop}>
                                    AND TEARING THEM DOWN JUST BECAUSE YOU CAN
                                </motion.p>
                                <motion.button
                                    className="email-btn"
                                    variants={slideFromBottom}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    ORDER NOW
                                </motion.button>
                            </div>
                        </div>

                        <div className="right-content">
                            <motion.div className="hero-image-container" variants={slideFromBottom}>
                                <motion.img
                                    src="/hero.jpg"
                                    alt="Design portfolio showcase"
                                    className="hero-image"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}

export default App;
