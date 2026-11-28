import api from "./axios";

// Attach JWT token to every outgoing request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("impactiq_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth Endpoints
export const loginUser = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
};

export const signupUser = async (payload) => {
    const response = await api.post("/auth/signup", payload);
    return response.data;
};

export const getUserProfile = async () => {
    const response = await api.get("/auth/profile");
    return response.data;
};

export const updateUserProfile = async (payload) => {
    const response = await api.put("/auth/profile", payload);
    return response.data;
};

// Repository Endpoints
export const analyzeRepository = async (repositoryUrl) => {
    const response = await api.post("/repository/analyze", {
        repositoryUrl,
    });
    return response.data;
};

export const getProjectSummary = async () => {
    const response = await api.get("/repository/summary");
    return response.data;
};

export const getClasses = async () => {
    const response = await api.get("/repository/classes");
    return response.data;
};

export const getClassReport = async (className) => {
    const response = await api.get(
        `/repository/classes/${encodeURIComponent(className)}`
    );
    return response.data;
};

export const getProjectDependencies = async () => {
    const response = await api.get("/repository/dependencies");
    return response.data;
};

export const getProjectHotspots = async () => {
    const response = await api.get("/repository/hotspots");
    return response.data;
};

export const generateClassAiReview = async (className) => {
    const response = await api.post(
        `/repository/classes/${encodeURIComponent(className)}/ai-review`
    );
    return response.data;
};