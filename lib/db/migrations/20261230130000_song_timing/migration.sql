-- CreateTable
CREATE TABLE "SongTiming" (
    "songSlug" TEXT NOT NULL,
    "youtubeId" TEXT NOT NULL,
    "starts" DOUBLE PRECISION[],
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SongTiming_pkey" PRIMARY KEY ("songSlug")
);
