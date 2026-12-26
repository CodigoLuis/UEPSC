import '../../styles/select.css';

const ComponentSelect = ({ disabled, searchFunction, changeFunction, estado, cambiarEstado, name, leyendaError, title, titleEdit, textLabel, option, expresionRegular, style, titleSelect }) => {

    const onChange = async (e) => {
        if (cambiarEstado) {
            await cambiarEstado({ ...estado, campo: e.target.value });
            // console.log("El select para la busqueda")
            // console.log(estado)
            // console.log(e.target.value)

            if (changeFunction) {
                // console.log("change")
                changeFunction(e.target.value);
            }

            if (searchFunction) {
                // console.log("search")
                searchFunction(e)
            }
        }
    }


    const validacion = () => {

        if (estado.campo === "0" || estado.campo === null || estado.campo === "" || estado.campo === 0) {
            cambiarEstado({ ...estado, valido: false });
        }
        else {
            cambiarEstado({ ...estado, valido: true });    
        }
        
    }

    // const defaultSelect = [{ id: "3ef3", name: "option1" }, { id: "3ef6", name: "option2" }, { id: "3ef4", name: "option3" }];
    const defaultSelect2 = [];

    return (
        <div className='flex-row'>

            {!!textLabel ? <div>
                {!!estado && estado.valido === false && estado.valido !== null ?
                    <label for={name} data-title='Debes selecionar una opcion'><h6>{textLabel}</h6></label>
                    : <label for={name} ><h6>{textLabel}</h6></label>
                }
            </div> : null
            }

            <div className={'inputSelectDiv'}>
                <select

                    className={!!estado && estado.valido === false && estado.valido !== null ? `border-danger form-select ${style}` : `form-select ${style}`}
                    id={name || "defaultSelect"}
                    name={name || "defaultSelect"}
                    onChange={onChange}
                    onClick={validacion}
                    disabled={disabled === true ? true : false}
                    value={estado.campo}
                >
                    {!!titleSelect ? <option value={0} selected>{titleSelect}</option> : titleEdit ? <option disabled value="0">{title}</option> : <option disabled value="0" selected>{title}</option>}
                    {!!option ? option.map(o => <option key={o.id} value={o.id} >{o.option}</option>) : defaultSelect2.map(o => <option key={o._id} value={o._id} >{o.name}</option>)}
                </select>
                {/* <img id="iFAbajo2" src="/flecha_hacia_abajo24.png" alt="imagen de flecha hacia abajo24" className={'inputSelectImg'} /> */}
            </div>
            {/* {!!estado && estado.valido === false && estado.valido !== null ? <small className={`text-danger mensajeError`}   >{leyendaError}</small> : null} */}
        </div>
    );
}

export { ComponentSelect };