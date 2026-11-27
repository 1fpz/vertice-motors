import { useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Camera,
  Check,
  ChevronRight,
  CircleDollarSign,
  Gauge,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { usePageMeta } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema-org'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button, ExternalButtonLink } from '@/components/ui/Button'
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/ui/FormField'
import { SmartImage } from '@/components/ui/SmartImage'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

interface TradeForm {
  brand: string
  model: string
  version: string
  year: string
  km: string
  condition: string
  name: string
  phone: string
  email: string
  notes: string
  consent: boolean
}

const EMPTY_FORM: TradeForm = {
  brand: '',
  model: '',
  version: '',
  year: '',
  km: '',
  condition: '',
  name: '',
  phone: '',
  email: '',
  notes: '',
  consent: false,
}

const CONDITIONS = [
  { value: 'excelente', label: 'Excelente — sem detalhes aparentes' },
  { value: 'muito-bom', label: 'Muito bom — marcas mínimas de uso' },
  { value: 'bom', label: 'Bom — uso normal, pequenos detalhes' },
  { value: 'detalhes', label: 'Com detalhes a reparar' },
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: 25 }, (_, index) => {
  const year = currentYear - index
  return { value: String(year), label: `${year}/${year}` }
})

const STEPS = [
  { title: 'Seu carro', hint: 'Modelo, ano e quilometragem' },
  { title: 'Contato', hint: 'Como falamos com você' },
  { title: 'Revisão', hint: 'Confira e envie' },
]

const BENEFITS = [
  {
    icon: CircleDollarSign,
    title: 'Avaliação justa',
    text: 'Preço baseado em mercado, laudo e histórico — não em leilão de desconto.',
  },
  {
    icon: ShieldCheck,
    title: 'Laudo independente',
    text: 'A avaliação é feita com checklist técnico e transparência total.',
  },
  {
    icon: Sparkles,
    title: 'Troca ou venda direta',
    text: 'Use o valor como entrada no próximo carro ou receba à vista.',
  },
]

function buildTradeMessage(form: TradeForm): string {
  const condition =
    CONDITIONS.find((item) => item.value === form.condition)?.label ?? form.condition
  return [
    'Olá! Gostaria de avaliar meu carro na Vértice Motors.',
    '',
    `Veículo: ${form.brand} ${form.model} ${form.version}`.trim(),
    `Ano: ${form.year}`,
    `Quilometragem: ${Number(form.km).toLocaleString('pt-BR')} km`,
    `Estado: ${condition}`,
    '',
    `Nome: ${form.name}`,
    `Telefone: ${form.phone}`,
    form.email ? `E-mail: ${form.email}` : '',
    form.notes ? `Observações: ${form.notes}` : '',
    '',
    'Podem me explicar como funciona a avaliação?',
  ]
    .filter(Boolean)
    .join('\n')
}

