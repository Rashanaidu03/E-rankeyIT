import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    Box,
    Button,
    Menu,
    MenuItem,
    Fade,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useNavigate } from "react-router-dom";

import logo from "../images/erankey_logo.png";

export default function Navbar() {
    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    const open = Boolean(anchorEl);

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = (path) => {
        setAnchorEl(null);
        if (path) navigate(path);
    };

    const navHoverStyle = {
        borderRadius: 2,
        px: 2,
        transition: "all 0.3s ease",
        "&:hover": {
            backgroundColor: "rgb(231, 18, 10)",
            color: "#fff",
        },
    };

    const navItems = [
        { label: "Home", path: "/" },
        { label: "About Us", path: "/about" },
        { label: "Products", path: "/products" },
    ];

    return (
        <AppBar position="sticky" elevation={1} sx={{ backgroundColor: "#fff", color: "#000" }}>
            <Toolbar sx={{ justifyContent: "space-between" }}>
                {/* Logo */}
                <Box
                    component="img"
                    src={logo}
                    alt="Logo"
                    sx={{ height: 45, cursor: "pointer" }}
                    onClick={() => navigate("/")}
                />

                {/* Desktop Menu */}
                <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2, alignItems: "center" }}>
                    {navItems.map((item) => (
                        <Button
                            key={item.label}
                            onClick={() => navigate(item.path)}
                            sx={navHoverStyle}
                        >
                            {item.label}
                        </Button>
                    ))}

                    {/* Services Dropdown */}
                    <Button
                        onMouseEnter={handleOpen}
                        endIcon={<KeyboardArrowDownIcon />}
                        sx={navHoverStyle}
                    >
                        Services
                    </Button>

                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={() => handleClose()}
                        TransitionComponent={Fade}
                        MenuListProps={{
                            onMouseLeave: () => handleClose(),
                        }}
                    >
                        {[
                            { label: "Software & Mobile App Development", path: "/services/software" },
                            { label: "IT Consulting", path: "/services/consulting" },
                            { label: "Digital Marketing", path: "/services/marketing" },
                            { label: "Accounting & Bookkeeping", path: "/services/accounting" },
                            { label: "Web Development", path: "/services/web" },
                            { label: "Staffing & Recruitment", path: "/services/staffing" },
                        ].map((item) => (
                            <MenuItem
                                key={item.label}
                                onClick={() => handleClose(item.path)}
                                sx={{
                                    "&:hover": {
                                        backgroundColor: "rgb(231, 18, 10)",
                                        color: "#fff",
                                    },
                                }}
                            >
                                {item.label}
                            </MenuItem>
                        ))}
                    </Menu>

                    {/* Contact Us Animation */}
                    <Button
                        variant="contained"
                        onClick={() => navigate("/contactform")}
                        sx={{
                            borderRadius: 5,
                            px: 3,
                            textTransform: "none",
                            backgroundColor: "black",
                            animation: "pulse 2s infinite",
                            "@keyframes pulse": {
                                "0%": { boxShadow: "0 0 0 0 rgba(255,152,0,0.7)" },
                                "70%": { boxShadow: "0 0 0 10px rgba(255,152,0,0)" },
                                "100%": { boxShadow: "0 0 0 0 rgba(255,152,0,0)" },
                            },
                            "&:hover": {
                                transform: "scale(1.08)",
                                backgroundColor: "rgb(231, 18, 10)",
                            },
                        }}
                    >
                        Contact Us
                    </Button>
                </Box>

                {/* Mobile Menu Icon */}
                <IconButton
                    sx={{ display: { xs: "block", md: "none" } }}
                    onClick={() => setMobileOpen(true)}
                >
                    <MenuIcon />
                </IconButton>
            </Toolbar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
            >
                <List sx={{ width: 250 }}>
                    {[...navItems, { label: "Services", path: "/services" }, { label: "Contact Us", path: "/contactform" }].map((item) => (
                        <ListItem
                            button
                            key={item.label}
                            onClick={() => {
                                navigate(item.path);
                                setMobileOpen(false);
                            }}
                        >
                            <ListItemText primary={item.label} />
                        </ListItem>
                    ))}
                </List>
            </Drawer>
        </AppBar>
    );
}
