import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Clock,
  Download,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { SITE, fullAddress } from '@/config/site'
import { buildWhatsAppUrl, WHATSAPP_INTRO } from '@/lib/whatsapp'
import { usePageMeta } from '@/lib/seo'
import { autoDealerSchema, faqSchema } from '@/lib/schema-org'
import { useToast } from '@/context/ToastContext'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button, ExternalButtonLink } from '@/components/ui/Button'
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/ui/FormField'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { QRCodeCanvas } from 'qrcode.react'

const FAQ_ITEMS: AccordionItemData[] = [
  {
    question: 'Preciso agendar para visitar o showroom?',
    answer:
      'Recomendamos. O atendimento é por hora marcada para que o carro esteja separado e um consultor esteja disponível só para você. Mas se estiver passando pela Alameda Lorena, entre — se pudermos atender bem naquele momento, atendemos.',
  },
  {
    question: 'Vocês aceitam carro na troca?',
    answer:
      'Sim. Avaliamos seu carro com laudo independente e usamos o valor como parte do pagamento. Você pode adiantar a avaliação pelo nosso formulário de venda seu carro ou falar direto com um consultor.',
  },
  {
    question: 'Como funciona a garantia Vértice?',
    answer:
      'Todos os carros do acervo saem com 12 meses de garantia Vértice para motor, câmbio e sistemas essenciais, além da primeira revisão inclusa. As condições específicas de cada veículo estão na ficha do carro.',
  },
  {
    question: 'Vocês entregam em outros estados?',
    answer:
      'Sim, com transportadora especializada e seguro incluso. A entrega é combinada após a confirmação da compra, e o prazo varia conforme a distância. Também recebemos clientes de fora de São Paulo no showroom.',
  },
  {
    question: 'Qual é o horário de atendimento?',
    answer:
      'De segunda a sexta, das 9h às 19h. Sábado, das 9h às 14h. Domingo e feriados, fechado. O WhatsApp é respondido dentro do horário comercial, por uma pessoa da equipe — não por robô.',
  },
]

const SUBJECTS = [
  { value: 'duvida', label: 'Dúvida sobre um carro' },
  { value: 'visita', label: 'Agendar visita ao showroom' },
  { value: 'financiamento', label: 'Financiamento' },
  { value: 'troca', label: 'Troca do meu carro' },
  { value: 'encomenda', label: 'Busca sob encomenda' },
  { value: 'outro', label: 'Outro assunto' },
]

interface ContactForm {
  name: string
  phone: string
  email: string
  subject: string
  message: string
  consent: boolean
}

const EMPTY_FORM: ContactForm = {
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
}