export default function TradeInPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<TradeForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof TradeForm, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const { toast } = useToast()

  usePageMeta({
    title: 'Venda ou troque seu carro',
    description:
      'Avalie seu carro esportivo na Vértice Motors. Troca com laudo independente, proposta transparente e uso do valor como entrada no próximo carro.',
    path: '/venda-seu-carro',
    jsonLd: breadcrumbSchema([
      { name: 'Início', path: '/' },
      { name: 'Venda seu carro', path: '/venda-seu-carro' },
    ]),
  })

  const update = <K extends keyof TradeForm>(key: K, value: TradeForm[K]) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const validateStep = (index: number): boolean => {
    const nextErrors: Partial<Record<keyof TradeForm, string>> = {}

    if (index === 0) {
      if (form.brand.trim().length < 2) nextErrors.brand = 'Informe a marca.'
      if (form.model.trim().length < 1) nextErrors.model = 'Informe o modelo.'
      if (!form.year) nextErrors.year = 'Escolha o ano.'
      if (!form.km || Number(form.km) < 0) nextErrors.km = 'Informe a quilometragem.'
      if (!form.condition) nextErrors.condition = 'Escolha o estado do carro.'
    }

    if (index === 1) {
      if (form.name.trim().length < 3) nextErrors.name = 'Informe seu nome completo.'
      if (form.phone.replace(/\D/g, '').length < 10) {
        nextErrors.phone = 'Informe um telefone com DDD.'
      }
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        nextErrors.email = 'Verifique o endereço de e-mail.'
      }
      if (!form.consent) nextErrors.consent = 'Precisamos da sua autorização.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const goNext = () => {
    if (!validateStep(step)) return
    setStep((previous) => Math.min(2, previous + 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = () => {
    setStep((previous) => Math.max(0, previous - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // O botão "Continuar" é substituído pelo envio ao avançar para a revisão.
    // Alguns navegadores disparam o submit do novo botão durante essa troca.
    if (step !== 2) return

    if (!validateStep(0) || !validateStep(1)) {
      setStep(0)
      return
    }

    window.open(buildWhatsAppUrl(buildTradeMessage(form)), '_blank', 'noopener,noreferrer')
    toast('Avaliação solicitada no WhatsApp. Obrigado!', 'success')
    setSubmitted(true)
  }

  const reset = () => {
    setForm(EMPTY_FORM)
    setErrors({})
    setSubmitted(false)
    setStep(0)
  }

  return (
    <>
      <PageHeader
        label="Venda seu carro"
        title={
          <>
            Seu próximo carro pode{' '}
            <span className="serif-accent text-accent">começar no atual.</span>
          </>
        }
        description="Avaliamos carros de performance e coleção com o mesmo cuidado que escolhemos os nossos. Proposta clara, sem pressão e com laudo independente."
      >
        <div className="flex items-center gap-4 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-ink text-bone">
            <BadgeCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[13px] font-medium">Avaliação em até 1 dia útil</p>
            <p className="mt-1 text-[11px] text-muted">Presencial ou por fotos e documentos.</p>
          </div>
        </div>
      </PageHeader>

      <section className="py-12 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="border border-line bg-bone">
                <div className="border-b border-line px-5 py-4 sm:px-7">
                  <div className="flex items-center justify-between gap-4">
                    {STEPS.map((item, index) => (
                      <div key={item.title} className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            'flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[10px] transition-colors',
                            index < step
                              ? 'border-moss bg-moss text-white'
                              : index === step
                                ? 'border-accent bg-accent text-white'
                                : 'border-line text-muted',
                          )}
                        >
                          {index < step ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            String(index + 1).padStart(2, '0')
                          )}
                        </span>
                        <div className="hidden min-w-0 sm:block">
                          <p
                            className={cn(
                              'truncate text-[11.5px] font-medium',
                              index === step ? 'text-ink' : 'text-muted',
                            )}
                          >
                            {item.title}
                          </p>
                          <p className="truncate font-mono text-[7.5px] tracking-[0.1em] text-muted/70 uppercase">
                            {item.hint}
                          </p>
                        </div>
                        {index < STEPS.length - 1 ? (
                          <ChevronRight
                            className="hidden h-3.5 w-3.5 shrink-0 text-line sm:block"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>

                {submitted ? (
                  <div className="px-5 py-12 text-center sm:px-10">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-moss text-white">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 text-h3">Avaliação a caminho.</h2>
                    <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
                      Sua mensagem foi preparada no WhatsApp. Se a janela não abriu, use o botão
                      abaixo. Em até um dia útil retornamos com os próximos passos.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <ExternalButtonLink
                        href={buildWhatsAppUrl(buildTradeMessage(form))}
                        variant="accent"
                      >
                        Abrir WhatsApp
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </ExternalButtonLink>
                      <Button variant="outline" onClick={reset}>
                        Enviar outro carro
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-7">
                    {step === 0 ? (
                      <div>
                        <div className="mb-6">
                          <p className="label text-muted">Etapa 01</p>
                          <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">
                            Sobre o seu carro
                          </h2>
                          <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                            Quanto mais detalhes, mais precisa a primeira proposta.
                          </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <TextField
                            label="Marca"
                            required
                            value={form.brand}
                            onChange={(event) => update('brand', event.target.value)}
                            error={errors.brand}
                            placeholder="Ex.: Porsche"
                          />
                          <TextField
                            label="Modelo"
                            required
                            value={form.model}
                            onChange={(event) => update('model', event.target.value)}
                            error={errors.model}
                            placeholder="Ex.: 911 Carrera"
                          />
                          <TextField
                            label="Versão"
                            value={form.version}
                            onChange={(event) => update('version', event.target.value)}
                            placeholder="Ex.: S 3.0"
                            className="sm:col-span-2"
                          />
                          <SelectField
                            label="Ano"
                            required
                            placeholder="Escolha"
                            value={form.year}
                            onChange={(event) => update('year', event.target.value)}
                            options={YEARS}
                            error={errors.year}
                          />
                          <TextField
                            label="Quilometragem"
                            required
                            type="number"
                            inputMode="numeric"
                            min={0}
                            value={form.km}
                            onChange={(event) => update('km', event.target.value)}
                            error={errors.km}
                            placeholder="Ex.: 18500"
                          />
                          <SelectField
                            label="Estado geral"
                            required
                            placeholder="Escolha"
                            value={form.condition}
                            onChange={(event) => update('condition', event.target.value)}
                            options={CONDITIONS}
                            error={errors.condition}
                            className="sm:col-span-2"
                          />
                        </div>

                        <div className="mt-5 flex items-start gap-2.5 border border-line bg-bone-deep/30 p-4">
                          <Camera
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <p className="text-[11px] leading-relaxed text-muted">
                            Tem fotos? Ótimo. Você poderá enviá-las direto no WhatsApp depois de
                            concluir o formulário.
                          </p>
                        </div>
                      </div>
                    ) : null}

                    {step === 1 ? (
                      <div>
                        <div className="mb-6">
                          <p className="label text-muted">Etapa 02</p>
                          <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">
                            Como falamos com você
                          </h2>
                          <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                            Uma pessoa da equipe responde — não um robô.
                          </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <TextField
                            label="Nome completo"
                            required
                            autoComplete="name"
                            value={form.name}
                            onChange={(event) => update('name', event.target.value)}
                            error={errors.name}
                            className="sm:col-span-2"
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
                          <TextAreaField
                            label="Algo mais sobre o carro?"
                            rows={4}
                            value={form.notes}
                            onChange={(event) => update('notes', event.target.value)}
                            placeholder="Histórico, revisões, opcionais, detalhes de pintura, financiamento em aberto..."
                            className="sm:col-span-2"
                          />
                        </div>

                        <CheckboxField
                          name="trade-consent"
                          checked={form.consent}
                          onChange={(checked) => update('consent', checked)}
                          error={errors.consent}
                          className="mt-5"
                          label="Autorizo o contato da Vértice Motors sobre esta avaliação e o uso dos dados conforme a Política de Privacidade."
                        />
                      </div>
                    ) : null}

                    {step === 2 ? (
                      <div>
                        <div className="mb-6">
                          <p className="label text-muted">Etapa 03</p>
                          <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">
                            Confira antes de enviar
                          </h2>
                          <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                            Você será direcionado ao WhatsApp com esta mensagem pronta.
                          </p>
                        </div>

                        <div className="divide-y divide-line border-y border-line">
                          <div className="flex items-start justify-between gap-6 py-4">
                            <div>
                              <p className="label text-muted">Veículo</p>
                              <p className="mt-1.5 text-[14px] font-medium">
                                {form.brand} {form.model}
                              </p>
                              {form.version ? (
                                <p className="mt-0.5 text-[11.5px] text-muted">{form.version}</p>
                              ) : null}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-auto px-0 py-1"
                              onClick={() => setStep(0)}
                            >
                              Editar
                            </Button>
                          </div>
                          <div className="flex items-start justify-between gap-6 py-4">
                            <div>
                              <p className="label text-muted">Ano e km</p>
                              <p className="mt-1.5 text-[14px] font-medium">
                                {form.year} · {Number(form.km).toLocaleString('pt-BR')} km
                              </p>
                              <p className="mt-0.5 text-[11.5px] text-muted">
                                {CONDITIONS.find((item) => item.value === form.condition)?.label}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-auto px-0 py-1"
                              onClick={() => setStep(0)}
                            >
                              Editar
                            </Button>
                          </div>
                          <div className="flex items-start justify-between gap-6 py-4">
                            <div>
                              <p className="label text-muted">Contato</p>
                              <p className="mt-1.5 text-[14px] font-medium">{form.name}</p>
                              <p className="mt-0.5 text-[11.5px] text-muted">
                                {form.phone}
                                {form.email ? ` · ${form.email}` : ''}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-auto px-0 py-1"
                              onClick={() => setStep(1)}
                            >
                              Editar
                            </Button>
                          </div>
                        </div>

                        {form.notes ? (
                          <div className="mt-5 border border-line bg-bone-deep/30 p-4">
                            <p className="label text-muted">Observações</p>
                            <p className="mt-2 text-[12px] leading-relaxed whitespace-pre-line text-muted">
                              {form.notes}
                            </p>
                          </div>
                        ) : null}

                        <p className="mt-5 flex items-start gap-2 text-[10.5px] leading-relaxed text-muted">
                          <ShieldCheck
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          A avaliação não compromete a venda. Você decide se aceita a proposta.
                        </p>
                      </div>
                    ) : null}

                    <div className="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                      {step > 0 ? (
                        <Button
                          variant="ghost"
                          onClick={goBack}
                          className="justify-start px-0 sm:justify-center sm:px-6"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          Voltar
                        </Button>
                      ) : (
                        <span className="hidden sm:block" />
                      )}

                      <span className={cn(step < 2 ? 'contents' : 'hidden')}>
                        <Button variant="primary" onClick={goNext}>
                          Continuar
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </span>
                      <span className={cn(step === 2 ? 'contents' : 'hidden')}>
                        <Button type="submit" variant="accent">
                          <WhatsAppIcon className="h-4 w-4" />
                          Enviar pelo WhatsApp
                        </Button>
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden">
                <SmartImage
                  base="lifestyle-mustang"
                  alt="Carro esportivo visto de perto no showroom"
                  ratio="4/3"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute right-4 bottom-4 left-4 border-t-2 border-accent bg-bone/95 px-4 py-3 backdrop-blur-md">
                  <p className="label text-muted">Curadoria Vértice</p>
                  <p className="mt-1 text-[13px] font-medium">
                    Seu usado entra no acervo com histórico completo.
                  </p>
                </div>
              </div>

              <div className="mt-4 divide-y divide-line border-y border-line">
                {BENEFITS.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4 py-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line">
                      <benefit.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold">{benefit.title}</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                        {benefit.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 bg-ink p-5 text-bone">
                <div className="flex items-start gap-3">
                  <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-[13px] font-medium">Carro de coleção ou baixa km?</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-bone/50">
                      Temos uma esteira específica para unidades raras. Conte a história do carro no
                      formulário — ela vale na avaliação.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
