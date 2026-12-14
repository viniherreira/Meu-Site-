import { CIDADES_ATENDIDAS, HORARIO, TELEFONE_EXIBICAO, UNIDADES } from '@/lib/contato';
import type { Pergunta } from '@/lib/seo';

const suzano = UNIDADES[0];
const vizinhas = CIDADES_ATENDIDAS.filter((c) => !UNIDADES.some((u) => u.cidade === c));

/** Dúvidas de quem procura "dentista em Suzano", antes de escolher um tratamento. */
export const faqHome: Pergunta[] = [
  {
    pergunta: 'Onde fica a clínica em Suzano?',
    resposta: `Na ${suzano.rua}, no ${suzano.bairro} de Suzano, CEP ${suzano.cep}. O mapa e o botão de rota estão nesta página, na parte de unidades.`,
  },
  {
    pergunta: 'Dá para marcar consulta depois do trabalho?',
    resposta: `Sim. O atendimento é de ${HORARIO.toLowerCase()}, com hora marcada. Ao chamar no WhatsApp, diga que prefere o fim do dia.`,
  },
  {
    pergunta: 'A clínica atende adultos e crianças?',
    resposta:
      'Sim. Adultos procuram principalmente implantes, próteses, cirurgias e estética do sorriso. Crianças são atendidas dos 3 meses aos 15 anos, com foco em prevenção.',
  },
  {
    pergunta: 'Perdi um ou mais dentes. Por onde começo?',
    resposta:
      'Pela avaliação. A Dra. Michele examina a boca, vê se há osso suficiente para implante e explica as opções para o seu caso, que podem ser implante, ponte ou prótese removível.',
  },
  {
    pergunta: `Moro em ${vizinhas.join(' ou ')}. Posso me tratar aí?`,
    resposta: `Pode. A clínica recebe pacientes da região. São duas unidades, ${UNIDADES.map((u) => u.cidade).join(' e ')}, e você diz ao marcar qual fica melhor.`,
  },
  {
    pergunta: 'Como marco a primeira consulta?',
    resposta: `Pelo WhatsApp ${TELEFONE_EXIBICAO}. Conte em poucas palavras o que está acontecendo e quais horários são bons para você. A equipe responde com as opções de agenda.`,
  },
];
