
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout() {
    return (
        <Box>
            <Sidebar />
            <Navbar />

            <Box
                component="main"
                sx={{
                    ml: "250px",
                    mt: "64px",
                    p: 3,
                    minHeight: "calc(100vh - 64px)",
                    bgcolor: "background.default",
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
}

export default DashboardLayout;
