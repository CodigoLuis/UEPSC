import '../../styles/input.css';

const ComponentInput = ({ estado, disabled, cambiarEstado, type, bootStrap, style, placeholder, name, leyendaError, expresionRegular, funcion, changeFunction, textLabel }) => {

    const onChange = (e) => {
        if (cambiarEstado) {
            cambiarEstado({ ...estado, campo: e.target.value });
        }

        if (changeFunction) {
            changeFunction(e);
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
                    <input
                        id={name ? name : "input"}
                        name={name ? name : "input"}
                        type={type ? type : "text"}
                        className={`form-control ${bootStrap} ${style}`}
                    />
                    :
                    <input
                        id={name}
                        name={name}
                        value={estado.campo}
                        type={!!type ? type : "text"}
                        placeholder={placeholder ? placeholder : null}
                        className={estado.valido === false ? `border-danger ${bootStrap} ${style}` : `${bootStrap} ${style}`}
                        onChange={onChange}
                        onKeyUp={validacion}
                        onBlur={validacion}
                        disabled={disabled === true ? true : false}
                    // onClick={funcionTipoDate}
                    />
            }
            {/* {estado.valido === false ? <small className={`text-danger mensajeError`}   >{leyendaError}</small> : null } */}

        </div>
    );
}

export { ComponentInput };