function PokemnCardTypes(props) {
    const { types } = props;
    console.log(types);
    return (
        <div className="flex mx-12 justify-center gap-4">
            {types.map(({ type, key }) => (
                <div key={key}>{type.name}</div>
            ))}
        </div>
    );
}

export default PokemnCardTypes;
