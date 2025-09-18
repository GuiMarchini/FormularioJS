let cep = document.getElementById("inp-cep");

cep.addEventListener("input", mascara_cep);

function mascara_cep () {
    let CEP = document.getElementById("inp-cep").value;
    CEP = CEP.slice(0,10);
    document.getElementById("inp-cep").value = CEP;

    if (CEP[2] != ".") 
        {
        if (CEP[2] != undefined) 
            {
                document.getElementById("inp-cep").value = CEP.slice(0,2) + "." + CEP[2];
            }
    }

    if (CEP[6] != "-") 
        {
        if (CEP[6] != undefined) 
            {
                document.getElementById("inp-cep").value = CEP.slice(0,6) + "-" + CEP[6];
            }
    }
}

let cpf = document.getElementById("inp-cpf");

cpf.addEventListener("input", mascara_cpf);

function mascara_cpf () {
    let CPF = document.getElementById("inp-cpf").value;
    CPF = CPF.slice(0,14);
    document.getElementById("inp-cpf").value = CPF


if (CPF[3]!=".")
    {
    if (CPF[3]!=undefined)
      {
      document.getElementById("inp-cpf").value = CPF.slice(0,3) + "." + CPF[3];
      }
}
  
  if (CPF[7]!=".")
    {
    if (CPF[7]!=undefined)
      {
      document.getElementById("inp-cpf").value = CPF.slice(0,7) + "." + CPF[7];
      }
}
    
  if (CPF[11]!="-")
    {
    if (CPF[11]!=undefined)
      {
      document.getElementById("inp-cpf").value = CPF.slice(0,11) + "-" + CPF[11];
      }
}
  
}


let telefone = document.getElementById("inp-telefone");

telefone.addEventListener("input", mascara_telefone);

function mascara_telefone () {
  let TELEFONE = document.getElementById("inp-telefone").value;
  TELEFONE = TELEFONE.slice(0,16)
  document.getElementById("inp-telefone").value = TELEFONE;
  
  if (TELEFONE[0]!="(")
  {
    if (TELEFONE[0]!=undefined)
    {
      document.getElementById("inp-telefone").value = TELEFONE.slice(0,0) + "(" + TELEFONE[0];
    }
  }
  
  if (TELEFONE[3]!=")")
  {
    if (TELEFONE[3]!=undefined)
    {
      document.getElementById("inp-telefone").value = TELEFONE.slice(0,3) + ") " + TELEFONE[3] + " ";
    }
  }
  
  
  
    if (TELEFONE[11]!="-")
  {
    if (TELEFONE[11]!=undefined)
    {
      document.getElementById("inp-telefone").value = TELEFONE.slice(0,11) + "-" + TELEFONE[11];
    }
  }
  
}


let cnpj = document.getElementById("inp-cnpj");

cnpj.addEventListener("input", mascara_cnpj)
function mascara_cnpj (){
  let CNPJ = document.getElementById("inp-cnpj").value
  CNPJ = CNPJ.slice(0,18)
  document.getElementById("inp-cnpj").value = CNPJ

  if (CNPJ[2]!="."){
    if (CNPJ[2]!=undefined){
      document.getElementById("inp-cnpj").value = CNPJ.slice(0,2) + "." + CNPJ[2];
    }
  }

  if (CNPJ[6]!="."){
    if (CNPJ[6]!=undefined){
      document.getElementById("inp-cnpj").value = CNPJ.slice(0,6) + "." + CNPJ[6];
    }
  }

  if (CNPJ[10]!="/"){
    if (CNPJ[10]!=undefined){
      document.getElementById("inp-cnpj").value = CNPJ.slice(0,10) + "/" + CNPJ[10];
    }
  }

  if (CNPJ[15]!="-"){
    if (CNPJ[15]!=undefined){
      document.getElementById("inp-cnpj").value = CNPJ.slice(0,15) + "-" + CNPJ[15];
    }
  }
}


  let codigo = document.getElementById("inp-codigo");

codigo.addEventListener("input", mascara_codigo)
function mascara_codigo (){
  let CODIGO = document.getElementById("inp-codigo").value
  CODIGO = CODIGO.slice(0,20)
  document.getElementById("inp-codigo").value = CODIGO

  if (CODIGO[2]!="_"){
    if (CODIGO[2]!=undefined){
      document.getElementById("inp-codigo").value = CODIGO.slice(0,2) + "_" + CODIGO[2];
    }
  }

  if (CODIGO[5]!="/"){
    if (CODIGO[5]!=undefined){
      document.getElementById("inp-codigo").value = CODIGO.slice(0,5) + "//" + CODIGO[5];
    }
  }

  if (CODIGO[10]!="-"){
    if (CODIGO[10]!=undefined){
      document.getElementById("inp-codigo").value = CODIGO.slice(0,10) + "-" + CODIGO[10];
    }
  }

  if (CODIGO[14]!="."){
    if (CODIGO[14]!=undefined){
      document.getElementById("inp-codigo").value = CODIGO.slice(0,14) + ".9." + CODIGO[14];
    }
  }
}

let aviso = document.getElementById("fundo-aviso");
let abrir = document.getElementById("btn-enviar");
let fechar = document.getElementById("btn-fechar");
let form = document.getElementById("form-grid");

form.addEventListener("submit", function(e){
  e.preventDefault();
  aviso.style.display = "block";
  form.reset();
});

abrir.onclick = function (){
  aviso.style.display = "block"
}

fechar.onclick = function (){
  aviso.style.display = "none"
  
}