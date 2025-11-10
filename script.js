
  const texto = "Ana Clara Matias Vieira";
  const elemento = document.getElementById("Escrita");
  let cont = 0;

  function digitar() {
    if (cont < texto.length) {
      elemento.innerHTML += texto.charAt(cont);
      cont++;
      setTimeout(digitar, 100);
    }
  }

  digitar();    

  let botao = document.getElementById("switch")
  function dark(){
    if(botao.checked){
      document.body.classList.add("darkmode")
      localStorage.setItem("Modo", "escuro")
    }
    else{
      document.body.classList.remove("darkmode")
      localStorage.setItem("Modo","claro")
    }
  }

  addEventListener("DOMContentLoaded", ()=>{
    let status = localStorage.getItem("Modo")
    if(status === "escuro"){
      botao.checked = true
    }
    else {
      botao.checked = false
    }
    dark()
  })
  
      addEventListener("DOMContentLoaded", () => {
      let balao = document.getElementById('balao');
      balao.classList.add('descer');

      // Espera o balão terminar de descer (2.5s) e depois inicia a flutuação
      setTimeout(() => {
        balao.classList.add('flutuando');
      }, 2500);
    }); 
    function nome(){
      var nome = document.getElementById("nome").value
     
  }
  
    function mascara_telefone ()
    {
       //limitador
        var tel = document.getElementById("telefone").value
        console.log(tel)
        tel=tel.slice(0,14) 
       
        //máscara
        var tel_formatado = document.getElementById("telefone").value
        if (tel_formatado[0]!="(" && tel_formatado[0]!=undefined)
        {
            document.getElementById("telefone").value="("+tel_formatado[0];
        }

        if (tel_formatado[3]!=")" && tel_formatado[3]!=undefined )
        {
                document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
        }

        if (tel_formatado[9]!="-" && tel_formatado[9]!=undefined)
        {
                document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
        }
    }  
