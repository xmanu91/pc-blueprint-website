import { Field } from "@ark-ui/react";
import { textFieldStyles } from "../styles/text-field.css";
import { css } from "../../../styled-system/css/css";
import { InputHTMLAttributes } from "react";

export interface TextFieldType {
    label: string,
    placeholder?: string,
    required?: boolean,
    area?: boolean,
    value?: string | number,
    type?: InputHTMLAttributes<HTMLInputElement>["type"],
    error?: string,
    onChange?: (value: string) => void
}

export const TextField = ({ label, placeholder, required=false, area=false, value="", type="text", error, onChange }: TextFieldType) => {
    const styles = textFieldStyles();

    return <Field.Root className={styles.root} required={required} invalid={Boolean(error)}>
        <Field.Label className={styles.label}>
            {label}
            <Field.RequiredIndicator>*</Field.RequiredIndicator>
        </Field.Label>
        {area ? (
            <Field.Textarea
                className={styles.input + " " + css({minHeight: "230px"})}
                placeholder={placeholder}
                required={required}
                value={value}
                onChange={(event) => onChange?.(event.target.value)}
                autoresize
            />
        ) : (
            <Field.Input
                className={styles.input}
                placeholder={placeholder}
                required={required}
                value={value}
                onChange={(event) => onChange?.(event.target.value)}
                type={type}
            />
        )}
        <Field.ErrorText className={styles.errorText}>
            {error}
        </Field.ErrorText>
    </Field.Root>
}
