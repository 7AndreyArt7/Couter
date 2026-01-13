type ButtonType = {
    name: string
    onClick?: () => void
}

export const Button = ({name, onClick}: ButtonType) => {
    return (
        <button onClick={onClick} className="button" >
            {name}
        </button>
    )
}