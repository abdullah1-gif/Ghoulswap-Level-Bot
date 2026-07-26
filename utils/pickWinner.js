module.exports = (participants, winnerCount) => {

    const users = [...participants];

    const winners = [];

    while (users.length > 0 && winners.length < winnerCount) {

        const index = Math.floor(
            Math.random() * users.length
        );

        winners.push(users[index]);

        users.splice(index, 1);

    }

    return winners;

};