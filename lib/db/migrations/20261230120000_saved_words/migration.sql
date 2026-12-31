-- CreateTable
CREATE TABLE "SavedWord" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "songSlug" TEXT NOT NULL,
    "word" TEXT NOT NULL,
    "base" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "here" TEXT NOT NULL,
    "lineEs" TEXT NOT NULL,
    "lineEl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedWord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SavedWord_userId_songSlug_word_key" ON "SavedWord"("userId", "songSlug", "word");

-- AddForeignKey
ALTER TABLE "SavedWord" ADD CONSTRAINT "SavedWord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
