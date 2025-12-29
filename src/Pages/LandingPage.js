import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";

import img1 from "../images/pexels-googledeepmind-17485657.jpg";
import img2 from "../images/pexels-ron-lach-9783353.jpg";
import img3 from "../images/pexels-tara-winstead-8386440.jpg";

const images = [img1, img2, img3];

export default function LandingPage() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Box
            sx={{
                width: "100%",
                height: { xs: "55vh", md: "65vh" },
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#f5f5f5",
            }}
        >
            {images.map((img, i) => (
                <Box
                    key={i}
                    component="img"
                    src={img}
                    alt={`slide-${i}`}
                    sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: i === index ? 1 : 0,
                        transition: "opacity 1.2s ease-in-out",
                    }}
                />
            ))}
        </Box>
    );
}
