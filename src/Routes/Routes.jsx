import Dashboard from "../Components/Admin/Dashboard/Dashboard";
import Home from "../Components/User/Home/Home";

export const AdminRoutes = [
    {
        name: 'Dashboard',
        path: '/admin/dashboard',
        component: <Dashboard />
    },

]
export const UserRoutes = [
    {
        name: 'Home',
        path: '/',
        component: <Home />
    },

]