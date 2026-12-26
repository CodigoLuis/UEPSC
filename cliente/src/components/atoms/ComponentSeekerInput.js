import '../../styles/input.css';

const ComponentSeekerInput = ({ estado, cambiarEstado, bootStrap, style, name, funcion, textLabel }) => {

    const onChange = (e) => {

        if (cambiarEstado) {
            cambiarEstado({ ...estado, campo: e.target.value });

            funcion();
        }

    }

    // const validacion = () => {

    //     if (funcion) {

    //         funcion();

    //     }

    // }

    return (
        <div className='flex-row'>

            {!!textLabel ? <div> <label for={name}> <h6>{textLabel}</h6> </label> </div> : null}

            <input
                id={name ? name : "input"}
                name={name ? name : "input"}
                value={estado.campo}
                type={"text"}
                className={`form-control ${bootStrap} ${style}`}
                onChange={onChange}
            />

        </div>
    );
}

export { ComponentSeekerInput };