const modules = import.meta.glob("./pages/*.jsx", {
  eager: true,
});

export const prestataires = Object.values(modules)
  .map((module) => module.prestataire)
  .filter(Boolean);
