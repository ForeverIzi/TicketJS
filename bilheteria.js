console.log("=== Bilheteria de Cinema ===");

let closeApp = false;

const userName = prompt("Digite seu nome: ") || ("sem nome");
console.log(`Usuário: ${userName}`);

const perfil = parseInt(prompt("Insira seu perfil: \n1 - Cliente \n2 - Atendente"));
if (perfil === 1) {
  console.log("Perfil: Cliente");
} else if (perfil === 2) {
  closeApp = true;
  console.log("Perfil: inválido. Encerrando...");
} else {
  closeApp = true;
  console.log("Perfil inválido. Encerrando...");
}

if (closeApp) {
  console.log("Encerrando...");
} else {
  const movieName = prompt("Insira o nome do Filme: ");
  if (!movieName) {
    closeApp = true;
    console.log("Nome do Filme inválido. Encerrando...");
  } else {
    console.log(`Filme: ${movieName}`);

    const movieType = parseInt(prompt("Qual gênero do Filme? \n1 - Ação \n2 - Terror \n3 - Outros"));
    let movieTypeName = "Outros";
    if (!movieType || movieType < 1 || movieType > 3) {
      closeApp = true;
      console.log("Gênero inválido. Encerrando...");
    } else {

      const age = parseInt(prompt("Digita sua idade (0 - 120): "));
      if (isNaN(age) || age < 0 || age > 120) {
        closeApp = true;
        console.log("Idade inválida. Encerrando...");
      } else {
      console.log(`Idade: ${age}`);

      if (movieType === 1 && age >= 18) {
        console.log("Gênero: Ação");
        movieTypeName = "Ação";
      } else if(movieType === 2 && age >= 16) {
        console.log("Gênero: Terror");
        movieTypeName = "Terror";
      } else if(movieType === 3) {
        console.log("Gênero: Outros");
      } else {
        closeApp = true;
        if (movieType === 1) {
          console.log("Gênero: Ação");
        } else if (movieType === 2) {
          console.log("Gênero: Terror");
        }
        console.log("Sem requisitos de idade. Encerrando...")
      }
    
      const movieTime = parseInt(prompt("Insira o horário do filme: (0-23)"));
      if (!movieTime || movieTime > 23) {
        closeApp = true;
        console.log("Gênero inválido. Encerrando...");  
      } else {
        let period, basePrice;

        if (movieTime >= 0 && movieTime <= 5) {
          period = "Madrugada";
          basePrice = 16;
        } else if (movieTime >= 6 && movieTime <= 12) {
          period = "Manhã";
          basePrice = 18;
        } else if (movieTime >= 13 && movieTime <= 17) {
          period = "Tarde";
          basePrice = 22;
        } else {
          period = "Noite";
          basePrice = 28;
        }

        console.log(`Horário: ${movieTime}h | Período: ${period} | Preço base: R$${basePrice.toFixed(2)}`)

        const hasCard = prompt("Possui carteirinha? (S/N)").toLowerCase();
        let ticketPrice;

        if (!hasCard || (hasCard !== "s" && hasCard !== "n")) {
          closeApp = true;
          console.log("Entrada incorreta. Encerrando...")
        } else {
          if (hasCard === "s") {
            let discount;
            if (age <= 12 || age >= 60) {
              discount = basePrice / 2;
              ticketPrice = discount;
              console.log(`Preço do Ingresso com desconto: R$${ticketPrice}`);
            }
          } else {
            ticketPrice = basePrice;
            console.log(`Preço do Ingresso: R$${ticketPrice}`)
          }
        }

        const combo = parseInt(prompt("Digite qual combo você deseja: \n1 - Pipoca + Refri R$ 15,00 \n2 - Pipoca Grande + 2 Refri + Fini R$ 25,00 \n3 - Fini + Refri R$ 9,99 \n4 - Sem combo"));
        let comboPrice, comboName;
        if (!combo || (combo !== 1 && combo !== 2 && combo !== 3 && combo !== 4)) {
          closeApp = true;
          console.log("Opção inválida. Encerrando...")
        } else {

          switch (combo) {
            case 1:
              comboPrice = 15;
              comboName =  "Pipoca + Refri";
              break;
              
            case 2:
              comboPrice = 25;
              comboName = "Pipoca Grande + 2 Refri + Fini";
              break;
            
            case 3:
              comboPrice = 9.99;
              comboName = "Fini + Refri"
              break;
            
            default:
              comboPrice = 0;
              comboName = "Sem combo";
              break;
          }
          console.log(`Combo: ${comboName} | Preço do Combo: R$${comboPrice}`);

        }
        const cupom = prompt("Caso possua, insira o cupom de desconto: \nCaso não possua, deixe em branco: ")

        let cupomDiscount = 0;
        let cupomName = "Nenhum";

        if (cupom) {
            if (cupom.toUpperCase() === "NOITE10" && period == "Noite") {
              cupomDiscount = ticketPrice * 0.1;
              cupomName = "10% OFF no período da noite. (NOITE10)";
            } else if (cupom.toUpperCase() === "FILME5") {
              cupomDiscount = 5;
              cupomName = "Desconto fixo de R$5,00 em qualquer filme (FILME5)";
            }
          }

        console.log(`Cupom Aplicado: ${cupomName} | Valor do desconto: R$${cupomDiscount.toFixed(2)}`);

        const payMethod = parseInt(prompt("Insira a forma de pagamento: \n1 - Dinheiro \n2 - Débito \n3 - Crédito"));
        let payFactor = 1;
        let payMethodName = "Débito";
          switch (payMethod) {
          case 1:
            payFactor = 0.95;
            payMethodName = "Dinheiro (Desconto -5%)";
            break;
          case 3:
            payFactor = 1.03;
            payMethodName = "Crédito (Acréscimo +3%)";
            break;
          default:
            payFMethodName = "Débito";
            break;
        }
        console.log(`Forma de pagamento: ${payMethod}`);

        const subTotal = ticketPrice + comboPrice;
        const totalWithDiscount = subTotal - cupomDiscount;
        const totalFinal = totalWithDiscount * payFactor;

        console.log("=== RESUMO DA COMPRA ===");
        console.log(`Subtolta: R$${subTotal.toFixed(2)}`);
        if (cupom) {
          console.log(`Desconto aplicado: R$${totalWithDiscount.toFixed(2)}`);
        }
        console.log(`Método de Pagamento: ${payMethodName}`)
        console.log(`Valor Total Final: ${payMethodName}: R$${totalFinal.toFixed(2)}`);

        console.log("==================================================");

        console.log("=== COMPROVANTE ===");
        console.log(`Usuário: ${userName}`);
        console.log(`Perfil: ${perfil === 1 ? "Cliente" : "Atendente"}`);
        console.log(`Filme: ${movieName}`);
        console.log(`Estilo: ${movieTypeName}`);
        console.log(`Classificação: ${movieName.includes(" 18+") ? "18+" : movieName.includes(" 16+") ? "16+" : " Livre"}`);
        console.log(`Idade: ${age}`);
        console.log(`Horário: ${movieTime}h | Período: ${period}`);
        console.log(`Meia Entrada: ${hasCard ? "Sim" : "Não"}`);
        console.log(`Preço do Ingresso: R$${ticketPrice.toFixed(2)}`);
        console.log(`Combo: ${comboName} - R$${comboPrice}`);
        console.log(`Cupom Aplicado: ${cupomName}`);
        console.log(`Forma de Pagamento: ${payMethodName}`);
        console.log(`====================================================`);
        console.log(`TOTAL: R$${totalFinal.toFixed(2)}`);
      }
      }
    }
  }
}




















