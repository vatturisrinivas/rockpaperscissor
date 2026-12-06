
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/game";

export async function playGame(playerChoice) {

    try {

        const response = await fetch(`${API_URL}/play`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                playerChoice: playerChoice
            })

        });

        if (!response.ok) {
            throw new Error("Failed to communicate with the game server.");
        }

        const data = await response.json();

        return data;

    } catch (error) {

        console.error("Game API Error:", error);

        throw error;

    }

}
