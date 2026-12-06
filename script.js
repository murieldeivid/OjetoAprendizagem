const components = [
 {name:"Monitor",type:"externo",symbol:"🖥️",short:"Apresenta as informações na tela.",description:"O monitor é a tela do computador. Ele mostra textos, imagens, vídeos e os resultados das tarefas realizadas.",tip:"Exemplo: é no monitor que você visualiza uma página da internet ou um documento."},
 {name:"Teclado",type:"externo",symbol:"⌨️",short:"Permite digitar textos e comandos.",description:"O teclado é usado para inserir letras, números, símbolos e comandos no computador.",tip:"Exemplo: você usa o teclado para escrever uma mensagem ou pesquisar algo."},
 {name:"Mouse",type:"externo",symbol:"🖱️",short:"Controla o ponteiro na tela.",description:"O mouse é um dispositivo que permite movimentar o ponteiro, selecionar itens, clicar e arrastar elementos na tela.",tip:"Exemplo: você usa o mouse para abrir uma pasta ou selecionar um botão."},
 {name:"Gabinete",type:"externo",symbol:"🗄️",short:"Abriga e protege vários componentes internos.",description:"O gabinete é a estrutura que abriga e protege peças importantes do computador, como placa-mãe, processador, memória e armazenamento.",tip:"Importante: gabinete não é a mesma coisa que CPU. CPU é outro nome para o processador."},
 {name:"Placa-mãe",type:"interno",symbol:"▦",short:"Conecta os componentes do computador.",description:"A placa-mãe é a principal placa do computador. Ela permite a comunicação entre componentes como processador, memória RAM e unidades de armazenamento.",tip:"Pense nela como uma base que conecta diferentes peças para que trabalhem juntas."},
 {name:"Processador (CPU)",type:"interno",symbol:"▣",short:"Executa instruções e processa dados.",description:"O processador, também chamado de CPU, executa instruções e realiza operações necessárias para o funcionamento dos programas.",tip:"Ele é frequentemente chamado de “cérebro” do computador, como uma comparação didática."},
 {name:"Memória RAM",type:"interno",symbol:"▤",short:"Mantém temporariamente dados em uso.",description:"A memória RAM guarda temporariamente dados e instruções que o computador está utilizando naquele momento. Seu conteúdo é perdido quando o computador é desligado.",tip:"Ela ajuda o computador a trabalhar com programas e tarefas que estão abertos."},
 {name:"SSD",type:"interno",symbol:"▰",short:"Armazena arquivos e programas.",description:"O SSD é uma unidade de armazenamento. Nele ficam guardados o sistema operacional, programas, documentos, fotos e outros arquivos, mesmo quando o computador está desligado.",tip:"Diferentemente da memória RAM, o SSD mantém os dados armazenados sem energia."}
];
const grid=document.getElementById("componentGrid");
function renderCards(filter="todos"){
 grid.innerHTML="";
 components.filter(c=>filter==="todos"||c.type===filter).forEach((c)=>{
  const card=document.createElement("article");card.className="component-card";
  card.innerHTML=`<div class="component-visual" aria-hidden="true">${c.symbol}</div><div class="card-meta">${c.type==="externo"?"Componente externo":"Componente interno"}</div><h3>${c.name}</h3><p>${c.short}</p><button class="detail-button" type="button">Ver explicação →</button>`;
  card.querySelector("button").addEventListener("click",()=>openDetail(c));grid.appendChild(card);
 });
}
renderCards();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-pressed","false")});
 btn.classList.add("active");btn.setAttribute("aria-pressed","true");renderCards(btn.dataset.filter);
}));
const dialog=document.getElementById("detailDialog");
function openDetail(c){
 document.getElementById("detailSymbol").textContent=c.symbol;
 document.getElementById("detailCategory").textContent=c.type==="externo"?"COMPONENTE EXTERNO":"COMPONENTE INTERNO";
 document.getElementById("detailTitle").textContent=c.name;
 document.getElementById("detailDescription").textContent=c.description;
 document.getElementById("detailTip").textContent=c.tip;
 dialog.showModal();
}
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});

const questions=[
 {q:"Qual componente apresenta textos, imagens e vídeos?",a:["Monitor","Teclado","Placa-mãe"],correct:0,why:"O monitor exibe visualmente as informações do computador."},
 {q:"Qual componente é usado para digitar letras e números?",a:["Mouse","Teclado","SSD"],correct:1,why:"O teclado permite inserir letras, números, símbolos e comandos."},
 {q:"Qual componente conecta várias peças do computador?",a:["Memória RAM","Monitor","Placa-mãe"],correct:2,why:"A placa-mãe conecta os componentes e permite a comunicação entre eles."},
 {q:"Qual componente executa instruções e processa dados?",a:["Processador (CPU)","Gabinete","Mouse"],correct:0,why:"O processador executa instruções e operações necessárias aos programas."},
 {q:"Qual componente guarda arquivos mesmo quando o computador está desligado?",a:["Memória RAM","SSD","Monitor"],correct:1,why:"O SSD armazena arquivos e programas de forma permanente."}
];
let current=0,score=0,answered=false;
const questionText=document.getElementById("questionText"),answers=document.getElementById("answers"),feedback=document.getElementById("feedback"),nextButton=document.getElementById("nextButton");
function showQuestion(){
 answered=false;nextButton.disabled=true;feedback.textContent="";feedback.className="quiz-feedback";
 document.getElementById("questionCounter").textContent=`Questão ${current+1} de ${questions.length}`;
 document.getElementById("progressBar").style.width=`${((current+1)/questions.length)*100}%`;
 const q=questions[current];questionText.textContent=q.q;answers.innerHTML="";
 q.a.forEach((answer,index)=>{const b=document.createElement("button");b.className="answer";b.type="button";b.textContent=answer;b.addEventListener("click",()=>chooseAnswer(index));answers.appendChild(b)});
}
function chooseAnswer(index){
 if(answered)return;answered=true;const q=questions[current];const buttons=[...answers.querySelectorAll("button")];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong")});
 if(index===q.correct){score++;feedback.textContent="Correto! "+q.why;feedback.classList.add("good")}
 else{feedback.textContent="Ainda não. "+q.why;feedback.classList.add("bad")}
 nextButton.disabled=false;nextButton.textContent=current===questions.length-1?"Ver resultado":"Próxima questão →";
}
nextButton.addEventListener("click",()=>{if(!answered)return;if(current<questions.length-1){current++;showQuestion()}else showResult()});
function showResult(){
 document.querySelector(".quiz-card").hidden=true;const result=document.getElementById("resultCard");result.hidden=false;
 document.getElementById("resultTitle").textContent=score>=4?"Muito bem!":"Continue praticando!";
 document.getElementById("resultText").textContent=`Você acertou ${score} de ${questions.length} questões. ${score===questions.length?"Excelente! Você demonstrou que compreendeu os conceitos apresentados.":"Se quiser, revise os cartões dos componentes e tente novamente."}`;
 result.scrollIntoView({behavior:"smooth",block:"center"});
}
document.getElementById("restartButton").addEventListener("click",()=>{current=0;score=0;document.querySelector(".quiz-card").hidden=false;document.getElementById("resultCard").hidden=true;showQuestion();document.getElementById("atividade").scrollIntoView({behavior:"smooth"})});
showQuestion();
