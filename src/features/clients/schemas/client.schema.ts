import { z } from 'zod';

export const clientSchema = z.object({
  name: z.string().trim().min(1, '이름을 입력해 주세요.'),
  phone: z.string(),
  email: z.email('올바른 이메일 형식이 아닙니다.').or(z.literal('')),
  memo: z.string(),
});

export type ClientFormValues = z.infer<typeof clientSchema>;
