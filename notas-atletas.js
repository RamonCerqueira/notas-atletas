// Lista de atletas recebida pelo sistema
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

// Função responsável por calcular e exibir os resultados
function calcularMediaAtletas(listaAtletas) {

  // Percorre cada atleta da lista
  for (let i = 0; i < listaAtletas.length; i++) {

    let atleta = listaAtletas[i];

    // Cria uma cópia das notas para não alterar o array original
    let notasOrdenadas = atleta.notas.slice();

    // Ordena as notas em ordem crescente (numérica)
    notasOrdenadas.sort(function(a, b) {
      return a - b;
    });

    // Remove a menor e a maior nota
    let notasValidas = notasOrdenadas.slice(1, 4);

    // Soma das notas válidas
    let soma = 0;
    notasValidas.forEach(function(nota) {
      soma += nota;
    });

    // Cálculo da média
    let media = soma / notasValidas.length;

    // Exibição do resultado
    console.log("Atleta: " + atleta.nome);
    console.log("Notas Obtidas: " + notasOrdenadas.join(","));
    console.log("Média Válida: " + media);
    console.log(""); // Linha em branco para separar os atletas
  }
}

// Chamada da função
calcularMediaAtletas(atletas);
