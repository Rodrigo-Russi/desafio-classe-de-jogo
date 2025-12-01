class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo.toLowerCase(); // normaliza o texto
    }

    atacar() {
        const ataques = {
            mago: "magia",
            guerreiro: "espada",
            monge: "artes marciais",
            ninja: "shuriken"
        };

        const ataqueEscolhido = ataques[this.tipo] || "um ataque desconhecido";

        console.log(`O ${this.tipo} ${this.nome} atacou usando ${ataqueEscolhido}.`);
    }
}

// Exemplos:
const heroi1 = new Heroi("Ricardo", 30, "Mago");
const heroi2 = new Heroi("Breno", 25, "Ninja");
const heroi3 = new Heroi("Luigi", 19, "guerreiro");

heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
