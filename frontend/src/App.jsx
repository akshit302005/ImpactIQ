
import { Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import RepositoryAnalysis from "./pages/RepositoryAnalysis";

function App() {
    return (
        <Routes>
            <Route element={<DashboardLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/repository" element={<RepositoryAnalysis />} />
            </Route>
        </Routes>
    );
}

export default App;
