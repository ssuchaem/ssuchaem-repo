import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export const AnimatedSection = ({ children }: { children: React.ReactNode }) => {
    const controls = useAnimation();
    const [ref, inView] = useInView({ threshold: 0.3 });

    useEffect(() => {
        if (inView) {
        controls.start({
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        });
        } else {
        controls.start({
            opacity: 0,
            y: 0,
            transition: { duration: 0.5, ease: "easeIn" },
        });
        }
    }, [inView]);

    return (
        <motion.section
            ref={ref}
            animate={controls}
            initial={{ opacity: 0, y: 50 }}
            style={{
                height: "100vh",
                scrollSnapAlign: "start",
                scrollSnapStop: "always",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,
            }}
        >
        {children}
        </motion.section>
    );
};
