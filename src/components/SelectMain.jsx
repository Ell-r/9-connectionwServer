import classNames from "classnames";

const SelectMain = ({name, values, onChange, error, value, touched, color}) => {

    const isError = touched && error;

    return(
        <>
            <select onChange = {onChange}
                    style = {{color: color}}
                    className={classNames(
                        "filmParam form-control",
                        { "is-invalid": isError, "is-valid": touched && !error }
                    )}
                    value={value}
                    id = {name}
                    name = {name}>
                {values.map((value, index) => {
                    return <option key = {index} value={value.toLowerCase()}>{value}</option>;
                })}
            </select>

            {isError && (<div className="invalid-feedback">{error}</div>)}
        </>
    );
}

export default SelectMain;