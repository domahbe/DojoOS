import { z } from 'zod';

export const organisationSchema = z.object({
  name: z.string().min(1, 'Name ist erforderlich'),
  settingsJson: z.record(z.unknown()).optional(),
});

export type OrganisationInput = z.infer<typeof organisationSchema>;

