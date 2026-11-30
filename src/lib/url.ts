// Gør en intern sti ("/kontakt", "/img/hero.jpg") rigtig, uanset om sitet ligger i roden
// eller i en undermappe (som på GitHub Pages). Undermappen sættes som `base` i astro.config.mjs.
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;
