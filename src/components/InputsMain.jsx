import classNames from "classnames";

const InputsMain = ({value, type, name, placeholder, error, touched, onChange, color}) => {
    const isError = touched && error;

    return (
        <>
            <input
                style = {{color: color}}
                className={classNames(
                    "filmParam",
                    "form-control",
                    "mt-2",
                    { "is-invalid": isError, "is-valid": touched && !error }
                )}
                value = {value} onChange = {onChange} type = {type} name = {name} placeholder={placeholder}/>

            {isError && (<div className="invalid-feedback">{error}</div>)}
        </>
    );
}

export default InputsMain;