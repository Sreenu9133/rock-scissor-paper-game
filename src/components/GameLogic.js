export const choices = ["Rock", "Paper", "Scissors"];

export const getComputerChoice = () => {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
};

export const determineWinner = (user, comp) => {
    if (user === comp) return "Tie";
    if (
        (user === "Rock" && comp === "Scissors") ||
        (user === "Paper" && comp === "Rock") ||
        (user === "Scissors" && comp === "Paper")
    ) {
        return "User";
    }
    return "AI";
};