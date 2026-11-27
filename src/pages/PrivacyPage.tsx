import { Link } from 'react-router-dom'
import { ArrowUpRight, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { SITE } from '@/config/site'
import { usePageMeta } from '@/lib/seo'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { ExternalButtonLink } from '@/components/ui/Button'

const SECTIONS = [
  {
    id: 'quem-somos',
    title: '1. Quem somos',
    content: (
      <>
        <p>
          A Vértice Motors é uma revenda especializada em veículos de performance e coleção, sediada
          na Alameda Lorena, 1420, Jardim Paulista, São Paulo/SP. Para fins desta política, somos a
          controladora dos dados pessoais coletados neste site.
        </p>
        <p>
          Nosso compromisso é simples: usar o mínimo de dados necessários para responder ao seu
          contato e conduzir uma negociação com transparência. Não vendemos dados e não montamos
          perfis para terceiros.
        </p>
      </>
    ),
  },
  {
    id: 'dados',
    title: '2. Quais dados coletamos',
    content: (
      <>
        <p>Coletamos apenas o que você nos entrega de forma voluntária:</p>
        <ul>
          <li>Nome, telefone/WhatsApp e e-mail informados nos formulários;</li>
          <li>Informações sobre o veículo de interesse ou sobre o carro que deseja vender;</li>
          <li>Mensagens enviadas por formulário, e-mail ou WhatsApp;</li>
          <li>Preferências salvas localmente, como favoritos e comparativos.</li>
        </ul>
        <p>
          Também podemos receber dados técnicos anônimos de navegação, como tipo de dispositivo e
          páginas visitadas, quando ferramentas de medição estiverem ativas. Esses dados não são
          usados para identificar você individualmente.
        </p>
      </>
    ),
  },
  {
    id: 'finalidades',
    title: '3. Para que usamos seus dados',
    content: (
      <>
        <ul>
          <li>Responder a mensagens, dúvidas e pedidos de visita ou test drive;</li>
          <li>Simular condições de financiamento e encaminhar propostas;</li>
          <li>Avaliar veículos oferecidos em troca ou venda;</li>
          <li>Cumprir obrigações legais, contábeis e regulatórias;</li>
          <li>Melhorar a experiência do site e a clareza das informações.</li>
        </ul>
        <p>
          Não usamos seus dados para envio de publicidade sem consentimento. Se você autorizar o
          recebimento de novidades, poderá cancelar a qualquer momento.
        </p>
      </>
    ),
  },
  {
    id: 'base-legal',
    title: '4. Base legal',
    content: (
      <>
        <p>
          O tratamento de dados é realizado com base nas hipóteses previstas na Lei Geral de
          Proteção de Dados (Lei nº 13.709/2018), especialmente:
        </p>
        <ul>
          <li>
            <strong>Consentimento</strong>, para responder a formulários e contatos;
          </li>
          <li>
            <strong>Execução de contrato</strong> ou procedimentos preliminares, em negociações;
          </li>
          <li>
            <strong>Legítimo interesse</strong>, para segurança e melhoria do site;
          </li>
          <li>
            <strong>Obrigação legal</strong>, para registros fiscais e regulatórios.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'compartilhamento',
    title: '5. Compartilhamento',
    content: (
      <>
        <p>
          Seus dados podem ser compartilhados apenas quando necessário para a finalidade informada:
          com bancos e instituições financeiras (mediante sua autorização), com despachantes e
          órgãos de trânsito para transferência, e com prestadores de tecnologia que operam o site
          sob obrigações de confidencialidade.
        </p>
        <p>
          Não vendemos, alugamos ou cedemos dados pessoais para terceiros com finalidade de
          marketing.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: '6. Cookies e armazenamento local',
    content: (
      <>
        <p>
          Este site usa <strong>armazenamento local do navegador</strong> para lembrar seus
          favoritos e os veículos selecionados para comparação. Esses dados ficam no seu dispositivo
          e não são enviados automaticamente para nós. Você pode apagá-los limpando os dados do
          navegador ou usando a opção “Limpar” nas páginas de favoritos e comparativo.
        </p>
        <p>
          O site também pode carregar um mapa incorporado do OpenStreetMap. Ao carregar esse
          recurso, o provedor pode receber seu endereço IP e dados técnicos de conexão, conforme a
          política de privacidade dele.
        </p>
      </>
    ),
  },
  {
    id: 'seguranca',
    title: '7. Segurança e retenção',
    content: (
      <>
        <p>
          Adotamos medidas técnicas e administrativas razoáveis para proteger seus dados contra
          acesso não autorizado, perda ou alteração. Nenhum sistema é totalmente imune, mas
          limitamos o acesso às pessoas que realmente precisam tratar as informações.
        </p>
        <p>
          Mantemos os dados pelo tempo necessário para atender à finalidade da coleta, cumprir
          obrigações legais ou exercer direitos em processos. Depois disso, os dados são eliminados
          ou anonimizados.
        </p>
      </>
    ),
  },
  {
    id: 'direitos',
    title: '8. Seus direitos',
    content: (
      <>
        <p>Você pode, a qualquer momento, solicitar:</p>
        <ul>
          <li>Confirmação da existência de tratamento e acesso aos dados;</li>
          <li>Correção de dados incompletos ou desatualizados;</li>
          <li>Anonimização, bloqueio ou eliminação de dados desnecessários;</li>
          <li>Portabilidade, mediante requisição expressa;</li>
          <li>Revogação do consentimento e oposição a tratamentos específicos.</li>
        </ul>
        <p>
          Para exercer seus direitos, escreva para{' '}
          <a
            href={`mailto:${SITE.email}`}
            className="text-ink underline decoration-line underline-offset-2 hover:text-accent"
          >
            {SITE.email}
          </a>
          . Responderemos em até 15 dias, podendo solicitar confirmação de identidade para proteger
          seus próprios dados.
        </p>
      </>
    ),
  },
  {
    id: 'whatsapp',
    title: '9. WhatsApp',
    content: (
      <>
        <p>
          Ao clicar nos botões de WhatsApp, você é direcionado ao aplicativo ou site do WhatsApp,
          que possui política de privacidade própria. A conversa passa a ser armazenada também nos
          servidores da Meta, fora do nosso controle.
        </p>
        <p>
          Usamos o número informado apenas para conduzir o atendimento. Você pode encerrar a
          conversa e solicitar a exclusão dos dados a qualquer momento.
        </p>
      </>
    ),
  },
  {
    id: 'alteracoes',
    title: '10. Alterações desta política',
    content: (
      <>
        <p>
          Podemos atualizar esta política para refletir mudanças legais, técnicas ou operacionais. A
          versão vigente será sempre a publicada nesta página, com a data de atualização indicada.
        </p>
        <p>
          Mudanças relevantes serão comunicadas de forma destacada no site. O uso contínuo após a
          atualização indica ciência das novas condições.
        </p>
      </>
    ),
  },
  {
    id: 'contato',
    title: '11. Contato',
    content: (
      <>
        <p>
          Dúvidas sobre privacidade, solicitações ou incidentes podem ser encaminhadas para o nosso
          encarregado de dados pelo e-mail{' '}
          <a
            href={`mailto:${SITE.email}`}
            className="text-ink underline decoration-line underline-offset-2 hover:text-accent"
          >
            {SITE.email}
          </a>{' '}
          ou pelo endereço {SITE.address.street}, {SITE.address.district}, {SITE.address.city}/
          {SITE.address.state}.
        </p>
      </>
    ),
  },
]

export default function PrivacyPage() {
  usePageMeta({
    title: 'Política de privacidade',
    description:
      'Saiba como a Vértice Motors coleta, usa, armazena e protege seus dados pessoais, em conformidade com a LGPD.',
    path: '/privacidade',
  })

  return (
    <>
      <PageHeader
        label="Privacidade"
        title={
          <>
            Seus dados, <span className="serif-accent text-accent">sob controle.</span>
          </>
        }
        description="Esta política explica, em português claro, o que coletamos, por que coletamos e como você pode exercer seus direitos. Sem letras miúdas."
      >
        <div className="flex items-start gap-4 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-line">
            <LockKeyhole className="h-4 w-4 text-accent" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[13px] font-medium">Última atualização</p>
            <p className="mt-1 text-[11px] text-muted">26 de novembro de 2026</p>
            <p className="mt-2 text-[10.5px] text-muted">Conforme a LGPD · Lei nº 13.709/2018</p>
          </div>
        </div>
      </PageHeader>

      <section className="py-12 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28">
                <p className="label text-muted">Nesta página</p>
                <nav aria-label="Índice da política de privacidade" className="mt-4">
                  <ul className="space-y-2.5 border-l border-line">
                    {SECTIONS.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="block border-l-2 border-transparent pl-4 text-[11.5px] leading-snug text-muted transition-colors hover:border-accent hover:text-ink"
                        >
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-8 border border-line bg-bone-deep/30 p-4">
                  <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  <p className="mt-3 text-[11px] leading-relaxed text-muted">
                    Precisa de algo específico? Fale com nosso encarregado de dados.
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-ink uppercase transition-colors hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Enviar e-mail
                  </a>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="max-w-3xl">
                <div className="border-b border-line pb-8">
                  <p className="text-[15px] leading-[1.85] text-muted">
                    A Vértice Motors respeita a sua privacidade. Esta política se aplica ao site{' '}
                    <span className="text-ink">verticemotors.com.br</span>, aos formulários de
                    contato, às simulações de financiamento e aos canais de atendimento
                    disponibilizados por nós.
                  </p>
                </div>

                <div className="divide-y divide-line">
                  {SECTIONS.map((section) => (
                    <section key={section.id} id={section.id} className="scroll-mt-28 py-8">
                      <h2 className="text-[20px] font-semibold tracking-[-0.03em]">
                        {section.title}
                      </h2>
                      <div className="prose-vertice mt-4 space-y-4 text-[13.5px] leading-[1.85] text-muted">
                        {section.content}
                      </div>
                    </section>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-start justify-between gap-5 border border-line bg-bone-deep/30 p-5 sm:flex-row sm:items-center sm:p-6">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[13px] font-medium">Dúvida sobre seus dados?</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                        Respondemos em até 15 dias, com confirmação de identidade.
                      </p>
                    </div>
                  </div>
                  <ExternalButtonLink href={`mailto:${SITE.email}`} variant="outline" size="sm">
                    Falar com privacidade
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ExternalButtonLink>
                </div>

                <p className="mt-6 text-[11px] text-muted">
                  Veja também a nossa{' '}
                  <Link
                    to="/contato"
                    className="text-ink underline decoration-line underline-offset-2 hover:text-accent"
                  >
                    página de contato
                  </Link>{' '}
                  e conheça o{' '}
                  <Link
                    to="/sobre"
                    className="text-ink underline decoration-line underline-offset-2 hover:text-accent"
                  >
                    nosso showroom
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
