import { productText } from "../../config/product";

export const dynamic = "force-static";
export function GET() {
    return new Response(productText(true), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
