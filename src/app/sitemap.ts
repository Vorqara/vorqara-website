import type {MetadataRoute} from "next";
import {academyTracks,academyCourseSlug} from "@/lib/academy";
const base="https://vorqara.com";
export default function sitemap():MetadataRoute.Sitemap{
 const academyRoutes=academyTracks.flatMap((track)=>{
  const courseRoutes=track.courses.map((course)=>`/academy/${track.slug}/${academyCourseSlug(course.title)}`);
  return [`/academy/${track.slug}`,...courseRoutes];
 });
 const routes=["","/products","/products/flock","/products/entry","/products/keybox","/products/forge","/products/beacon","/products/spark","/ecosystem","/solutions","/enterprise","/pricing","/partners","/msp","/academy",...academyRoutes,"/resources","/about","/careers","/security","/trust-centre","/contact","/privacy","/terms","/cookies"];
 return routes.map(route=>({url:`${base}${route}`,changeFrequency:route==="/resources"?"weekly":"monthly",priority:route===""?1:route.startsWith("/products")||route.startsWith("/academy")?0.9:route==="/careers"?0.65:0.7}));
}
