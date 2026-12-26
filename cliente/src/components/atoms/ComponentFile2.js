import '../../styles/input.css';
import Col from 'react-bootstrap/Col';

const ComponentFile2 = ({ estado, cambiarEstado, typesExtensions, id, type }) => {

    const changeInput = (e) => {
        //esto es el indice que se le dará a cada archivo, a partir del indice de la ultimo archivo
        let indexImg;

        //aquí evaluamos si ya hay imagenes antes de este input, para saber en dónde debe empezar el index del proximo array
        if (estado.campo.length > 0) {
            indexImg = estado.campo[estado.campo.length - 1].index + 1;
        } else {
            indexImg = 0;
        }

        let newImgsToState = readmultifiles(e, indexImg);

        let newImgsState = [...newImgsToState];
        cambiarEstado({ ...estado, campo: newImgsState, valido: true });

        // console.log("imagesimagesimagesimages")
        // console.log(estado)

    };

    const readmultifiles = (e, indexInicial) => {
        const files = e.currentTarget.files;

        //el array con el archivo nuevo
        const arrayFile = [];

        Object.keys(files).forEach((i) => {
            const file = files[i];

            let url = URL.createObjectURL(file);

            //console.log(file);
            arrayFile.push({
                index: indexInicial,
                name: file.name,
                url,
                file
            });

            indexInicial++;
        });

        //despues de haber concluido el ciclo retornamos 
        return arrayFile;
    }

    const deleteImg = (indice) => {

        cambiarEstado({ campo: [], valido: false });

        const uploadedFile = document.getElementById(id);
        uploadedFile.value = "";
    }

    return (

        <Col className='position-relative' >
            <label
                for={id ? id : "inputFile2"}
                // className={`form-control labelFile`}
                className={estado.valido === false ? `border-danger form-control labelFile` : `form-control labelFile`}

            >
                <div className="d-flex flex-column">
                    <div>
                        <img
                            id=""
                            className={"labelFile__imgDownload"}
                            src="/cloudUpload.svg"
                            alt="imagen de descargar"
                        />
                    </div>
                    <h5>
                        Sube el archivo de tu dispositivo</h5>
                    <span>Seleccione Archivo: {!!typesExtensions ? typesExtensions : null} </span>
                    {
                        estado.campo.map((file0) => (

                            <>

                            { type === "file" ? <img
                            id=""
                            className={"labelFilePush"}
                            style={{width: "100%", padding: "0px 60px", background: "#FFF"}}
                            src="/archivo2.png"
                            alt="archivo"
                        /> : <iframe src={file0.url} className="labelFilePush" frameBorder="0" title="Vista previa del archivo"></iframe> }
                </>

                ))
                    }
            </div>
        </label>

            {
        estado.campo.map((file0) => (

            <button
                className="labelFileDelete"
                onClick={deleteImg.bind(this, file0.index)}
            >
                x
            </button>

        ))
    }

    <input
        type="file"
        className="d-none"
        id={id ? id : "inputFile2"}
        name="inputFile2"
        onChange={changeInput}
        accept={type === "file" ? null : "application/pdf"}
    />
        </Col >

    );
}

export { ComponentFile2 };