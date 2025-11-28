function ReusableCard({title, footer, list}){
    return (
        <>
        <h2>Product Info</h2>
        <p>Product title is {title}</p>
        <p>Product footer is {footer}</p>
        <ul>
            {list.map(l=>
                <li key={l}>{l}</li>
            )}
        </ul>
        </>
    )
}
export default ReusableCard;