// Rutas base por rol para las pantallas compartidas entre roles.
// admin: administrador general (ve ST y SC); admin_st / admin_sc: responsables de área;
// docente_st: docente de Proyecto Socio-Tecnológico.
const BASES = {
  admin: { st: "/admin/st", sc: "/admin/sc" },
  admin_st: { st: "/admin_st" },
  admin_sc: { sc: "/admin_sc" },
  docente_st: { st: "/teacher_st" },
};

/**
 * Devuelve el prefijo de ruta que corresponde al rol en el área indicada.
 * @param {string} rol admin | admin_st | admin_sc | docente_st
 * @param {"st"|"sc"} area
 * @returns {string}
 */
export const baseDeRol = (rol, area) => {
  const porRol = BASES[rol] || BASES.admin;
  return porRol[area] || BASES.admin[area];
};
