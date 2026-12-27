import type {MetadataRoute} from "next";
import {academyTracks,academyCourseSlug} from "@/lib/academy";
const base="https://vorqara.com";
export default function sitemap():MetadataRoute.Sitemap{
 const routes=["","/products","/products/flock","/products/entry","/products/keybox","/products/forge","/products/beacon","/products/spark","/ecosystem","/solutions","/enterprise","/pricing","/partners","/msp","/academy",...academyTracks.flatMap(t=>[`/academy/${t.slug}`,...t.courses.map(c=>`/academy/${t.slug}/${academyCourseSlug(c.title)}`]) ),"/resources","/about","/careers","/security","/contact","/privacy","/terms","/cookies"];
 return routes.map(route=>({url:`${base}${route}`,changeFrequency:route==="/resources"?"weekly":"monthly",priority:route===""?1:route.startsWith("/products")||route.startsWith("/academy")?0.9:route==="/careers"?0.65:0.7}));
}
