import { cardContainer, numberStyle } from "../styles/pc-card.css";
import Image from "next/image";

export interface PCCardProps extends React.HTMLAttributes<HTMLDivElement> {
    image: string,
    number: number
}

export const PCCard = ({image, number, ...props }: PCCardProps) => {
    return (
        <div className={cardContainer} {...props}>
            <Image src={image} alt="PC Card" width={205} height={221} />
            <span className={numberStyle} style={{bottom: 7, right: 12}}>{number}</span>
        </div>
    )
};