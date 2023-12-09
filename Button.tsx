interface Props{
    children: string;
    color?: string;
    onClickSet: ()=>void;
}

const Button = ({children, color, onClickSet}: Props) => {
    return (
        <button className={"btn btn-" + color} onClick={onClickSet}>
            {children}
        </button>
    );
};

export default Button;