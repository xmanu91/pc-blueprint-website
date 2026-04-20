import { z } from "zod";

const requiredText = (message: string) => z.string().trim().min(1, message);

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
  nom: requiredText("Le nom est requis"),
  prenom: requiredText("Le prénom est requis"),
  email: z.email("Email invalide"),
  telephone: z
    .number({ error: "Le numéro de téléphone doit être un nombre" })
    .int("Le numéro de téléphone doit être un nombre entier")
    .positive("Le numéro de téléphone doit être positif")
    .optional(),
  usage: z.enum(["professionnel", "bureautique", "gaming"]),
  workDetails: z.string().trim().optional(),
  ownedComponents: z.enum(["all", "some", "none"]),
  ownedComponentsDetails: z.string().trim().optional(),
  budget: requiredText("Le budget est requis").refine(
    (value) => /^\d+$/.test(value),
    "Le budget doit être un nombre",
  ),
  delay: z.enum(["asap", "one-month", "no-rush"]),
  details: z.string().trim().optional(),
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
