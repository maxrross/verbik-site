import type { MetadataRoute } from "next";
import { studio } from "../config/studio";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Verbik",
        short_name: "Verbik",
        description: "Hebrew dictionary, verb tables, and practice. Also includes Spanish, Russian, Italian, French, and European Portuguese.",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#5A00F5",
        icons: [
            {
                src: "/app-icons/verbik.png",
                sizes: "1024x1024",
                type: "image/png",
            },
        ],
    };
}
