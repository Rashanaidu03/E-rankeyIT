import React from "react";
import { Box, Container, Typography } from "@mui/material";

const AboutUs = () => {
    return (
        <Box
            sx={{
                //  fontFamily: "sans-serif",
                py: { xs: 6, md: 12 },
                background: "linear-gradient(to right, #070707, #e7120a)",
                color: "#fff",
            }}
        >
            <Container maxWidth="md">
                {/* Heading */}
                <Typography
                    variant="h4"
                    fontWeight="bold"
                    gutterBottom
                    textAlign="center"
                    sx={{
                        mb: 5,
                        background: "linear-gradient(90deg, #ff512f, #1522d3ff)", // gradient colors
                        // WebkitBackgroundClip: "text",
                        // WebkitTextFillColor: "transparent",
                        fontFamily: "sans-serif"
                    }}
                >
                    About Us
                </Typography>


                {/* Paragraphs */}
                <Typography
                    variant="body1"
                    paragraph
                    sx={{ color: "#f0f0f0", fontSize: "1.1rem", lineHeight: 1.8 }}
                >
                    Welcome to <strong>eranKEY IT Services Pvt. Ltd.</strong>, a premier offshore services company.
                    With over 10+ years of experience, we provide cost-effective and high-quality offshore solutions to businesses worldwide.
                    Our services are tailored to meet the unique requirements of each client, ensuring they receive the best value for their investment.
                </Typography>

                <Typography
                    variant="body1"
                    paragraph
                    sx={{ color: "#f0f0f0", fontSize: "1.1rem", lineHeight: 1.8 }}
                >
                    At <strong>eranKEY IT Services (KEY IT)</strong>, we specialize in a wide range of offshore services, including US Accounting & Bookkeeping, Staffing & Recruitment, Web & Mobile App Development, Customer Support, Data Entry, Digital Marketing, Software Development, Training, and other back-office services.
                    Our experienced professionals are equipped to handle projects of any complexity or size.
                </Typography>

                <Typography
                    variant="body1"
                    paragraph
                    sx={{ color: "#f0f0f0", fontSize: "1.1rem", lineHeight: 1.8 }}
                >
                    Our commitment to excellence ensures that every project is completed on time, within budget, and to our clients’ satisfaction.
                    We work closely with clients to understand their needs and deliver the most suitable solutions.
                </Typography>

                <Typography
                    variant="body1"
                    paragraph
                    sx={{ color: "#f0f0f0", fontSize: "1.1rem", lineHeight: 1.8 }}
                >
                    If you’re looking for reliable and affordable offshore services, <strong>eranKEY IT Services</strong> is your ideal partner.
                    Contact us today to learn more about how we can help your business grow and succeed.
                </Typography>
            </Container>
        </Box>
    );
};

export default AboutUs;
