"use client";

import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formContainer, formTitle, formulaContainer, formulaTitle, globlaContainer, inputContainer, subtitle, title, topContainer } from "../styles/form.css";
import { TextField } from "./TextField";
import { MiniPlanCard } from "./PlanCard";
import { Button } from "./Button";
import { css } from "../../../styled-system/css/css";
import { TabSelect } from "./TabSelect";
import { pcBlueprintFormSchema, type PcBlueprintFormData, stepSchemas } from "../form/schema";
import { plans } from "../data/plans";
import z from "zod";

interface StepProps {
    values: PcBlueprintFormData;
    errors: Partial<Record<keyof PcBlueprintFormData, string>>;
    onChange: (field: keyof PcBlueprintFormData, value: string | number | undefined) => void;
}

const formFieldsContainer = css({ display: "flex", flexDirection: "column", gap: { base: "24px", md: "38px" } });
const formStepContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "24px", md: "38px" },
    width: "100%",
    maxWidth: "540px",
    order: { base: 2, lg: 1 },
});
const honeypotInput = css({
    position: "absolute",
    left: "-9999px",
    width: "1px",
    height: "1px",
    opacity: 0,
    pointerEvents: "none",
});

const initialFormData: PcBlueprintFormData = {
    planId: "basic",
    nom: "",
    prenom: "",
    email: "",
    telephone: undefined,
    usage: "professionnel",
    workDetails: "",
    ownedComponents: "all",
    ownedComponentsDetails: "",
    budget: "",
    delay: "asap",
    details: "",
    website: "",
};

const getFieldErrors = (issues: Partial<Record<keyof PcBlueprintFormData, string[]>>) =>
    Object.fromEntries(
        Object.entries(issues).flatMap(([field, messages]) =>
            messages?.[0] ? [[field, messages[0]]] : [],
        ),
    ) as Partial<Record<keyof PcBlueprintFormData, string>>;

export const InfosForm = ({ values, errors, onChange }: StepProps) => <div className={inputContainer}>
    <h2 className={formTitle}>Vos Coordonnées</h2>
    <div className={formFieldsContainer}>
        <TextField label="Nom" placeholder="Dupont" value={values.nom} onChange={(value) => onChange("nom", value)} error={errors.nom} />
        <TextField label="Prénom" placeholder="Jean" value={values.prenom} onChange={(value) => onChange("prenom", value)} error={errors.prenom} />
        <TextField label="Email" placeholder="jean.dupont@exemple.com" value={values.email} onChange={(value) => onChange("email", value)} type="email" error={errors.email} />
        <TextField
            label="Téléphone"
            type="number"
            placeholder="0612345678"
            value={values.telephone ?? ""}
            onChange={(value) => onChange("telephone", value === "" ? undefined : Number(value))}
            error={errors.telephone}
        />
    </div>
</div>

export const ConfigForm = ({ values, errors, onChange }: StepProps) =>
    <div className={inputContainer}>
        <h2 className={formTitle}>Votre usage</h2>
        <div className={formFieldsContainer}>
            <TabSelect
                label="Quel sera l'usage principal de ce PC ?"
                value={values.usage}
                onChange={(value) => onChange("usage", value)}
                content={[
                    { value: "professionnel", label: "Professionnel", slide: <>
                        <TextField
                            area
                            required
                            label="Quel type de travail ? (ex: développement, graphisme...)"
                            placeholder="Je suis développeur et j'utilise principalement Visual Studio Code et Docker"
                            value={values.workDetails}
                            onChange={(value) => onChange("workDetails", value)}
                            error={errors.workDetails}
                        />
                    </> },
                    { value: "bureautique", label: "Bureautique", slide: <></> },
                    { value: "gaming", label: "Gaming", slide: <></> },
                ]}
            />
            <TabSelect
                label="Avez-vous déjà acheté certains composants ?"
                value={values.ownedComponents}
                onChange={(value) => onChange("ownedComponents", value)}
                content={[
                    { value: "all", label: "Oui j'ai tout", slide: <></> },
                    { value: "some", label: "Quelques-uns", slide: <>
                        <TextField
                            area
                            required
                            label="Lesquels ?"
                            placeholder="J'ai déjà un boitier et une alimentation"
                            value={values.ownedComponentsDetails}
                            onChange={(value) => onChange("ownedComponentsDetails", value)}
                            error={errors.ownedComponentsDetails}
                        />
                    </> },
                    { value: "none", label: "Je pars de zéro", slide: <></> },
                ]}
            />
        </div>
    </div>

export const DetailsBudgetForm = ({ values, errors, onChange }: StepProps) =>
    <div className={inputContainer}>
        <h2 className={formTitle}>Budget et délai</h2>
        <div className={formFieldsContainer}>
            <TextField label="Quel est votre budget ? (Hors montage)" placeholder="1500€" value={values.budget} onChange={(value) => onChange("budget", value)} type="number" error={errors.budget} />
            <TabSelect
                label="Sous quel délai voulez-vous recevoir votre machine ?"
                value={values.delay}
                onChange={(value) => onChange("delay", value)}
                content={[
                    { value: "asap", label: "Dès que possible", slide: <></> },
                    { value: "one-month", label: "D'ici 1 mois", slide: <></> },
                    { value: "no-rush", label: "Pas d'urgence", slide: <></> },
                ]}
            />
        </div>
    </div>

