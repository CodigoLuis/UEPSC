import React from 'react';
import RoutesContext from './routesContext';

const RoutesState = props => {

    const menuUserAdmin = [

        {
            "title": "Inicio",
            "route": "home",
            "fullPath": "/admin/home",
            "icon": "/home_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 1,
        },
        {
            "title": "Proyecto ST",
            "route": "st/proyecto",
            "fullPath": "/admin/st/proyecto",
            "icon": "/engineering_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 2,
            "subMenu": [
                {
                    "title": "Crear grupo",
                    "route": "st/create_group",
                    "fullPath": "/admin/st/create_group",
                    "icon": "/group_add_FILL0_wght400_GRAD0_opsz48.svg",
                },
                {
                    "title": "Grupos",
                    "route": "st/groups",
                    "fullPath": "/admin/st/groups",
                    "icon": "/groups_FILL0_wght400_GRAD0_opsz48.svg",
                },
                {
                    "title": "Estado de proyectos",
                    "route": "st/status_project",
                    "fullPath": "/admin/st/status_project",
                    "icon": "/clinical_notes_FILL0_wght400_GRAD0_opsz48.svg",
                },
                {
                    "title": "Proyectos ST",
                    "route": "st/proyecto",
                    "fullPath": "/admin/st/proyecto",
                    "icon": "/description_FILL0_wght400_GRAD0_opsz48.svg",
                },
                // {
                //     "title": "Registrar proyecto",
                //     "route": "st/register_project",
                //     "fullPath": "/admin/st/register_project",
                // },
                // {
                //     "title": "Avance",
                //     "route": "st/advance",
                //     "fullPath": "/admin/st/advance",
                // },
                // {
                //     "title": "Defensa",
                //     "route": "st/defending",
                //     "fullPath": "/admin/st/defending",
                // },
                {
                    "title": "Incluir proyecto",
                    "route": "st/register_entire_project",
                    "fullPath": "/admin/st/register_entire_project",
                    "icon": "/post_add_FILL0_wght400_GRAD0_opsz48.svg",
                }
            ]
        },
        {
            "title": "Proyecto SC",
            "route": "sc/groups",
            "fullPath": "/admin/sc/groups",
            "icon": "/diversity_3_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 3,
            "subMenu": [
                // {
                //     "title": "Estado de proyectos",
                //     "route": "sc/status_project",
                //     "fullPath": "/admin/sc/status_project",
                // },
                {
                    "title": "Crear grupo",
                    "route": "sc/create_group",
                    "fullPath": "/admin/sc/create_group",
                    "icon": "/group_add_FILL0_wght400_GRAD0_opsz48.svg",
                },
                {
                    "title": "Grupos",
                    "route": "sc/groups",
                    "fullPath": "/admin/sc/groups",
                    "icon": "/groups_FILL0_wght400_GRAD0_opsz48.svg",
                },
                {
                    "title": "Proyectos SC",
                    "route": "sc/proyecto",
                    "fullPath": "/admin/sc/proyecto",
                    "icon": "/text_snippet_FILL0_wght400_GRAD0_opsz48.svg",
                },
                // {
                //     "title": "Registrar proyecto",
                //     "route": "sc/register_project",
                //     "fullPath": "/admin/sc/register_project",
                // },
                // {
                //     "title": "Ultimar proyecto",
                //     "route": "sc/ultimar",
                //     "fullPath": "/admin/sc/ultimar",
                // },
                {
                    "title": "Convalidación",
                    "route": "sc/recognition",
                    "fullPath": "/admin/sc/recognition",
                    "icon": "/post_add_FILL0_wght400_GRAD0_opsz48.svg",
                }
            ]
        },
        {
            "title": "Reportes",
            "route": "reports/reports_st",
            "fullPath": "/admin/reports/reports_st",
            "icon": "/archive_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 4,
            "subMenu": [
                {
                    "title": "ST",
                    "route": "reports/reports_st",
                    "fullPath": "/admin/reports/reports_st",
                    "icon": "/print_FILL0_wght400_GRAD0_opsz48.svg",
                },
                {
                    "title": "SC",
                    "route": "reports/reports_sc",
                    "fullPath": "/admin/reports/reports_sc",
                    "icon": "/print_FILL0_wght400_GRAD0_opsz48.svg",
                },
            ]
        },
        // {
        //     "title": "Cerrar",
        //     "route": "/",
        //     "fullPath": "/",
        //     "icon": "/salir.png",
        //     "id": 5
        // },

    ];

    const menuUserAdminST = [

        {
            "title": "Inicio",
            "route": "home",
            "fullPath": "/admin_st/home",
            "icon": "/home_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 1,
        },
        {
            "title": "Crear grupo",
            "route": "/create_group",
            "fullPath": "/admin_st/create_group",
            "icon": "/group_add_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 2,
        },
        {
            "title": "Grupos",
            "route": "/groups",
            "fullPath": "/admin_st/groups",
            "icon": "/groups_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 3,
        },
        {
            "title": "Estado de proyectos",
            "route": "/status_project",
            "fullPath": "/admin_st/status_project",
            "icon": "/clinical_notes_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 4,
        },
        {
            "title": "Proyecto ST",
            "route": "/proyecto_st",
            "fullPath": "/admin_st/proyecto_st",
            "icon": "/description_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 5,
        },
        {
            "title": "Proyecto SC",
            "route": "/proyecto_sc",
            "fullPath": "/admin_st/proyecto_sc",
            "icon": "/text_snippet_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 6,
        },
        // { 
        //     "title": "Registrar proyecto",
        //     "route": "/register_project",
        //     "fullPath": "/admin_st/register_project",
        //     "icon": "/proyecto-ST.png",
        //     "id": 6,
        // },
        // {
        //     "title": "Avance",
        //     "route": "/advance",
        //     "fullPath": "/admin_st/advance",
        //     "icon": "/proyecto-ST.png",
        //     "id": 7,
        // },
        // {
        //     "title": "Defensa",
        //     "route": "/defending",
        //     "fullPath": "/admin_st/defending",
        //     "icon": "/proyecto-ST.png",
        //     "id": 8,
        // },
        {
            "title": "Incluir proyecto",
            "route": "/register_entire_project",
            "fullPath": "/admin_st/register_entire_project",
            "icon": "/post_add_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 9,
        },
        {
            "title": "Reportes ST",
            "route": "reports_st",
            "fullPath": "/admin_st/reports_st",
            "icon": "/print_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 10
        },

    ];

    const menuUserAdminSC = [

        {
            "title": "Inicio",
            "route": "/home",
            "fullPath": "/admin_sc/home",
            "icon": "/home_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 1,
        },
        // {
        //     "title": "Estado de proyectos",
        //     "route": "/status_project",
        //     "fullPath": "/admin_sc/status_project",
        //     "icon": "/proyecto-SC.png",
        //     "id": 2,
        // },
        {
            "title": "Crear grupo",
            "route": "/create_group",
            "fullPath": "/admin_sc/create_group",
            "icon": "/group_add_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 5,
        },
        {
            "title": "Grupos",
            "route": "/groups",
            "fullPath": "/admin_sc/groups",
            "icon": "/groups_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 4,
        },
        {
            "title": "Proyectos SC",
            "route": "/proyecto_sc",
            "fullPath": "/admin_sc/proyecto_sc",
            "icon": "/text_snippet_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 3,
        },
        {
            "title": "Proyectos ST",
            "route": "/proyecto_st",
            "fullPath": "/admin_sc/proyecto_st",
            "icon": "/description_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 4,
        },
        // {
        //     "title": "Registrar proyecto",
        //     "route": "/register_project",
        //     "fullPath": "/admin_sc/register_project",
        //     "icon": "/proyecto-SC.png",
        //     "id": 6,
        // },
        // {
        //     "title": "Ultimar proyecto",
        //     "route": "/ultimar",
        //     "fullPath": "/admin_sc/ultimar",
        //     "icon": "/proyecto-SC.png",
        //     "id": 7,
        // },
        {
            "title": "Convalidación",
            "route": "/recognition",
            "fullPath": "/admin_sc/recognition",
            "icon": "/post_add_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 8,
        },
        {
            "title": "Reportes SC",
            "route": "/reports_sc",
            "fullPath": "/admin_sc/reports_sc",
            "icon": "/print_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 9
        },

    ];

    const menuUserTeacherST = [

        {
            "title": "Inicio",
            "route": "home",
            "fullPath": "/teacher_st/home",
            "icon": "/home_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 1,
        },
        {
            "title": "Crear grupo",
            "route": "/create_group",
            "fullPath": "/teacher_st/create_group",
            "icon": "/group_add_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 5,
        },
        {
            "title": "Grupos",
            "route": "/groups",
            "fullPath": "/teacher_st/groups",
            "icon": "/groups_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 4,
        },
        {
            "title": "Proyecto ST",
            "route": "/proyecto_st",
            "fullPath": "/teacher_st/proyecto_st",
            "icon": "/description_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 2,
        },
        {
            "title": "Proyecto SC",
            "route": "/proyecto_sc",
            "fullPath": "/teacher_st/proyecto_sc",
            "icon": "/text_snippet_FILL0_wght400_GRAD0_opsz48.svg",
            "id": 2,
        },
        // { 
        //     "title": "Estado de proyectos",
        //     "route": "/status_project",
        //     "fullPath": "/teacher_st/status_project",
        //     "icon": "/proyecto-ST.png",
        //     "id": 3,
        // },
        // {
        //     "title": "Registrar proyecto",
        //     "route": "/register_project",
        //     "fullPath": "/teacher_st/register_project",
        //     "icon": "/proyecto-ST.png",
        //     "id": 6,
        // },
        // {
        //     "title": "Avance",
        //     "route": "/advance",
        //     "fullPath": "/teacher_st/advance",
        //     "icon": "/proyecto-ST.png",
        //     "id": 7,
        // },
        // {
        //     "title": "Defensa",
        //     "route": "/defending",
        //     "fullPath": "/teacher_st/defending",
        //     "icon": "/proyecto-ST.png",
        //     "id": 8,
        // },
        // {
        //     "title": "Incluir proyecto",
        //     "route": "/register_entire_project",
        //     "fullPath": "/teacher_st/register_entire_project",
        //     "icon": "/proyecto-ST.png",
        //     "id": 9,
        // },
        // {
        //     "title": "Cerrar",
        //     "route": "/",
        //     "fullPath": "/",
        //     "icon": "/salir.png",
        //     "id": 10
        // },

    ];

    return (
        <RoutesContext.Provider
            value={{
                menuUserAdmin: menuUserAdmin,
                menuUserAdminST: menuUserAdminST,
                menuUserAdminSC: menuUserAdminSC,
                menuUserTeacherST: menuUserTeacherST,

            }}
        >{props.children}

        </RoutesContext.Provider>
    )
}
export default RoutesState;