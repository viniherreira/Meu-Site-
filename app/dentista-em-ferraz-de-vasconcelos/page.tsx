import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import PageShell from '@/components/PageShell';
import Breadcrumb from '@/components/Breadcrumb';
import CTASection from '@/components/CTASection';
import Faq from '@/components/Faq';
import Texto from '@/components/Texto';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { tratamentos } from '@/content/tratamentos';
import { CRO, HORARIO, TELEFONE, TELEFONE_EXIBICAO, UNIDADES, waUnidade } from '@/lib/contato';
import { metadataPagina, type Pergunta } from '@/lib/seo';

const unidade = UNIDADES.find((u) => u.id === 'ferraz-de-vasconcelos')!;
const PATH = unidade.pagina!;
const WHATSAPP = waUnidade(unidade.cidade);

export const metadata = metadataPagina({
  title: 'Dentista em Ferraz de Vasconcelos',
  description:
    'Dentista no Centro de Ferraz de Vasconcelos: implante, prótese, estética e odontopediatria com a Dra. Michele Herreira. Agende sua avaliação.',
  path: PATH,
});

const perguntas: Pergunta[] = [
  {
    pergunta: 'Onde fica o consultório em Ferraz de Vasconcelos?',
    resposta: `Na ${unidade.rua}, ${unidade.complemento}, no ${unidade.bairro} de Ferraz de Vasconcelos, CEP ${unidade.cep}.`,
  },
  {
    pergunta: 'Qual é o horário de atendimento?',
    resposta: `${HORARIO}. As consultas têm hora marcada, combinada pelo WhatsApp ${TELEFONE_EXIBICAO}.`,
  },
  {
    pergunta: 'Tem dentista infantil em Ferraz de Vasconcelos?',
    resposta:
      'Sim. A Dra. Michele atende crianças dos 3 meses aos 15 anos. Ao marcar, conte a idade da criança e se ela já foi ao dentista, para a equipe reservar o tempo certo de consulta.',
  },
  {
    pergunta: 'Faço todo o tratamento na mesma unidade?',
    resposta:
      'Depende do tratamento. Depois da avaliação, a equipe explica as etapas e combina com você em qual unidade, Ferraz ou Suzano, cada consulta será feita.',
  },
  {
    pergunta: 'O que levar na primeira consulta?',
    resposta:
      'Documento com foto, a lista dos remédios que você toma e, se tiver, radiografias ou tomografias recentes. Se não tiver exames, eles são pedidos depois da avaliação, quando necessários.',
  },
  {
    pergunta: 'Quanto custa o tratamento?',
    resposta:
      'O valor depende do que for encontrado no exame, do material e do número de consultas. Por isso ele só é definido depois da avaliação, quando você recebe o plano com prazo e valor para decidir com calma.',
  },
];

const consulta = [
  {
    titulo: 'Conversa',
    texto: 'Você conta o que está incomodando, o que já tratou e quais remédios usa.',
  },
  {
    titulo: 'Exame',
    texto: 'A Dra. Michele examina dentes, gengiva e mordida. Se precisar de imagem, ela pede.',
  },
  {
    titulo: 'Plano',
    texto: 'Você recebe as opções com etapas, prazo e valor, e decide sem pressa.',
  },
];

