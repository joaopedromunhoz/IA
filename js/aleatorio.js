const nomes = ["cleitoinho santos", "felca", "Maria cabritinha", "claudevasco", "nego ney", "cristian", "Gabriel"];

export function aleatorio (lista){
    const posicao = Math.floor(Math.random()* lista.length);
    return lista[posicao];
}

export const nome = aleatorio(nomes)