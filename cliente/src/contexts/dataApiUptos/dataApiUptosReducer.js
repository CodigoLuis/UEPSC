import moment from 'moment';

export default (state, action) => {

    switch (action.type) {

        case "GET_PERIOD":

            const arrayPeriod = [];
            const year = moment().format('YYYY');
            // const thisYear = moment().format('YYYY-MM-DD');
         

            for (const iterator of action.payload) {

                if ((year === moment(iterator.fec_ini_per_academicopnf).format('YYYY')) || (year === moment(iterator.fec_cul_per_academicopnf).format('YYYY'))) {


                    if (iterator.des_tiporegimen === "TRIMESTRAL") {

                        // const theOption = `${iterator.per_academicopnf} ${iterator.fec_ini_per_academicopnf}`;

                        let element = {
                            id: iterator.cod_per_academico,
                            option: iterator.per_academicopnf,

                            per_academicopnf: iterator.per_academicopnf,
                            fec_ini_per_academicopnf: iterator.fec_ini_per_academicopnf,
                            fec_cul_per_academicopnf: iterator.fec_cul_per_academicopnf,
                            num_per_academicopnf: iterator.num_per_academicopnf,
                            cod_per_academico: iterator.cod_per_academico,
                            cod_sede: iterator.cod_sede,
                            cod_tiporegimen: iterator.cod_tiporegimen,
                            cod_modoperiodo: iterator.cod_modoperiodo,
                            cod_condicion: iterator.cod_condicion,
                            nom_sede: iterator.nom_sede,
                            des_tiporegimen: iterator.des_tiporegimen,
                            des_modoperiodo: iterator.des_modoperiodo,
                        }

                        arrayPeriod.push(element);

                    }

                }

            }

            // console.log("arrayPeriod")
            // console.log(arrayPeriod)
            return {
                ...state,
                periodo: arrayPeriod,
            }

        case "GET_MENTION_PLANS":

            const arrayPlans = [];

            for (const iterator of action.payload) {

                const theOption = `${iterator.codigo} ${iterator.descripcion}`;

                let element = {
                    id: iterator.codigo,
                    option: theOption,
                    cod_regimen: iterator.cod_regimen,
                    codigo: iterator.codigo,
                    descripcion: iterator.descripcion,
                    regimen: iterator.regimen,
                }

                arrayPlans.push(element);
            }

            // console.log("arrayPlans")
            // console.log(arrayPlans)

            return {
                ...state,
                plan: arrayPlans,
            }

        case "GET_PLAN_SUBJECTS":

            const arrayMateria = [];

            for (const iterator of action.payload) {

                if (iterator.cod_materia === "110" || iterator.cod_materia === "115" || iterator.cod_materia === "127" || iterator.cod_materia === "133") {

                    let element = {
                        id: iterator.cod_materia,
                        option: iterator.descripcion_materia,

                        cod_materia: iterator.cod_materia,
                        cod_trayectopnf: iterator.cod_trayectopnf,
                        cod_unidad_principalpnf: iterator.cod_unidad_principalpnf,
                        codigo_unidad_prindipalpnf: iterator.codigo_unidad_prindipalpnf,
                        creditos: iterator.creditos,
                        descripcion_materia: iterator.descripcion_materia,
                        eje: iterator.eje,
                        modulos: iterator.modulos
                    }

                    arrayMateria.push(element);

                }

            }

            // console.log("arrayMateria")
            // console.log(arrayMateria)
            return {
                ...state,
                materia: arrayMateria,
            }

        case "GET_PLAN_MODULES":

            const arrayModules = [];

            for (const iterator of action.payload) {

                let element = {
                    id: iterator.cod_uni_cirricularpnf,
                    option: iterator.cod_uni_cirricularpnf,

                    cod_trayectopnf: iterator.cod_trayectopnf,
                    cod_trimestrepnf: iterator.cod_trimestrepnf,
                    cod_uni_cirricularpnf: iterator.cod_uni_cirricularpnf,
                    codigo_uni_curricularpnf: iterator.codigo_uni_curricularpnf,
                    creditos: iterator.creditos,
                    descripcion_materia: iterator.descripcion_materia,
                    horas_totales: iterator.horas_totales
                }

                arrayModules.push(element);

            }
            // console.log("arrayModules")
            // console.log(arrayModules)
            return {
                ...state,
                modulo: arrayModules,
            }


        case "GET_PLANNED_SECTIONS":

            const arraySections = [];
            // console.log(action.payload)


            for (const iterator of action.payload) {

                const theOption = `${iterator.nombre_empleado} ${iterator.apellido_empleado}`;

                let element = {
                    id: iterator.cedula_empleado,
                    option: theOption,

                    seccion: iterator.seccion,
                    cupos: iterator.cupos,
                    cedula_empleado: iterator.cedula_empleado,
                    nombre_empleado: iterator.nombre_empleado,
                    apellido_empleado: iterator.apellido_empleado,
                }

                arraySections.push(element);
            }

            // console.log("arraySections")
            // console.log(arraySections)

            return {
                ...state,
                docente: arraySections,
            }

        case "GET_SECTIONS":

            const arraySections2 = [];

            for (const iterator of action.payload) {

                if (iterator.cod_plan === action.restriction) {

                    let element = {
                        id: iterator.seccion,
                        option: iterator.seccion,

                        seccion: iterator.seccion,
                        cod_trayectopnf: iterator.cod_trayectopnf,
                        cod_plan: iterator.cod_plan,
                        descripcion_plan: iterator.descripcion_plan,
                    }

                    arraySections2.push(element);
                }

            }

            // console.log("arraySections2")
            // console.log(arraySections2)

            return {
                ...state,
                seccion: arraySections2,
            }


        case "GET_SECTION_STUDENTS":


            let dataArray = [];

            for (const iterator of action.payload) {

                let arrayStructure = {
                    "state": "add",
                    "id": iterator.cedestudiante,
                    "data": []
                }

                for (let clave in iterator) {

                    arrayStructure.data.push({ "data": iterator[clave] });
                }

                dataArray.push(arrayStructure);

            }



            return {
                ...state,
                sectionStudents: dataArray,
                dataSectionStudents: action.payload,
            }

        default:
            return state;
    }
}