import { z } from "zod";

const requiredText = (message: string) => z.string().trim().min(1, message);
const limitedRequiredText = (
  message: string,
  maxLength: number,
  maxLengthMessage: string,
) => requiredText(message).max(maxLength, maxLengthMessage);
const limitedOptionalText = (maxLength: number, maxLengthMessage: string) =>
  z.string().trim().max(maxLength, maxLengthMessage).optional();

const configConditionalValidation = (
  data: {
    usage: "professionnel" | "bureautique" | "gaming";
    workDetails?: string;
    ownedComponents: "all" | "some" | "none";
    ownedComponentsDetails?: string;
  },
  ctx: z.RefinementCtx,
) => {
  if (data.usage === "professionnel" && !data.workDetails?.trim()) {
    ctx.addIssue({
      code: "custom",
      path: ["workDetails"],
      message: "Précise votre type de travail",
    });
  }

  if (data.ownedComponents === "some" && !data.ownedComponentsDetails?.trim()) {
    ctx.addIssue({
      code: "custom",
      path: ["ownedComponentsDetails"],
      message: "Indiquez les composants déjà achetés",
    });
  }
};

const pcBlueprintBaseSchema = z.object({
  planId: z.enum(["basic", "windows", "vip"]),
  nom: limitedRequiredText(
    "Le nom est requis",
    80,
    "Le nom est trop long",
  ),
  prenom: limitedRequiredText(
    "Le prénom est requis",
    80,
    "Le prénom est trop long",
  ),
  email: z.email("Email invalide"),
  telephone: z
    .number({ error: "Le numéro de téléphone doit être un nombre" })
    .int("Le numéro de téléphone doit être un nombre entier")
    .positive("Le numéro de téléphone doit être positif")
    .optional(),
  usage: z.enum(["professionnel", "bureautique", "gaming"]),
  workDetails: limitedOptionalText(600, "La description est trop longue"),
  ownedComponents: z.enum(["all", "some", "none"]),
  ownedComponentsDetails: limitedOptionalText(
    600,
    "La liste des composants est trop longue",
  ),
  budget: limitedRequiredText(
    "Le budget est requis",
    6,
    "Le budget est trop long",
  ).refine(
    (value) => /^\d+$/.test(value),
    "Le budget doit être un nombre",
  ),
  delay: z.enum(["asap", "one-month", "no-rush"]),
  details: limitedOptionalText(1200, "Le message est trop long"),
  website: z
    .string()
    .trim()
    .max(0, "Champ invalide")
    .optional(),
});

export const infosFormSchema = pcBlueprintBaseSchema
  .pick({
    planId: true,
    nom: true,
    prenom: true,
    email: true,
    telephone: true,
  })
  .refine((data) => data.telephone !== undefined, {
    path: ["telephone"],
    message: "Le numéro de téléphone est requis",
  });

export const configFormSchema = pcBlueprintBaseSchema
  .pick({
    usage: true,
    workDetails: true,
    ownedComponents: true,
    ownedComponentsDetails: true,
  })
  .superRefine(configConditionalValidation);

export const detailsBudgetFormSchema = pcBlueprintBaseSchema.pick({
  budget: true,
  delay: true,
});

export const lastWordFormSchema = pcBlueprintBaseSchema.pick({
  details: true,
  website: true,
});

export const pcBlueprintFormSchema = pcBlueprintBaseSchema.superRefine(
  configConditionalValidation,
);

export type PcBlueprintFormData = z.infer<typeof pcBlueprintFormSchema>;

export const stepSchemas = [
  infosFormSchema,
  configFormSchema,
  detailsBudgetFormSchema,
  lastWordFormSchema,
] as const;
