import React from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import moment from 'moment';

import ReportsContext from './reportsContext';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const ReportsState = props => {

    const MySwal = withReactContent(Swal);

    //   EXCEL F1 ST
    const formato1ST = async data0 => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            MySwal.fire({
                title: <p>Descargando...</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "info",
                position: "bottom-end",
            });

            const result = await clienteAxios.get('/session/reports/formato1_st', {
                responseType: 'arraybuffer',
                params: {
                    "plan": data0.plan,
                    "periodo": data0.periodo,
                    "trayecto": data0.trayecto,
                    "seccion": data0.seccion,
                }
            });

            let blob = new Blob([result.data], { type: 'arraybuffer' });
            let link = document.createElement('a');
            let objectURL = window.URL.createObjectURL(blob);
            link.href = objectURL;
            link.target = '_self';
            link.download = (moment().format("YYYY-MM-DD") + "FormatoEP-01-ST.xlsx");
            (document.body || document.documentElement).appendChild(link);
            link.click();
            setTimeout(() => {
                window.URL.revokeObjectURL(objectURL);
                link.remove();
            }, 100);

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    //   PDF F2 ST
    const formato2ST = async data0 => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            // MySwal.fire({
            //     title: <p>Descargando...</p>,
            //     confirmButtonText: "Aceptar",
            //     showConfirmButton: false,
            //     timer: 3000,
            //     timerProgressBar: true,
            //     toast: true,
            //     icon: "info",
            //     position: "bottom-end",
            // });

            const result = await clienteAxios.get('/session/reports/formato2_st', {
                params: {
                    "plan": data0.plan,
                    "periodo": data0.periodo,
                    "trayecto": data0.trayecto,
                    "seccion": data0.seccion,
                }
            });

            // console.log(result.data);

            let objectSize = result.data.theGroups.length;
            let objectSizeStart = 0;

            const functonLoadig = async () => {

                await downloader2ST(result.data.theGroups[objectSizeStart]);

                if (objectSize == 1) {

                    return true;
                } else {

                    objectSize--;
                    objectSizeStart++;
                    functonLoadig(result.data);
                }

            }


            await functonLoadig();

            // downloader2ST()



        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    //   PDF F2 ST
    const downloader2ST = async data0 => {


        try {

            MySwal.fire({
                title: <p>Descargando...</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "info",
                position: "bottom-end",
            });

            const result = await clienteAxios.get('/session/reports/downloader/formato2_st', {
                responseType: 'arraybuffer',
                params: {
                    data: data0
                }
            });

            let blob = new Blob([result.data], { type: 'arraybuffer' });
            let link = document.createElement('a');
            let objectURL = window.URL.createObjectURL(blob);
            link.href = objectURL;
            link.target = '_self';
            link.download = ('T-0' + data0.trayecto + '-S-' + data0.seccion + '-F-' + moment().format("YYYY-MM-DD") + "FormatoEP-02-ST.pdf");
            (document.body || document.documentElement).appendChild(link);
            link.click();
            setTimeout(() => {
                window.URL.revokeObjectURL(objectURL);
                link.remove();
            }, 100);

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    //   EXCEL F3 ST
    const formato3ST = async data0 => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            MySwal.fire({
                title: <p>Descargando...</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "info",
                position: "bottom-end",
            });

            const result = await clienteAxios.get('/session/reports/formato3_st', {
                responseType: 'arraybuffer',
                params: {
                    "plan": data0.plan,
                    "periodo": data0.periodo,
                    "trayecto": data0.trayecto,
                    "seccion": data0.seccion,
                }
            });

            // console.log(result.data);

            let blob = new Blob([result.data], { type: 'arraybuffer' });
            let link = document.createElement('a');
            let objectURL = window.URL.createObjectURL(blob);
            link.href = objectURL;
            link.target = '_self';
            link.download = (moment().format("YYYY-MM-DD") + "FormatoEP-03-ST.xlsx");
            (document.body || document.documentElement).appendChild(link);
            link.click();
            setTimeout(() => {
                window.URL.revokeObjectURL(objectURL);
                link.remove();
            }, 100);

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    //   EXCEL F4 SC
    const formato4SC = async data0 => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            MySwal.fire({
                title: <p>Descargando...</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "info",
                position: "bottom-end",
            });

            const result = await clienteAxios.get('/session/reports/formato4_sc', {
                responseType: 'arraybuffer',
                params: {
                    id: data0
                }
            });

            let blob = new Blob([result.data], { type: 'arraybuffer' });
            let link = document.createElement('a');
            let objectURL = window.URL.createObjectURL(blob);
            link.href = objectURL;
            link.target = '_self';
            link.download = (moment().format("YYYY-MM-DD") + "FormatoSC-04.xlsx");
            (document.body || document.documentElement).appendChild(link);
            link.click();
            setTimeout(() => {
                window.URL.revokeObjectURL(objectURL);
                link.remove();
            }, 100);

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    return (
        <ReportsContext.Provider
            value={{
                formato1ST,
                formato2ST,
                formato3ST,
                formato4SC,
            }}
        >{props.children}

        </ReportsContext.Provider>
    )
}
export default ReportsState;