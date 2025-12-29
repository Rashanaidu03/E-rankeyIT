import React from "react";
import { Box, Typography, Container } from "@mui/material";

const Welcome = () => {
    return (
        <Box
            sx={{
                py: { xs: 6, md: 8 },
                color: "#fff",
                background:
                    "linear-gradient(135deg, #070707 0%, #b31217 100%)",
                mt: 4,
            }}
        >
            <Container maxWidth="md">
                <Typography
                    component="h1"
                    fontWeight={800}
                    textAlign="center"
                    sx={{
                        fontSize: { xs: "1.8rem", md: "2.4rem" },
                        mb: 3,
                    }}
                >
                    Welcome to{" "}
                    <Box component="span" sx={{ color: "#ffccbc" }}>
                        eranKEY IT Services
                    </Box>
                </Typography>

                <Typography
                    sx={{
                        fontSize: "1rem",
                        lineHeight: 1.8,
                        mb: 2,
                        color: "#f5f5f5",
                    }}
                >
                    <strong>eranKEY IT Services (e-KEY IT)</strong> is a software
                    development company with niche expertise in the latest
                    technologies and a strong focus on client satisfaction.
                </Typography>

                <Typography
                    sx={{
                        fontSize: "1rem",
                        lineHeight: 1.8,
                        mb: 2,
                        color: "#f5f5f5",
                    }}
                >
                    We help companies achieve their goals through industry-specific
                    software solutions. We are uncompromised in our strategies
                    and quality when it comes to delivering the best value
                    products and applications that not only meet but exceed
                    our customers’ expectations.
                </Typography>

                <Typography
                    sx={{
                        fontSize: "1rem",
                        lineHeight: 1.8,
                        color: "#f5f5f5",
                    }}
                >
                    With a nationwide reach of highly trained and talented
                    professionals, we dynamically adapt to any situation for
                    effective problem-solving and solution crafting at an
                    affordable cost.
                </Typography>
            </Container>
        </Box>
    );
};

export default Welcome;
