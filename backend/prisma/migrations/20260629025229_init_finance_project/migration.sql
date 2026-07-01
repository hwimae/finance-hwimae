/*
  Warnings:

  - You are about to drop the `categories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `finance_ai_interactions` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `finance_categorization_feedback` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `finance_categorization_rules` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `finance_chat_messages` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `finance_chat_sessions` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `genres` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `movie_genres` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `movies` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ratings` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `stories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `story_chunks` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_reviews` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "finance_ai_interactions" DROP CONSTRAINT "finance_ai_interactions_userId_fkey";

-- DropForeignKey
ALTER TABLE "finance_categorization_feedback" DROP CONSTRAINT "finance_categorization_feedback_confirmedCategoryId_fkey";

-- DropForeignKey
ALTER TABLE "finance_categorization_feedback" DROP CONSTRAINT "finance_categorization_feedback_expenseId_fkey";

-- DropForeignKey
ALTER TABLE "finance_categorization_feedback" DROP CONSTRAINT "finance_categorization_feedback_suggestedCategoryId_fkey";

-- DropForeignKey
ALTER TABLE "finance_categorization_feedback" DROP CONSTRAINT "finance_categorization_feedback_userId_fkey";

-- DropForeignKey
ALTER TABLE "finance_categorization_rules" DROP CONSTRAINT "finance_categorization_rules_suggestedCategoryId_fkey";

-- DropForeignKey
ALTER TABLE "finance_categorization_rules" DROP CONSTRAINT "finance_categorization_rules_userId_fkey";

-- DropForeignKey
ALTER TABLE "finance_chat_messages" DROP CONSTRAINT "finance_chat_messages_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "finance_chat_sessions" DROP CONSTRAINT "finance_chat_sessions_userId_fkey";

-- DropForeignKey
ALTER TABLE "movie_genres" DROP CONSTRAINT "movie_genres_genreId_fkey";

-- DropForeignKey
ALTER TABLE "movie_genres" DROP CONSTRAINT "movie_genres_movieId_fkey";

-- DropForeignKey
ALTER TABLE "ratings" DROP CONSTRAINT "ratings_movieId_fkey";

-- DropForeignKey
ALTER TABLE "ratings" DROP CONSTRAINT "ratings_userId_fkey";

-- DropForeignKey
ALTER TABLE "stories" DROP CONSTRAINT "stories_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "story_chunks" DROP CONSTRAINT "story_chunks_storyId_fkey";

-- DropForeignKey
ALTER TABLE "user_reviews" DROP CONSTRAINT "user_reviews_storyId_fkey";

-- DropForeignKey
ALTER TABLE "user_reviews" DROP CONSTRAINT "user_reviews_userId_fkey";

-- DropTable
DROP TABLE "categories";

-- DropTable
DROP TABLE "finance_ai_interactions";

-- DropTable
DROP TABLE "finance_categorization_feedback";

-- DropTable
DROP TABLE "finance_categorization_rules";

-- DropTable
DROP TABLE "finance_chat_messages";

-- DropTable
DROP TABLE "finance_chat_sessions";

-- DropTable
DROP TABLE "genres";

-- DropTable
DROP TABLE "movie_genres";

-- DropTable
DROP TABLE "movies";

-- DropTable
DROP TABLE "ratings";

-- DropTable
DROP TABLE "stories";

-- DropTable
DROP TABLE "story_chunks";

-- DropTable
DROP TABLE "user_reviews";
