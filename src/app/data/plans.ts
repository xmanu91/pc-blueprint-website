import { int } from "zod";

export type PlanID = "basic" | "windows" | "vip";

export interface Plan {
    id: PlanID,
    title: string,
    advantages: string[],
    price: number,
    color: 'dark' | 'light',
    icon: string
}

export const plans: Plan[] = [
    {
        id: "basic",
        icon: "pc-enceinte",
        color: 'light',
        title: 'Montage PC',
        advantages: ['Assemblage complet et minutieux des composants.', 'Cable Management premium'],
        price: 49.99
    },
    {
        id: "windows",
        icon: "windows",
        color: 'dark',
        title: 'Montage PC + Windows',
        advantages: ['Assemblage complet et minutieux des composants.', 'Cable Management premium', 'Installation de Windows (version d\'essai ou clé fournie).'],
        price: 69.99
    },
    {
        id: "vip",
        icon: "screen",
        color: 'light',
        title: 'Montage PC VIP',
        advantages: ['Assemblage complet et minutieux des composants.', 'Cable Management premium', 'Installation de Windows (version d\'essai ou clé fournie).', 'Mise à jour du BIOS et paramétrage carte mère.', 'Optimisation windows (tests de stabilité et de température inclus)'],
        price: 99.99
    }
]