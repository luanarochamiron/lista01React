/*12) Calcular idade aproximada
Crie:
anoNascimento = 2000
anoAtual = 2026
Mostre:
Idade aproximada: 26 anos*/

function App12(){
    const anoNascimento= 2000
    const anoAtual= 2026
    const resultado= anoAtual - anoNascimento
    return(
        <p>Idade aproximada: {resultado}</p>
    )
}
 export default App12