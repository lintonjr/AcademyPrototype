// src/card.ts
import { Prototype } from "./prototype";

export type Rarity = "COMMON" | "UNCOMMON" | "RARE" | "MYTHIC";

export interface CardProps {
    id: string;        // id único da cópia física
    name: string;      // nome da carta
    setName: string;   // coleção
    manaCost: number;  // custo (ou custo de energia, etc.)
    rarity: Rarity;
    attack: number;
    defense: number;
    isFoil: boolean;
    owner?: string;    // dono da carta
    keywords: string[]; // habilidades / palavras-chave
}

// Classe que representa uma carta e implementa Prototype
export class Card implements Prototype<Card> {
    private props: CardProps;

    constructor(props: CardProps) {
        this.props = props;
    }

    // Padrão Prototype: devolve uma cópia independente desta carta
    clone(): Card {
        return new Card({
            ...this.props,
            // garante que o array não seja compartilhado
            keywords: [...this.props.keywords],
        });
    }

    // Método helper: clone com alterações (prático pra criar cartas de jogadores)
    withChanges(changes: Partial<CardProps>): Card {
        return new Card({
            ...this.props,
            ...changes,
            keywords: changes.keywords
                ? [...changes.keywords]
                : [...this.props.keywords],
        });
    }

    // Só pra debug bonito
    describe(): void {
        const lines: string[] = [
            `ID........: ${this.props.id}`,
            `Nome......: ${this.props.name}`,
            `Coleção...: ${this.props.setName}`,
            `Custo.....: ${this.props.manaCost}`,
            `Raridade..: ${this.props.rarity}`,
            `Ataque....: ${this.props.attack}`,
            `Defesa....: ${this.props.defense}`,
            `Foil......: ${this.props.isFoil ? "Sim" : "Não"}`,
            `Dono......: ${this.props.owner ?? "Nenhum"}`,
            `Keywords..: ${this.props.keywords.join(", ") || "Nenhuma"}`,
        ];

        console.log("=== CARD ===");
        console.log(lines.join("\n"));
        console.log("============\n");
    }
}
