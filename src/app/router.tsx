import {createBrowserRouter} from "react-router";
import App from '@/app/data/App'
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
                // {
                //     path: 'schedule',
                //     Component: Schedule
                // }
            ]
        }
    ]
)
export { router }