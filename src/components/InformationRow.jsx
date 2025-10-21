const InformationRow = ({name, value}) => {
    return (
        <div className={"d-flex flex-row gap-5 w-100"}>
            <h5 className={"w-25"}>{name}</h5>
            <p className={"w-75"}>{value}</p>
        </div>
    );
}

export default InformationRow;