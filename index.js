//Exercicio 01
//Função que recebe uma string e retorna uma string
function gerarMensagem(nome) {
  return 'Olá ' + nome + ' !Bem vindo ao curso de node.js';
}

let mensagem = gerarMensagem('Enzo');
console.log(mensagem);

//Exercicio 02
//Função que recebe os dados de um aluno e retorna um json do tipo Aluno
function criarAluno(nome, idade, curso, serie) {
  return {
    nomeDOAluno: nome,
    idadeDOAluno: idade,
    cursoDOAluno: curso,
    serieDOAluno: serie,
  };
}

let aluno = criarAluno('Erick', 16, 'TDS', '2° ano');
console.log(aluno);
