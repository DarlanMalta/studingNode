//O readline é um módulo nativo do Node que cria uma interface de leitura e escrita no terminal
import readline from "node:readline"
//estrutura base, quase sempre usada
const rl = readline.createInterface({
    input: process.stdin, // de onde VEM os dados, usuário digita
    output: process.stdout // de onde VÃO os dados, aparece no terminal
}
)

// O rl é a interface, e todos os métodos e eventos partem dela.
// concatenei várias rl.questions
// rl.question("Qual o seu Nome? ", (nome) => {
//     console.log(nome)

//     rl.question("Qual sua Cidade? ", (cidade) => {
//         console.log(cidade)

//         rl.question("Qual a sua Idade? ", (idade) => {
//             console.log(idade)
//             console.log(`Resumo das informações
//                 -------------
//                 Nome: ${nome}
//                 Cidade: ${cidade}
//                 Idade: ${idade}`)
//                 rl.close()})
//             })
            
//   rl.on("close", ()=>{
//     process.exit(0)
//   })
// })

//MÓDULO READLINE
// .question() → faz UMA pergunta e espera UMA resposta
// .on("line") → fica escutando TUDO que o usuário digita, indefinidamente

const tasks = []
console.log("Comandos: Add|List|Sair")

rl.on('line', (comando)=>{
    if(comando==="Add"){
    rl.question("Qual tarefa deseja adicionar?", (answer)=>{
     tasks.push(answer)
       console.log("Tarefa adicionada!") 
    })
    }else if(comando ==="List"){
        tasks.forEach((CurrentTask, index)=>{
            console.log (`${index + 1} -${CurrentTask}`)
        }
        
)}
else if(comando==="Sair"){
   rl.close()
}
else{
    console.log("Comando Inexistente")
}})

rl.on("close", () => {
    console.log("Até logo!")
    process.exit(0)
})