function buildContactMessage(form: ContactForm): string {
  const subject = SUBJECTS.find((item) => item.value === form.subject)?.label ?? form.subject
  return [
    'Olá! Vim pelo site da Vértice Motors.',
    '',
    `Nome: ${form.name}`,
    `Telefone: ${form.phone}`,
    form.email ? `E-mail: ${form.email}` : '',
    `Assunto: ${subject}`,
    '',
    form.message,
  ]
    .filter(Boolean)
    .join('\n')
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({})
  const [sent, setSent] = useState(false)
  const qrRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  usePageMeta({
    title: 'Contato e showroom nos Jardins',
    description:
      'Fale com a Vértice Motors pelo WhatsApp, e-mail ou visite nosso showroom na Alameda Lorena, Jardins, São Paulo. Atendimento por hora marcada.',
    path: '/contato',
    jsonLd: [
      autoDealerSchema(),
      faqSchema(
        FAQ_ITEMS.map((item) => ({
          question: item.question,
          answer: typeof item.answer === 'string' ? item.answer : '',
        })),
      ),
    ],
  })

  const update = <K extends keyof ContactForm>(key: K, value: ContactForm[K]) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: undefined }))
    if (sent) setSent(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof ContactForm, string>> = {}

    if (form.name.trim().length < 3) nextErrors.name = 'Informe seu nome completo.'
    if (form.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Informe um telefone com DDD.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Verifique o endereço de e-mail.'
    }
    if (!form.subject) nextErrors.subject = 'Escolha o assunto.'
    if (form.message.trim().length < 10) nextErrors.message = 'Escreva ao menos uma frase.'
    if (!form.consent) nextErrors.consent = 'Precisamos da sua autorização para responder.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    window.open(buildWhatsAppUrl(buildContactMessage(form)), '_blank', 'noopener,noreferrer')
    toast('Mensagem preparada no WhatsApp. É só enviar.', 'success')
    setSent(true)
  }

  const handleDownloadQr = () => {
    const canvas = qrRef.current?.querySelector('canvas')
    if (!canvas) {
      toast('Não foi possível gerar o QR Code agora.', 'error')
      return
    }
    const link = document.createElement('a')
    link.download = 'vertice-motors-whatsapp.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
    toast('QR Code baixado.', 'success')
  }

  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_INTRO)

  return (
    <>
      <PageHeader
        label="Contato"
        title={
          <>
            A conversa começa <span className="serif-accent text-accent">aqui.</span>
          </>
        }
        description="Sem formulário infinito e sem robô. Conte o que procura, escolha o canal que preferir e uma pessoa da nossa equipe responde."
      >
        <div className="space-y-2 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <p className="label text-muted">Atendimento</p>
          <p className="text-[13px] font-medium">Seg a sex, 9h às 19h</p>
          <p className="text-[13px] font-medium">Sábado, 9h às 14h</p>
          <p className="text-[11px] text-muted">Domingo e feriados, fechado</p>
        </div>
      </PageHeader>

      <section className="py-12 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                label="Canais diretos"
                title={
                  <>
                    Escolha o canal.{' '}
                    <span className="serif-accent text-accent">A gente responde.</span>
                  </>
                }
                description="O WhatsApp costuma ser o caminho mais rápido. Para assuntos mais detalhados, o e-mail funciona melhor — e o café fica por nossa conta no showroom."
              />

              <div className="mt-8 divide-y divide-line border-y border-line">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block label text-muted">WhatsApp</span>
                    <span className="mt-1 block text-[14px] font-medium">
                      {SITE.whatsappDisplay}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a href={`mailto:${SITE.email}`} className="group flex items-center gap-4 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block label text-muted">E-mail</span>
                    <span className="mt-1 block text-[14px] font-medium break-all">
                      {SITE.email}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block label text-muted">Showroom</span>
                    <span className="mt-1 block text-[14px] font-medium">{fullAddress}</span>
                    <span className="mt-0.5 block text-[11px] text-muted">
                      Estacionamento com manobrista
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex items-center gap-4 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="label text-muted">Horário</p>
                    {SITE.hours.map((item) => (
                      <p key={item.days} className="mt-1 text-[12px] text-muted last:mt-1.5">
                        <span className="text-ink">{item.days}</span> · {item.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-ink p-5 text-bone">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 border border-bone/15 bg-bone p-2" ref={qrRef}>
                    <QRCodeCanvas
                      value={whatsappUrl}
                      size={112}
                      level="M"
                      bgColor="#f3f0e8"
                      fgColor="#121210"
                      marginSize={1}
                      title="QR Code para o WhatsApp da Vértice Motors"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="label text-bone/40">QR Code</p>
                    <p className="mt-2 text-[14px] leading-snug font-medium">
                      Aponte a câmera e fale com a gente.
                    </p>
                    <p className="mt-1.5 text-[10.5px] leading-relaxed text-bone/45">
                      Ideal para quem está no computador e quer continuar no celular.
                    </p>
                    <button
                      type="button"
                      onClick={handleDownloadQr}
                      className="mt-3 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-accent uppercase transition-colors hover:text-bone"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Baixar QR Code
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line bg-bone p-5 sm:p-8">
                <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="label text-muted">Mensagem</p>
                    <h2 className="mt-1.5 text-[24px] font-semibold tracking-[-0.03em]">
                      Conte o que você procura.
                    </h2>
                  </div>
                  <MessageSquare className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                </div>

                {sent ? (
                  <div
                    className="mt-6 border border-moss/30 bg-moss/5 p-5"
                    role="status"
                    aria-live="polite"
                  >
                    <p className="flex items-center gap-2 text-[13px] font-semibold text-moss">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Tudo pronto no WhatsApp.
                    </p>
                    <p className="mt-2 text-[12px] leading-relaxed text-muted">
                      Se a janela não abriu, use o botão abaixo. Seu texto já está preenchido —
                      basta conferir e enviar.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <ExternalButtonLink
                        href={buildWhatsAppUrl(buildContactMessage(form))}
                        variant="accent"
                        size="sm"
                      >
                        Abrir WhatsApp
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </ExternalButtonLink>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setForm(EMPTY_FORM)
                          setSent(false)
                        }}
                      >
                        Escrever outra
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextField
                        label="Nome completo"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        error={errors.name}
                        placeholder="Como podemos chamar você?"
                      />
                      <TextField
                        label="WhatsApp"
                        required
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(event) => update('phone', event.target.value)}
                        error={errors.phone}
                        placeholder="(11) 99999-9999"
                      />
                      <TextField
                        label="E-mail"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) => update('email', event.target.value)}
                        error={errors.email}
                        placeholder="opcional"
                      />
                      <SelectField
                        label="Assunto"
                        required
                        placeholder="Escolha"
                        value={form.subject}
                        onChange={(event) => update('subject', event.target.value)}
                        options={SUBJECTS}
                        error={errors.subject}
                      />
                      <TextAreaField
                        label="Mensagem"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(event) => update('message', event.target.value)}
                        error={errors.message}
                        placeholder="Conte o modelo que procura, seu prazo e qualquer detalhe que ajude."
                        className="sm:col-span-2"
                      />
                    </div>

                    <CheckboxField
                      name="consent"
                      checked={form.consent}
                      onChange={(checked) => update('consent', checked)}
                      error={errors.consent}
                      className="mt-5"
                      label={
                        <>
                          Autorizo a Vértice Motors a usar estes dados para responder a esta
                          mensagem, conforme a{' '}
                          <Link
                            to="/privacidade"
                            className="text-ink underline decoration-line underline-offset-2 hover:text-accent"
                          >
                            Política de Privacidade
                          </Link>
                          .
                        </>
                      }
                    />

                    <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex items-start gap-2 text-[10.5px] leading-relaxed text-muted">
                        <ShieldCheck
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        Seus dados não são vendidos nem usados para spam.
                      </p>
                      <Button type="submit" variant="accent" className="shrink-0">
                        Enviar mensagem
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </form>
                )}
              </div>

              <div className="mt-4 border border-line bg-bone-deep/30 p-5">
                <div className="flex items-start gap-3">
                  <QrCode className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <p className="text-[11px] leading-relaxed text-muted">
                    Prefere ligar? O número{' '}
                    <a
                      href={`tel:+${SITE.whatsappNumber}`}
                      className="text-ink underline decoration-line underline-offset-2 hover:text-accent"
                    >
                      {SITE.whatsappDisplay}
                    </a>{' '}
                    também recebe chamadas no horário comercial.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[24rem] lg:col-span-8 lg:min-h-[32rem]">
            <iframe
              title="Mapa do showroom Vértice Motors nos Jardins"
              src={SITE.osmEmbedUrl}
              className="absolute inset-0 h-full w-full grayscale-[0.25]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex flex-col justify-center bg-ink px-6 py-12 text-bone sm:px-10 lg:col-span-4 lg:px-12">
            <p className="label text-bone/40">Onde estamos</p>
            <h2 className="mt-5 text-h2">
              Jardins, <span className="serif-accent text-accent">São Paulo.</span>
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-bone/55">
              A cinco minutos da Faria Lima, entre a Oscar Freire e a Nove de Julho. Estacionamento
              com manobrista na porta.
            </p>
            <div className="mt-6 space-y-3 border-t border-line-dark pt-5 text-[12px] text-bone/60">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {fullAddress}
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {SITE.whatsappDisplay}
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                Seg a sex, 9h às 19h · Sáb, 9h às 14h
              </p>
            </div>
            <ExternalButtonLink
              href={SITE.mapsUrl}
              variant="accent"
              size="sm"
              className="mt-6 self-start"
            >
              Abrir no Google Maps
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ExternalButtonLink>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                label="Dúvidas rápidas"
                title={
                  <>
                    O que perguntam <span className="serif-accent text-accent">antes de vir.</span>
                  </>
                }
              />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={FAQ_ITEMS} defaultOpenIndex={0} />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
