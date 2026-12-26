import '../../styles/input.css';

const ComponentTextarea = ({ estado, cambiarEstado, bootStrap, style, placeholder, name, leyendaError, expresionRegular, funcion, textLabel, disabled }) => {

    const onChange = (e) => {
        if (cambiarEstado) {
            cambiarEstado({ ...estado, campo: e.target.value });
        }
    }

    const validacion = () => {
        if (expresionRegular) {
            if (expresionRegular.test(estado.campo)) {
                cambiarEstado({ ...estado, valido: true });
            } else {
                cambiarEstado({ ...estado, valido: false });
            }
        }

        if (funcion) {
            funcion();
        }
    }

    const funcionTipoDate = () => {
        if (estado.valido === null) {
            cambiarEstado({ ...estado, valido: false });
        }
    }

    return (
        <div className='flex-row'>

            {!!textLabel ? <div> <label htmlFor={name}><h6>{textLabel}</h6></label> </div> : null}

            {

                !estado && !cambiarEstado ?
                    <textarea
                        id={name ? name : "textarea"}
                        name={name ? name : "textarea"}
                        className={`form-control ${bootStrap} ${style}`}
                        rows="3"
                    >
                    </textarea>

                    :
                    <textarea
                        id={name}
                        name={name}
                        value={estado.campo}
                        className={estado.valido === false ? `border-danger ${bootStrap} ${style}` : `${bootStrap} ${style}`}
                        placeholder={placeholder ? placeholder : null}
                        onChange={onChange}
                        onKeyUp={validacion}
                        onBlur={validacion}
                        disabled={disabled === true ? true : false}
                    // onClick={funcionTipoDate}
                    >
                    </textarea>

            }
            {/* {estado.valido === false ? <small className={`text-danger mensajeError`}   >{leyendaError}</small> : null } */}

        </div>
    );
}

export { ComponentTextarea };