import { prisma } from "../../app/shared/prisma";
import { randomUUID } from "crypto";

const GUEST_TTL_DAYS = 30;

export async function createGuestSession(): Promise<string> {
  const sessionId = randomUUID();
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + GUEST_TTL_DAYS);

  await prisma.guestSession.create({
    data: { sessionId, expiresAt },
  });

  return sessionId;
}

export async function getGuestSession(sessionId: string) {
  return prisma.guestSession.findUnique({
    where: { sessionId },
  });
}

export async function updateGuestAttribution(
  sessionId: string,
  attribution: Record<string, string>
): Promise<void> {
  await prisma.guestSession.update({
    where: { sessionId },
    data: { attribution },
  });
}
