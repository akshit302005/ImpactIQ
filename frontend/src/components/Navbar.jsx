
import { AppBar, Toolbar, Typography, Box, Avatar } from "@mui/material";

function Navbar() {
    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                ml: "250px",
                width: "calc(100% - 250px)",
                bgcolor: "#0b1120",
                borderBottom: "1px solid #1e293b",
            }}
        >
            <Toolbar sx={{ justifyContent: "space-between" }}>
                <Typography variant="h6" fontWeight="medium">
                    Software Quality Dashboard
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                        Static Analysis Engine
                    </Typography>

                    <Avatar sx={{ bgcolor: "primary.main", width: 34, height: 34 }}>
                        IQ
                    </Avatar>
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;
