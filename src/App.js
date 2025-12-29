import { Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Bars/Navbar";
import LandingPage from "./Pages/LandingPage";
import Welcome from "./Pages/Welcome";
import CoursesOffered from "./Pages/CoursesOffered";
import Contactform from "./Pages/Contactform";
import AboutUs from "./Pages/AboutUs";
import Footer from "./Pages/Footer";
import ScrollToTop from "./Pages/ScrollToTop";
import HeroSection from "./Pages/HeroSection";
import CuttingEdgeSolutions from "./Pages/CuttingEdgeSolutions";
import Products from "./Pages/Products";
import Industries from "./Pages/Industries";

function App() {
  return (
    <Box>
      <ScrollToTop />
      <Navbar />
      {/* <Industries/> */}

      {/* Page Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <LandingPage />
              <HeroSection />
              <CuttingEdgeSolutions />
              <Welcome />
              <CoursesOffered />
            </>
          }
        />

        <Route path="/service" element={<Welcome />} />
        <Route path="/contactform" element={<Contactform />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/products" element={<Products />} />
      </Routes>

      {/* Persistent Footer */}
      <Footer />
    </Box>
  );
}

export default App;






<Box>
  {/* <Welcome />
        <CoursesOffered /> */}
  {/* <Contactform /> */}
  {/* <Industries /> */}
  {/* <LandingPage /> */}
  {/* <Sample /> */}
</Box>






// function App() {
//   const theme = createTheme({
//     palette: {
//       success: {
//         main: "#4BCE97",
//         background: "#EDFAF5",
//       },
//       primary: {
//         main: "#7e60bf",
//         background: "#F7F8FA",
//         border: "#C3C3C3"
//       },


//       secondary: {
//         main: "#BCBCBC",
//         // sidemenutext: "#BFBFBF",
//         sidemenutext: "#000000",
//         background: "#FFFFFF",
//         textColor: "#C3C3C3"
//       },

//       error: {
//         main: "#FF0000",
//       },
//       default: {
//         main: "#445371",
//         background: "#44537126",
//       },
//     },
//     typography: {
//       fontFamily: ["sans-serif"].join(","),
//       fontSize: 14,
//       fontWeightBold: 500,
//       h1: {
//         fontFamily: "sans-serif",
//         fontWeight: 300,
//         fontSize: "80px",
//       },
//       h2: {
//         fontFamily: "sans-serif",
//         fontWeight: 300,
//         fontSize: "48px",
//       },
//       h3: {
//         fontFamily: "sans-serif",
//         fontWeight: 500,
//         fontSize: "22px",
//       },
//       h4: {
//         fontFamily: "sans-serif",
//         fontWeight: 400,
//         fontSize: "20px",
//         lineHeight: "23.12px",
//         letterSpacing: "0.00735em",
//       },
//       h5: {
//         fontFamily: "sans-serif",
//         fontWeight: 500,
//         fontSize: "18px",
//         lineHeight: "26.67px",
//       },
//       h6: {
//         fontFamily: "sans-serif",
//         fontWeight: 500,
//         fontSize: "16px",
//         lineHeight: "25.6px",
//       },
//       tableheading: {
//         fontFamily: "sans-serif",
//         fontWeight: 500,
//         fontSize: "14px",
//         lineHeight: "25.6px",
//       },
//       body1: {
//         fontFamily: "sans-serif",
//         fontWeight: 400,
//         fontSize: "14px",
//         lineHeight: 1.5,
//         letterSpacing: "0.00938em",
//       },
//       body2: {
//         fontFamily: "sans-serif",
//         fontWeight: 400,
//         fontSize: "12px",
//         lineHeight: "20px",
//         letterSpacing: "0.01071em",
//         color: "#000000",
//       },


//       button: {
//         fontFamily: "sans-serif",
//         fontWeight: 400,
//         fontSize: "14px",
//         lineHeight: "24.5px",
//         letterSpacing: "0.02857em",
//         textTransform: "none",
//       },
//       caption: {
//         fontFamily: "sans-serif",
//         fontWeight: 400,
//         fontSize: "12px",
//         lineHeight: "19.92px",
//         letterSpacing: "0.03333em",
//       },
//       overline: {
//         fontFamily: "sans-serif",
//         fontWeight: 400,
//         fontSize: "12px",
//         lineHeight: "21.33px",
//         letterSpacing: "0.08333em",
//         textTransform: "uppercase",
//       },
//     },
//     components: {
//       MuiButton: {
//         styleOverrides: {
//           root: {
//             boxShadow: "none",
//             textTransform: "none",
//           },
//           contained: {
//             boxShadow: "none",
//             "&:hover": {
//               boxShadow: "none",
//             },
//           },
//           outlined: {
//             boxShadow: "none",
//             "&:hover": {
//               boxShadow: "none",
//             },
//           },
//         },
//       },
//       MuiTextField: {
//         styleOverrides: {
//           root: {
//             borderRadius: "8px",
//             "& .MuiOutlinedInput-root": {
//               borderColor: "primary.border",
//               "& fieldset": {
//                 borderColor: "primary.border",
//               },
//               "&:hover fieldset": {
//                 borderColor: "primary.border",
//               },
//               "&.Mui-focused fieldset": {
//                 borderColor: "primary.border",
//               },
//             },
//             "& .MuiInputBase-input": {
//               fontSize: "14px",
//               fontFamily: "sans-serif",
//               color: "primary.main",
//             },
//           },
//         },
//       },
//     },
//   });
//   return (
//     <ThemeProvider theme={theme}>
//       <ToastProvider>
//         <ProtectedRoutes />
//       </ToastProvider>
//     </ThemeProvider >



//   );

// }
