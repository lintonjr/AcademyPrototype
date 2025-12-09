import { Card } from "./card";

function generateId(prefix: string): string {
    const random = Math.floor(Math.random() * 1_000_000)
        .toString()
        .padStart(6, "0");
    return `${prefix}-${random}`;
}

function main() {
    // 1) Criamos um protótipo base de carta
    const fireDragonPrototype = new Card({
        id: "TEMPLATE-DRAGON", // id só do template (não será usado na prática)
        name: "Eternal Flame Dragon",
        setName: "Mercadia Origins",
        manaCost: 6,
        rarity: "MYTHIC",
        attack: 8,
        defense: 6,
        isFoil: false,
        owner: undefined,
        keywords: ["Flying", "Haste", "Fire Breath"],
    });

    console.log("Protótipo base:");
    fireDragonPrototype.describe();

    // 2) Geramos cartas reais para jogadores usando o Prototype

    const cardForLinton = fireDragonPrototype.withChanges({
        id: generateId("CARD"),
        owner: "Linton Junior",
    });

    const cardForMaria = fireDragonPrototype.withChanges({
        id: generateId("CARD"),
        owner: "Maria",
        isFoil: true, // versão foil pra Maria
    });

    const cardForJoao = fireDragonPrototype.withChanges({
        id: generateId("CARD"),
        owner: "João",
        attack: 9, // buffada
        keywords: ["Flying", "Haste", "Fire Breath", "Promo Edition"],
    });

    console.log("Cartas criadas a partir do protótipo:");
    cardForLinton.describe();
    cardForMaria.describe();
    cardForJoao.describe();

    // 3) Mostrando que o protótipo não é afetado pelas alterações das cópias
    console.log("Alterando APENAS a carta do João (adicionando keyword)...\n");

    // aqui usamos clone de verdade: clonar o João e modificar
    const cardForJoaoSigned = cardForJoao.withChanges({
        keywords: [...cardForJoao["props"].keywords, "Signed by Artist"],
    });

    console.log("Protótipo (não deve ter a nova keyword):");
    fireDragonPrototype.describe();

    console.log("Carta original do João:");
    cardForJoao.describe();

    console.log("Carta do João assinada:");
    cardForJoaoSigned.describe();
}

main();
