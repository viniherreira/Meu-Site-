import type { Tratamento } from '../tipos';

export const aparelhoDentario: Tratamento = {
  slug: 'aparelho-dentario',
  nome: 'Aparelho dentário',
  nomeTitle: 'Aparelho Dentário',
  tituloSeo: 'Aparelho Dentário em Suzano | Ortodontia',
  description:
    'Aparelho dentário em Suzano para adolescentes e adultos: quando é indicado, quais são os tipos, quanto tempo leva e os cuidados. Agende sua avaliação.',
  resumo:
    'Ortodontia para alinhar os dentes e corrigir a mordida. O tipo de aparelho e o prazo são definidos depois do exame e da documentação.',
  intro: [
    'O aparelho dentário alinha os dentes e corrige a mordida aos poucos, com forças leves. Serve para dentes tortos ou encavalados, espaços entre os dentes e para quem morde de um jeito que desgasta ou sobrecarrega alguns deles.',
    'Nesta página você vê quando o aparelho é indicado, quais tipos existem, quanto tempo costuma levar e o que muda na rotina. O tratamento é feito pela Dra. Michele Herreira e começa por uma avaliação, em que ela examina o caso e explica as opções.',
  ],
  imagem: {
    src: '/img/img-dra.jpeg',
    alt: 'Dra. Michele Herreira no consultório, em Suzano',
    width: 859,
    height: 1280,
  },
  secoes: [
    {
      titulo: 'Quando o aparelho é indicado',
      paragrafos: [
        'Nem todo dente torto precisa de aparelho, e nem todo problema de mordida aparece no espelho. Vale marcar uma avaliação quando você percebe alguma destas situações:',
      ],
      lista: [
        'Dentes encavalados ou girados, difíceis de limpar com o fio dental.',
        'Espaços entre os dentes.',
        'Dentes da frente muito projetados ou que não se encostam ao fechar a boca.',
        'Dentes de baixo que passam na frente dos de cima.',
        'Mordida que fecha torta para um lado.',
        'Dentes que se inclinaram depois da perda de um vizinho.',
      ],
    },
    {
      titulo: 'Quais são os tipos de aparelho',
      paragrafos: [
        'Os tipos mais comuns na ortodontia são estes. Na avaliação, você fica sabendo quais servem para o seu caso e quais a clínica oferece.',
      ],
      lista: [
        'Fixo metálico: peças de metal coladas nos dentes e ligadas por um fio. Funciona em casos simples e complexos.',
        'Fixo estético: mesma ideia, com peças da cor do dente ou transparentes, que aparecem menos.',
        'Alinhador transparente: placas removíveis trocadas em sequência. Depende da disciplina de usar quase o dia todo e não serve para todos os casos.',
        'Removível ou ortopédico: usado principalmente em crianças, para orientar o crescimento dos ossos da face.',
      ],
    },
    {
      titulo: 'Como funciona o tratamento',
      paragrafos: [
        'Depois do exame, é pedida a documentação ortodôntica: radiografias, fotos e modelo ou escaneamento dos dentes. Com ela, a Dra. Michele define o que precisa ser movido, em que ordem e com qual aparelho.',
        'Antes de colocar o aparelho, cáries e inflamações na gengiva são tratadas. A colagem não precisa de anestesia. Depois vêm as consultas de manutenção, em geral uma vez por mês, para ajustar o fio e acompanhar o movimento dos dentes. Com alinhadores, o intervalo pode ser maior.',
      ],
    },
    {
      titulo: 'Quanto tempo leva',
      paragrafos: [
        'A maioria dos tratamentos completos dura entre um e três anos. Correções pequenas podem terminar antes. O prazo depende do quanto os dentes precisam se mover, da idade, da saúde da gengiva e das faltas às consultas, que costumam ser a causa mais comum de atraso.',
        'Quando o aparelho sai, começa a contenção: uma placa removível ou um fio fino colado por trás dos dentes. Sem ela, os dentes tendem a voltar em direção à posição antiga.',
      ],
    },
    {
      titulo: 'Aparelho dói?',
      paragrafos: [
        'Colocar o aparelho não dói. Nos primeiros dias, e depois de alguns ajustes, é comum sentir os dentes doloridos ao mastigar. O incômodo costuma passar em menos de uma semana, e comida macia ajuda nesse período.',
        'As peças também podem machucar a bochecha no começo. A cera ortodôntica, colocada sobre a peça que incomoda, protege a região até a boca se acostumar.',
      ],
    },
    {
      titulo: 'Cuidados durante o uso',
      paragrafos: [
        'O aparelho fixo segura restos de comida. Sem boa limpeza, aparecem manchas brancas no esmalte, cáries e gengiva inchada, que ficam mesmo depois que o aparelho sai.',
      ],
      lista: [
        'Escovar depois das refeições, com atenção em volta das peças.',
        'Usar escova interdental e passa-fio todos os dias.',
        'Evitar gelo, pipoca, balas duras e alimentos grudentos. Cortar frutas e carnes em pedaços pequenos.',
        'Não deixar de ir às consultas de manutenção e de limpeza.',
        'Avisar a clínica se uma peça soltar, sem tentar colar em casa.',
      ],
    },
    {
      titulo: 'Aparelho antes de implante, lente ou prótese',
      paragrafos: [
        'Em alguns planos, o aparelho vem primeiro. Ele pode abrir espaço para um [implante dentário](/implante-dentario) quando os dentes vizinhos se inclinaram, ou alinhar os dentes antes de uma [lente de contato dental](/lente-de-contato-dental), o que evita desgaste desnecessário.',
        'O implante não se move com o aparelho, porque fica preso ao osso. Por isso a ordem das etapas precisa ser pensada antes de começar.',
      ],
    },
    {
      titulo: 'O que influencia o valor do aparelho',
      paragrafos: [
        'O valor depende do tipo de aparelho, da dificuldade do caso, do tempo previsto e dos exames necessários. Tratamentos feitos antes, como restaurações e limpeza, entram à parte no plano.',
        'Depois da avaliação e da documentação, você recebe o plano com prazo e valor, incluindo como ficam as manutenções e a contenção.',
      ],
    },
  ],
  faq: [
    {
      pergunta: 'Adulto pode usar aparelho?',
      resposta:
        'Pode. Não existe idade máxima. O que importa é ter gengiva e osso saudáveis. Em adultos o movimento pode ser um pouco mais lento, e o exame mostra se há algo para tratar antes.',
    },
    {
      pergunta: 'Com que idade a criança deve fazer a primeira avaliação?',
      resposta:
        'Por volta dos 7 anos, quando já existem dentes de leite e permanentes na boca. Isso não quer dizer colocar aparelho nessa idade: muitas vezes basta acompanhar o crescimento.',
    },
    {
      pergunta: 'Vou precisar arrancar dente para usar aparelho?',
      resposta:
        'Nem sempre. A extração é considerada quando falta espaço ou quando os dentes estão muito projetados. A decisão é tomada com base na documentação e explicada antes.',
    },
    {
      pergunta: 'O siso entorta os dentes?',
      resposta:
        'Os estudos não mostram que o siso, sozinho, entorte os dentes da frente. Eles tendem a se apertar com a idade, com ou sem siso. O siso é retirado por outros motivos, como inflamação, cárie ou falta de espaço.',
    },
    {
      pergunta: 'Alinhador transparente substitui o aparelho fixo?',
      resposta:
        'Em muitos casos leves e moderados, sim. Em movimentos mais difíceis, o fixo pode ser melhor. O alinhador também só funciona se for usado pelo tempo indicado, em geral de 20 a 22 horas por dia.',
    },
    {
      pergunta: 'Preciso usar contenção para sempre?',
      resposta:
        'O uso costuma ser longo. No começo é mais frequente e depois pode passar a ser só à noite. Os dentes continuam se movendo ao longo da vida, e a contenção é o que mantém o alinhamento.',
    },
  ],
  relacionados: ['estetica-do-sorriso', 'clareamento-dental', 'odontopediatria'],
  mensagem: 'aparelho dentário',
  procedimento: {
    naoInvasivo: true,
    comoE:
      'Exame e documentação ortodôntica, escolha do aparelho, instalação e consultas periódicas de ajuste até o alinhamento planejado.',
    acompanhamento: 'Contenção depois da retirada do aparelho, com retornos para conferir a posição dos dentes.',
  },
  atualizadoEm: '2026-12-14',
};
