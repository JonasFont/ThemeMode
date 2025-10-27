import React, { useState } from "react";

export default function ThemeSwitch(){
  const [darkMode, setDarkMode] = useState(true) //O estado atual da viriavel e false
    //Para fazer a troca de valor voce precisa chamar o ação de troca
    //O responsavel por isso e o setDarkMode
    //Ou seja darkMode = Variavel/Estado
    //SetDarkMode = Ação de troca de estado

    const toggleTheme = () => {
        setDarkMode(!darkMode) //Função resposavel por fazer o pedido de troca
    }
    //Estiliação da PageStyle
    const pageStyle = {
        height: '100vh', //Altura total da div
        witdh: '100%', //Largura da DIV
        position: 'relative',
        backgroundColor: darkMode ? "#fff" : '#000', //Difini se o modo for True será claro e False escuro
        color: darkMode ? "#000" : "#fff", //mesma coisa do fundo so com a cor das letras
        display: 'flex', //Determina que a pagina pode sofre alterações flexiveis
        flexDirection: 'column', //Determina que os arquivos fiquem em colunas
        alignItems: 'center',  //Alinha os itens ao centro na vertical
        justifyContent: 'center', //Alinha os itens ao centro na horizontal
        transition: 'backgroud-color 0.6 ease, color 0.6 ease' //Faz a questao da animação de transição
    }// npm start
    //Estilização do ButtonStyle
    const buttonStyle = {
        position: 'absolute', //Absolute faz com que o botão va full para esquerda
        top: '1px', //Espaçamento ao top da div ou body
        right: '10px', //Posição relativa ao lado direito da pagina
        backgroundColor: darkMode ? "#fff" : '#000', //Define a cor do botão de acordo com o estado
        color: darkMode ? "#000" : '#fff', //Define a cor das letra de acordo com o estado do darkMode
        border: 'none', //Define que o button não tera bordas
        padding: '5px 10px', //Espaçamento interno o primeiro valor se refere a largura e segundo a altura
        borderRadius: '12px', //Difinite o arredondamento da borda do button
        cursor: 'pointer', //Define que quando o cursor passar por cima sera alterado para o pointer
        marginTop: '30px', //Distancia em relação ao top da div ou body
        fontSize: '16px', //Tamanho da fonte das letras
        transition: 'all 0.4 ease', //Animação de transição 
        boxShadow: darkMode ? //Função responsavel por inserir sobreamento no botão 
        '0 0 15px rgba(255,255,255,0.3)' :
        '0 0 15px rgba(0, 0, 0, 0, 0.3)',
    }
    const iconStyle = {
        fontSize: '80px', //Determina o tamanho das letras
        transition: 'transform 2 ease', //Tempo que animação vai demorar
        transform: darkMode ? 'rotate(360deg)' : 'rotate(0deg)',  //Rotaciona os objetos
    }
    //Return responsavel por criar o HTML
    return(
        <div style={pageStyle}>
            <button onClick={toggleTheme} style={buttonStyle}>Alterar Tema</button>

            <div style={iconStyle}>{darkMode ? "☀️" : "🌙"}</div>
                <h1>{darkMode ? "Modo Claro Ativado" : "Modo Escuro Ativado"}</h1>
        </div>
    )
    //? Operador Ternário em JavaScript resumindo e uma forma de encurta o if/else
    //condiação ? valorVerdareiro : valor False
    
}