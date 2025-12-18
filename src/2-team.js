// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
    constructor(name, position, jerseyNumber) {
        this.name = name;
        this.position = position;
        this.jerseyNumber = jerseyNumber;
    }
}

class Team {
    #starters;
    #bench;

    constructor(name) {
        this.name = name;
        this.#starters = [];
        this.#bench = [];
    }

    getStarters() {
        return this.#starters;
    }

    getBench() {
        return this.#bench;
    }

    addBenchPlayer(player) {
        this.#bench.push(player);
    }

    getPlayerCount() {
        return this.#starters.length + this.#bench.length;
    }

    moveToBench(name) {
        const index = this.#starters.findIndex((player) => player.name === name);

        if (index === -1) {
            return false;
        }

        this.#bench.push(...this.#starters.splice(index, 1));

        return true;
    }

    moveToStarters(name) {
        const index = this.#bench.findIndex(player => player.name === name);

        if (index === -1) {
            return false;
        }

        this.#starters.push(this.#bench.splice(index, 1)[0]);

        return true;
    }

}

module.exports = { Player, Team };

