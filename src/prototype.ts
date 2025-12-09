// Interface genérica para objetos que podem ser clonados
export interface Prototype<T> {
    clone(): T;
}
