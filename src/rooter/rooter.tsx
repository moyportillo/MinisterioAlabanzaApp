import Root from '@/root';
import {createHashRouter, Navigate} from "react-router-dom";

export const router = createHashRouter([
    {
        path: '/',
        element: <Root />, // Tu layout
        children: [
            { index: true, element: <Navigate to="home" /> }, // Redirección al home
            { path: '*', element: <Navigate to="home" /> }, // catch-all
        ],
    },
]);