const bancoService = require("./banco.service");

test("Deve criar uma conta com sucesso", () => {
  const conta = bancoService.createAccount("Kaique", 1000);
  expect(conta.nome).toBe("Kaique");
  expect(conta.saldo).toBe(1000);
});

test("Deve retornar a conta pelo nome", () => {
  const conta = bancoService.getAccountByName("Kaique");
  
  expect(conta.nome).toBe("Kaique");
});

test("Deve listar todas as contas criadas", () => {
  const contas = bancoService.listAccounts();

  expect(contas.length).toBe(1);
  expect(contas).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ nome: "Kaique" }),
    ])
  );

});

test("Verificar se o nome do usuário está vazio", () => {
    const resultado = bancoService.createAccount("", 1000);
    expect(resultado).toBe("nome é obrigatório");
  });

  test("Verificar se o saldo inicial é abaixo de zero", () => {
    const resultado = bancoService.createAccount("Helio", -2);
    expect(resultado).toBe("saldo inicial não pode ser negativo");
  });

  test("Verificar se o nome é admin", () => {
    const resultado = bancoService.createAccount("admin", 1000);
    expect(resultado).toBe("nome de usuário não pode ser admin");
  });

  test("Verificar se a idade é menor que 18", () => {
    const resultado = bancoService.createAccount("Kaique", 1000, 17);
    expect(resultado).toBe("idade mínima é 18 anos");
  });

  test("Verifica se o nome é obrigatório", () => {
    const resultado = bancoService.getAccountByName("");
    expect(resultado).toBe("nome é obrigatório");
  });
 