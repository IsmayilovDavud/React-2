import { data } from "../db/db";
import Card from "./Card";

function Cards() {
    return (
        <div className="Cards">
            {data.map(item => (
                <Card 
                key={item.id}
                imgUrl={item.img}
                description={item.dsc}
                name={item.name}
                price={item.price}
                />
            ))}
        </div>
    )
}

export default Cards