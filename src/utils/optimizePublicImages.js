const aliases = new Map([
  ["/src/assets/experinciaFondo.jpg", "experinciaFondo.webp"],
  ["/src/assets/imgProy/exploreNeon1.png", "exploreNeon1.webp"],
  ["/src/assets/imgProy/exploreNeon2.png", "exploreNeon2.webp"],
  ["/src/assets/imgProy/SOFTWARE THE CRATION.png", "SOFTWARE-THE-CRATION.webp"],
  ["/src/assets/images/perfil.jpeg", "perfil.webp"],
  ["/assets/experinciaFondo-Bam6RKes.jpg", "experinciaFondo.webp"],
  ["/assets/exploreNeon1-DT_ilCYE.png", "exploreNeon1.webp"],
  ["/assets/exploreNeon2-BFpDm3zk.png", "exploreNeon2.webp"],
  ["/assets/SOFTWARE THE CRATION-rqTEjQZF.png", "SOFTWARE-THE-CRATION.webp"],
  ["/assets/perfil-DxMIU-R2.jpeg", "perfil.webp"],
]);
export function optimizePublicImages(value) {
  if (typeof value === "string") {
    const match = aliases.get(value.replaceAll("%20", " "));
    return match ? `/optimized/${match}` : value;
  }
  if (Array.isArray(value)) return value.map(optimizePublicImages);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, optimizePublicImages(item)]));
  return value;
}
