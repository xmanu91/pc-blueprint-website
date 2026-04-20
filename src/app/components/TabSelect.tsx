import { Tabs } from "@ark-ui/react/tabs"
import { labelStyles, tabSelectStyles } from "../styles/tab-select.css";

interface TabSelectProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    content: Array<{
        value: string;
        label: string;
        slide: React.ReactNode;
    }>;
}

export const TabSelect = ({ label, value, onChange, content }: TabSelectProps) => {
    return <Tabs.Root className={tabSelectStyles().root} value={value} onValueChange={(details) => onChange(details.value)}>
        <label className={labelStyles}>{label}</label>
        <Tabs.List className={tabSelectStyles().list}>
            {content.map((tab) => (
                <Tabs.Trigger value={tab.value} className={tabSelectStyles().trigger} key={tab.value}>
                    {tab.label}
                </Tabs.Trigger>
            ))}
        </Tabs.List>
        {content.map(({ value: itemValue, slide }) => (
            <Tabs.Content value={itemValue} className={tabSelectStyles().content} key={itemValue}>
                {slide}
            </Tabs.Content>
        ))}
    </Tabs.Root>
}
