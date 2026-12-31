"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

interface DeleteWordParams {
  songSlug: string;
  word: string;
}

export const deleteWord = async ({ songSlug, word }: DeleteWordParams) => {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.savedWord.deleteMany({
    where: { userId: session.user.id, songSlug: String(songSlug), word: String(word) },
  });

  revalidatePath("/[locale]/(main)/letras", "page");
};
