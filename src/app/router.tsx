import {createBrowserRouter} from "react-router";
import App from '@/app/App'
import Schedule from '@/app/components/Pages/Schedule'
import Home from "@/app/components/Pages/Home";
const router = createBrowserRouter(
    [
        {
            path: '/',
            Component: App,
            children: [
                {
                    index: true,
                    Component: Home,
                },
                {
                    path: 'schedule',
                    Component: Schedule
                }
            ]
        }
    ]
)
export { router }