export const LastWordForm = ({ values, onChange }: StepProps) =>
    <div className={inputContainer}>
        <h2 className={formTitle}>Un dernier mot ?</h2>
        <div className={formFieldsContainer}>
            <TextField
                area
                label="Précisions particulières ou esthétique souhaitée (sobre, watercooling...)"
                placeholder='"Je veux un PC très silencieux" ou "Full blanc avec du RGB partout"'
                value={values.details}
                onChange={(value) => onChange("details", value)}
            />
            <input
                className={honeypotInput}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                name="website"
                value={values.website ?? ""}
                onChange={(event) => onChange("website", event.target.value)}
            />
        </div>
    </div>

export const Form = () => {
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [formData, setFormData] = React.useState<PcBlueprintFormData>(initialFormData);
    const [errors, setErrors] = React.useState<Partial<Record<keyof PcBlueprintFormData, string>>>({});
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const searchPlanId = searchParams.get("plan");
    const selectedPlan = plans.find((plan) => plan.id === formData.planId) ?? plans[0];

    React.useEffect(() => {
        const nextPlan = plans.find((plan) => plan.id === searchPlanId)?.id ?? plans[0].id;

        setFormData((currentValues) =>
            currentValues.planId === nextPlan ? currentValues : { ...currentValues, planId: nextPlan },
        );
    }, [searchPlanId]);

    const updateField = React.useCallback((field: keyof PcBlueprintFormData, value: string | number | undefined) => {
        setFormData((currentValues) => ({ ...currentValues, [field]: value }));
        setErrors((currentErrors) => {
            if (!currentErrors[field]) {
                return currentErrors;
            }

            const nextErrors = { ...currentErrors };
            delete nextErrors[field];
            return nextErrors;
        });
    }, []);

    const forms = [
        <InfosForm key="infos" values={formData} errors={errors} onChange={updateField} />,
        <ConfigForm key="config" values={formData} errors={errors} onChange={updateField} />,
        <DetailsBudgetForm key="details-budget" values={formData} errors={errors} onChange={updateField} />,
        <LastWordForm key="last-word" values={formData} errors={errors} onChange={updateField} />,
    ];

    const parsedStep = Number(searchParams.get("step") ?? "0");
    const step = Number.isInteger(parsedStep) ? Math.min(Math.max(parsedStep, 0), forms.length - 1) : 0;
    const isLastStep = step === forms.length - 1;

    const setStep = React.useCallback((nextStep: number) => {
        const clampedStep = Math.min(Math.max(nextStep, 0), forms.length - 1);
        const params = new URLSearchParams(searchParams.toString());

        if (clampedStep === 0) {
            params.delete("step");
        } else {
            params.set("step", String(clampedStep));
        }

        const queryString = params.toString();
        router.push(queryString ? `${pathname}?${queryString}` : pathname);
    }, [forms.length, pathname, router, searchParams]);

    const validateCurrentStep = React.useCallback(() => {
        const result = stepSchemas[step].safeParse(formData);

        if (result.success) {
            setErrors((currentErrors) => {
                const nextErrors = { ...currentErrors };

                Object.keys(result.data).forEach((field) => {
                    delete nextErrors[field as keyof PcBlueprintFormData];
                });

                return nextErrors;
            });

            return true;
        }

        setErrors((currentErrors) => ({
            ...currentErrors,
            ...getFieldErrors(result.error.flatten().fieldErrors as Partial<Record<keyof PcBlueprintFormData, string[]>>),
        }));

        return false;
    }, [formData, step]);

    const validateAllSteps = React.useCallback(() => {
        const result = pcBlueprintFormSchema.safeParse(formData);

        if (result.success) {
            setErrors({});
            return true;
        }

        setErrors(getFieldErrors(z.flattenError(result.error).fieldErrors as Partial<Record<keyof PcBlueprintFormData, string[]>>));
        return false;
    }, [formData]);

    const handleNext = async () => {
        if (!isLastStep) {
            if (!validateCurrentStep()) {
                return;
            }

            setStep(step + 1);
            return;
        }

        if (!validateAllSteps()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error(`Erreur lors de l'envoi du formulaire : ${response.statusText}`);
            }

            router.push("/thanks");
        } finally {
            setIsSubmitting(false);
        }
    };

    return <div className={globlaContainer}>
        <div className={topContainer}>
            <h1 className={title}>Presque terminé ! ({step + 1}/4)
                <br /> Configurons votre futur PC.</h1>
            <p className={subtitle}>Nous allons voir ensemble quels sont vos besoins pour une config adaptée !</p>
        </div>
        <div className={formContainer}>
            <div className={formStepContainer}>
                {forms[step]}
                <Button onClick={handleNext} disabled={isSubmitting}>
                    {isSubmitting ? "Envoi..." : isLastStep ? "Envoyer" : "Suivant"}
                </Button>
            </div>
            <div className={formulaContainer}>
                <h3 className={formulaTitle}>Formule sélectionnée</h3>
                <MiniPlanCard {...selectedPlan} />
            </div>
        </div>
    </div>
}