export default function DentistaFerrazPage() {
  return (
    <PageShell>
      <header className="relative overflow-hidden bg-cream">
        <div className="container-main relative grid grid-cols-1 items-center gap-12 pb-16 pt-28
                        lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-20 lg:pt-32">
          <div>
            <Breadcrumb
              migalhas={[
                { nome: 'Início', path: '/' },
                { nome: 'Dentista em Ferraz de Vasconcelos', path: PATH },
              ]}
            />
            <h1
              className="section-heading mt-8 text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.6vw, 3.9rem)' }}
            >
              Dentista em Ferraz de Vasconcelos
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
              A Dra. Michele Herreira atende no Centro de Ferraz, na Praça da Independência. São
              mais de 25 anos de experiência em implantes e próteses, com atendimento também para
              crianças a partir dos 3 meses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                <WhatsAppIcon size={17} />
                Agendar em Ferraz
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <a href="#como-chegar" className="btn-outline">
                <MapPin size={15} aria-hidden="true" />
                Ver endereço e mapa
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">
              {HORARIO} &middot; {CRO}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[360px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-dark/5 shadow-xl">
              <Image
                src="/img/img-dra.jpeg"
                alt="Dra. Michele Herreira, dentista que atende em Ferraz de Vasconcelos"
                width={859}
                height={1280}
                preload
                sizes="(max-width: 408px) calc(100vw - 48px), 360px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </header>

      <section id="como-chegar" className="section-py scroll-mt-16 bg-white">
        <div className="container-main grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="section-heading text-4xl lg:text-5xl">Endereço e horário</h2>
            <ul className="mt-8 divide-y divide-border border-y border-border text-[16px] text-dark">
              <li className="flex items-start gap-4 py-4">
                <MapPin size={17} className="mt-1 shrink-0 text-gold-dark" aria-hidden="true" />
                {unidade.linha}
              </li>
              <li className="flex items-start gap-4 py-4">
                <Clock size={17} className="mt-1 shrink-0 text-gold-dark" aria-hidden="true" />
                {HORARIO}
              </li>
              <li>
                <a
                  href={`tel:${TELEFONE}`}
                  className="flex items-start gap-4 py-4 transition-colors hover:text-gold-deep"
                >
                  <Phone size={17} className="mt-1 shrink-0 text-gold-dark" aria-hidden="true" />
                  {TELEFONE_EXIBICAO}, telefone e WhatsApp
                </a>
              </li>
            </ul>
            <a
              href={unidade.mapsRota}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-7"
            >
              <Navigation size={15} aria-hidden="true" />
              Traçar rota até o consultório
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-dark/5 ring-1 ring-dark/10">
            <iframe
              src={unidade.mapsEmbed}
              title={`Mapa da unidade ${unidade.cidade}: ${unidade.linha}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section-py bg-cream">
        <div className="container-main">
          <div className="max-w-2xl">
            <h2 className="section-heading text-4xl lg:text-5xl">Tratamentos para quem é de Ferraz</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">
              Toque em um tratamento para ver para quem ele é indicado, quanto tempo leva e como é
              a recuperação.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-x-12 border-t border-border md:grid-cols-2">
            {tratamentos.map((t) => (
              <li key={t.slug} className="border-b border-border">
                <Link href={`/${t.slug}`} className="group flex h-full items-start justify-between gap-6 py-6">
                  <span>
                    <span className="block font-cormorant text-2xl text-dark transition-colors group-hover:text-gold-deep">
                      {t.nome}
                    </span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{t.resumo}</span>
                  </span>
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="mt-2 shrink-0 text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-main grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-2xl bg-dark/5">
            <Image
              src="/img/odontopediatria.jpeg"
              alt="Dra. Michele Herreira examinando um bebê na primeira consulta no dentista"
              width={960}
              height={1280}
              sizes="(max-width: 448px) calc(100vw - 48px), 400px"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="max-w-xl">
            <h2 className="section-heading text-4xl lg:text-5xl">
              Dentista infantil em Ferraz de Vasconcelos
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-charcoal/90">
              A primeira consulta do bebê deve acontecer quando nasce o primeiro dente ou até ele
              completar 1 ano. Ela é rápida, feita no colo do pai ou da mãe, e serve para
              orientar sobre limpeza, pasta com flúor, chupeta e alimentação.
            </p>
            <p className="mt-5 text-[17px] leading-relaxed text-charcoal/90">
              <Texto>
                {
                  'Com as crianças maiores, a consulta segue o ritmo delas: primeiro conhecem a cadeira e os instrumentos, depois vem o exame. Veja [como funciona a odontopediatria](/odontopediatria) ou leia [com que idade levar o bebê ao dentista](/blog/com-que-idade-levar-o-bebe-ao-dentista).'
                }
              </Texto>
            </p>
          </div>
        </div>
      </section>

      <section className="section-py border-t border-border bg-white">
        <div className="container-main">
          <h2 className="section-heading max-w-2xl text-4xl lg:text-5xl">Como é a primeira consulta</h2>
          <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {consulta.map((c) => (
              <li key={c.titulo}>
                <h3 className="font-cormorant text-2xl text-dark">{c.titulo}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{c.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq perguntas={perguntas} titulo="Dúvidas sobre a unidade de Ferraz" />

      <CTASection
        titulo="Agende sua avaliação em Ferraz de Vasconcelos"
        texto="Mande uma mensagem e diga se prefere de manhã, à tarde ou no começo da noite. A equipe responde com os horários da unidade de Ferraz."
        whatsapp={WHATSAPP}
      />
    </PageShell>
  );
}
