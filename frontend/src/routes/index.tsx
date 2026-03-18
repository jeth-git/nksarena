import {createBrowserRouter} from "react-router-dom"
import App from "../App"
import Home from "../pages/home"
import AboutUs from "../pages/about-us"
import ImageGallery from "../pages/image-gallery"
import VideoGallery from "../pages/video-gallery"
import BlogsTips from "../pages/blog-tips"
import Contact from "../pages/contact"
import NkEvent from "../pages/nk-events"

export const router = createBrowserRouter([
    {
        
        path: "/",
        Component: App,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/about-us',
                Component: AboutUs
            },
            {
                path: "/image-gallery",
                Component: ImageGallery
            },
            {
                path: "/video-gallery",
                Component: VideoGallery
            },
            {
                path: "/blog-tips",
                Component: BlogsTips
            },
            {
                path: "/contact",
                Component: Contact
            },
            {
                path: "/nk's-event-service",
                Component: NkEvent
            }
        ]
    }
])