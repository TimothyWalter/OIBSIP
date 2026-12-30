package com.example.guessing;

public class RoundResult {
    private final int roundNumber;
    private final Difficulty difficulty;
    private final int secretNumber;
    private final int attemptsUsed;
    private final boolean won;
    private final int score;

    public RoundResult(int roundNumber, Difficulty difficulty, int secretNumber, int attemptsUsed, boolean won, int score) {
        this.roundNumber = roundNumber;
        this.difficulty = difficulty;
        this.secretNumber = secretNumber;
        this.attemptsUsed = attemptsUsed;
        this.won = won;
        this.score = score;
    }

    public int getRoundNumber() {
        return roundNumber;
    }

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public int getSecretNumber() {
        return secretNumber;
    }

    public int getAttemptsUsed() {
        return attemptsUsed;
    }

    public boolean isWon() {
        return won;
    }

    public int getScore() {
        return score;
    }
}
