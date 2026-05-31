import { nanoid } from 'nanoid';
import { createSharedDeal } from '@/lib/db/queries';

export async function buildShareLink(data) {
    const id = nanoid(8);

    await createSharedDeal({
        id,
        ...data,
        expiresAt: new Date(Date.now() + 4 * 60 * 60 * 1000),
    });

    return `${process.env.NEXT_PUBLIC_APP_URL}/deal/${id}`;
}