Papel de cada pasta
    features/: Onde ficam apenas as especificações em Gherkin (o quê testar).
    step_definitions/: Liga cada frase da .feature ao código que executa a ação e valida o resultado.
    pages/: Centraliza os seletores (botões, campos de texto) e métodos das páginas. Se um botão mudar na tela, você ajusta em um só lugar.
    support/: Contém os hooks (Before/After) para preparar e limpar o ambiente antes/depois de cada cenário (como iniciar o navegador ou limpar dados), além do world.js para guardar variáveis durante um teste (ex.: resposta da API).
    reports/: Guarda saídas em HTML ou JSON dos testes rodados.