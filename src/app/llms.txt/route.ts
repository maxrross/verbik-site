import { productText } from "../../config/product";

export const dynamic = "force-static";
export function GET() {
    return new Response(productText(false), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
