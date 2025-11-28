import ReusableCard from "./ReusableCard";
function Card(){
    const list =["book","pen","eraser"];
    const title ="Stationary";
    const footer="Footer";
    return(
        <>
        <ReusableCard title={title} footer={footer} list={list}/>

        </>
    )
}
export default Card;