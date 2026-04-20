import { advantageContainer, advantageDiv, bottomContainer, cardContainer, cardTitle, miniCardContainer, price, subtile, titleContainer, topContainer } from "../styles/plan-card.css"
import Image from "next/image";
import { Button } from "./Button";
import { css } from "../../../styled-system/css/css";

export interface PlanCardProps extends React.HTMLAttributes<HTMLDivElement> {
    id: string,
    title: string,
    advantages: string[],
    price: number,
    color: 'dark' | 'light',
    icon: string
};

export interface MiniPlanCardProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string,
    advantages: string[],
    price: number,
    icon: string
}


export const PlanCard = (props: PlanCardProps) => {
    return <div className={css({lg: {transform: props.color === 'dark' ? "translateY(-63px)" : "translateY(0px)"}}) + " " + css({background: props.color === 'dark' ? "#130F26" : "transparent", color: props.color === 'dark' ? "#FEFEFE" : "#130F26"}) + " " + cardContainer}>
        <div className={topContainer}>
            <div className={titleContainer}>
                <Image src={`/icons/${props.color === 'dark' ? 'dark-' : 'light-'}${props.icon}.svg`} alt="Logo Windows" width={40} height={40} unoptimized/>
                <h2 className={cardTitle}>{props.title}</h2>
            </div>
            <span className={subtile}>Ce que vous obtiendrez</span>
            <div className={advantageContainer}>
                {props.advantages.map((advantage, index) => 
                    <div key={index} className={advantageDiv}>
                        <Image src={props.color === 'dark' ? "/icons/check.svg" : "/icons/dark-check.svg"} alt="Check icon" width={24} height={24} unoptimized/>
                        <span>{advantage}</span>
                    </div>
                )}
            </div>
            <hr className={css({borderTop: props.color === 'dark' ? "2px dashed #FEFEFE" : "2px dashed #130F26"})}/>
        </div>
        <div className={bottomContainer}>
            <span className={price}>{props.price}€</span>
            <Button color={props.color} href={`/form?plan=${props.id}`}>Choisir</Button>
        </div>   
    </div>
}

export const MiniPlanCard = (props: MiniPlanCardProps) => {
    return <div className={css({background: "transparent", color: "#130F26"}) + " " + miniCardContainer}>
        <div className={topContainer}>
            <div className={titleContainer}>
                <Image src={`/icons/light-${props.icon}.svg`} alt="Icon" width={40} height={40} unoptimized/>
                <h2 className={cardTitle}>{props.title}</h2>
            </div>
            <span className={subtile}>Ce que vous obtiendrez</span>
            <div className={advantageContainer}>
                {props.advantages.map((advantage, index) => 
                    <div key={index} className={advantageDiv}>
                        <Image src="/icons/dark-check.svg" alt="Check icon" width={24} height={24} unoptimized/>
                        <span>{advantage}</span>
                    </div>
                )}
            </div>
            <hr className={css({borderTop: "2px dashed #130F26"})}/>
        </div>
        <div className={bottomContainer}>
            <span className={price}>{props.price}€</span>
        </div>   
    </div>
}
