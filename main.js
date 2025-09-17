var cep = document.getElementById("cep")
cep.addEventListener("input", function () {
    var limpar = cep.value.replace(/\D/g, "").substring(0, 8)
    debugger
    var numerosarray = limpar.split("")
    var formatado = ""

    if (numerosarray.length > 0) {
        formatado += `${numerosarray.slice(0, 2).join("")}.`
    }

    if (numerosarray.length > 2) {
        formatado += `${numerosarray.slice(2, 5).join("")}-`
    }

    if (numerosarray.length > 5) {
        formatado += `${numerosarray.slice(5, 8).join("")}`
    }

    cep.value = formatado;
})

var cpf = document.getElementById("cpf")
cpf.addEventListener("input", function () {
    var limpar = cpf.value.replace(/\D/g, "").substring(0, 11)
    var numerosarray = limpar.split("")
    var formatado = ""

    if (numerosarray.length > 0) {
        formatado += `${numerosarray.slice(0, 3).join("")}.`
    }

    if (numerosarray.length > 3) {
        formatado += `${numerosarray.slice(3, 6).join("")}.`
    }

    if (numerosarray.length > 6) {
        formatado += `${numerosarray.slice(6, 9).join("")}`
    }

    if (numerosarray.length > 6) {
        formatado += `-${numerosarray.slice(9, 11).join("")}`
    }

    cpf.value = formatado
})

var telefone = document.getElementById("telefone")
telefone.addEventListener("input", function () {
    var limpar = telefone.value.replace(/\D/g, "").substring(0, 11)
    debugger
    var numerosarray = limpar.split("")
    var formatado = ""

    if (numerosarray.length > 0) {
        formatado += `(${numerosarray.slice(0, 2).join("")})`
    }

    if (numerosarray.length > 2) {
        formatado += ` ${numerosarray.slice(2, 7).join("")}`
    }

    if (numerosarray.length > 7) {
        formatado += `-${numerosarray.slice(7, 11).join("")}`
    }

    telefone.value = formatado
})


var cnpj = document.getElementById("cnpj")
cnpj.addEventListener("input", function () {
    var limpar = cnpj.value.replace(/\D/g, "").substring(0, 14)
    var numerosarray = limpar.split("")
    var formatado = ""

    if (numerosarray.length > 0) {
        formatado += `${numerosarray.slice(0, 2).join("")}.`
    }

    if (numerosarray.length > 2) {
        formatado += `${numerosarray.slice(2, 5).join("")}.`
    }

    if (numerosarray.length > 5) {
        formatado += `${numerosarray.slice(5, 8).join("")}.`
    }

    if (numerosarray.length > 8) {
        formatado += `/${numerosarray.slice(8, 12).join("")}`
    }

    if (numerosarray.length > 12) {
        formatado += `-${numerosarray.slice(12, 14).join("")}`
    }

    cnpj.value = formatado
})


var codigo = document.getElementById("codigo")
codigo.addEventListener("input", function () {
    var limpar = codigo.value.replace(/\D/g, "").substring(0, 12)
    var numerosarray = limpar.split("")
    var formatado = ""

    if (numerosarray.length > 0) {
        formatado += `${numerosarray.slice(0, 2).join("")}_`
    }

    if (numerosarray.length > 2) {
        formatado += `${numerosarray.slice(2, 4).join("")}//`
    }

    if (numerosarray.length > 4) {
        formatado += `${numerosarray.slice(4, 7).join("")}-`
    }

    if (numerosarray.length > 7) {
        formatado += `${numerosarray.slice(7, 10).join("")}9`
    }

    if (numerosarray.length > 9) {
        formatado += `.${numerosarray.slice(9, 12).join("")}`
    }

    codigo.value = formatado
})

botao.addEventListener("click", function()
{
    alert("Seu Formulario foi enviado com sucesso!! ")
})
