import { useState, type CSSProperties } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  Calculator,
  Check,
  ChevronDown,
  FileText,
  Percent,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import { vehicles } from '@/data/vehicles'
import {
  FINANCE_TERMS,
  buildAmortizationSchedule,
  calculateFinancing,
  getDownPaymentBounds,
  type FinanceTerm,
} from '@/lib/finance'
import { formatCurrency, formatPercent, formatPrice, formatRate } from '@/lib/format'
import { buildFinancingMessage, buildWhatsAppUrl } from '@/lib/whatsapp'
import { usePageMeta } from '@/lib/seo'
import { faqSchema } from '@/lib/schema-org'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion'
import { ExternalButtonLink } from '@/components/ui/Button'
import { SelectField } from '@/components/ui/FormField'
import { SectionHeading } from '@/components/ui/SectionHeading'

const FAQ_ITEMS: AccordionItemData[] = [
  {
    question: 'A simulação do site é a proposta final?',
    answer:
      'Não. Ela usa a Tabela Price e taxas médias de mercado para você ter uma referência realista. A proposta oficial depende da análise de crédito, do seu perfil e do banco escolhido — e a gente acompanha cada etapa com você.',
  },
  {
    question: 'Qual é a entrada mínima?',
    answer:
      'Trabalhamos com entrada a partir de 20% do valor do veículo. Quanto maior a entrada, menor a parcela e o custo total do financiamento. Também é possível usar seu carro atual como parte do pagamento.',
  },
  {
    question: 'Vocês financiam carro de coleção ou com mais de cinco anos?',
    answer:
      'Sim, mas cada caso é analisado individualmente. Alguns bancos têm restrições de ano e quilometragem. Nossa equipe monta a operação com as instituições que aceitam o perfil do veículo.',
  },
  {
    question: 'Posso quitar antecipadamente?',
    answer:
      'Pode. A quitação antecipada é um direito previsto no Código de Defesa do Consumidor, com redução proporcional dos juros. Orientamos a solicitar o cálculo de saldo devedor diretamente ao banco.',
  },
  {
    question: 'Meu nome fica negativado se eu atrasar?',
    answer:
      'Atrasos podem gerar juros e multa previstos em contrato, além de inclusão em órgãos de proteção ao crédito. Antes de qualquer imprevisto, fale com a gente: é possível renegociar as parcelas com o banco.',
  },
]

const DOWN_PAYMENT_PRESETS = [20, 30, 40, 50]

export default function FinancingPage() {
  const [selectedId, setSelectedId] = useState(vehicles[0]?.id ?? '')
  const [months, setMonths] = useState<FinanceTerm>(48)
  const [downPayment, setDownPayment] = useState(() => Math.round((vehicles[0]?.price ?? 0) * 0.3))
  const [showFullTable, setShowFullTable] = useState(false)

  const selected = vehicles.find((vehicle) => vehicle.id === selectedId) ?? vehicles[0]
  const price = selected?.price ?? 0
  const bounds = getDownPaymentBounds(price)
  const result = calculateFinancing({ price, downPayment, months })
  const schedule = buildAmortizationSchedule(result)
  const visibleRows = showFullTable ? schedule : schedule.slice(0, 6)

  const progress =
    bounds.max > bounds.min
      ? Math.min(100, Math.max(0, ((downPayment - bounds.min) / (bounds.max - bounds.min)) * 100))
      : 0

  usePageMeta({
    title: 'Simulador de financiamento',
    description:
      'Simule o financiamento do seu próximo carro de performance na Vértice Motors. Parcelas pela Tabela Price, entrada a partir de 20% e atendimento consultivo.',
    path: '/financiamento',
    jsonLd: faqSchema(
      FAQ_ITEMS.map((item) => ({
        question: item.question,
        answer: typeof item.answer === 'string' ? item.answer : '',
      })),
    ),
  })

  const handleVehicleChange = (value: string) => {
    const next = vehicles.find((vehicle) => vehicle.id === value)
    setSelectedId(value)
    if (next) setDownPayment(Math.round(next.price * 0.3))
    setShowFullTable(false)
  }

  const message = selected
    ? buildFinancingMessage({
        vehicleName: `${selected.brand} ${selected.model} ${selected.year}`,
        price: formatPrice(selected.price),
        downPayment: formatPrice(result.downPayment),
        months,
        monthlyPayment: formatPrice(result.monthlyPayment),
      })
    : ''

  return (
    <>
      <PageHeader
        label="Financiamento"
        title={
          <>
            O carro é seu. <span className="serif-accent text-accent">O ritmo também.</span>
          </>
        }
        description="Uma simulação honesta, sem parcela mágica. Escolha o carro, ajuste a entrada e o prazo, e veja exatamente para onde vai cada real."
      >
        <div className="border border-line bg-bone-deep/40 p-4">
          <div className="flex items-start gap-3">
            <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-muted">
              Tabela Price, taxas médias de mercado e entrada de 20% a 80%. A proposta final é
              construída com o seu perfil.
            </p>
          </div>
        </div>
      </PageHeader>

      <section className="py-12 lg:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="border border-line bg-bone p-5 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="label text-muted">Passo 01</p>
                    <h2 className="mt-1.5 text-[20px] font-semibold tracking-[-0.03em]">
                      Escolha o carro
                    </h2>
                  </div>
                  <BadgeCheck className="h-5 w-5 text-accent" aria-hidden="true" />
                </div>

                <SelectField
                  label="Veículo do acervo"
                  className="mt-5"
                  value={selectedId}
                  onChange={(event) => handleVehicleChange(event.target.value)}
                  options={vehicles.map((vehicle) => ({
                    value: vehicle.id,
                    label: `${vehicle.brand} ${vehicle.model} · ${vehicle.year} · ${formatPrice(vehicle.price)}`,
                  }))}
                />

                <div className="mt-3 flex items-center justify-between gap-4 border border-line bg-bone-deep/30 px-4 py-3">
                  <span className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
                    Valor à vista
                  </span>
                  <span className="font-mono text-[17px] tracking-[-0.03em]">
                    {formatPrice(price)}
                  </span>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="label text-muted">Passo 02</p>
                      <h2 className="mt-1.5 text-[20px] font-semibold tracking-[-0.03em]">
                        Defina a entrada
                      </h2>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[22px] leading-none tracking-[-0.04em]">
                        {formatPrice(result.downPayment)}
                      </p>
                      <p className="mt-1 font-mono text-[8.5px] tracking-[0.12em] text-muted uppercase">
                        {formatPercent(result.downPaymentPercent)} do valor
                      </p>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={bounds.min}
                    max={bounds.max}
                    step={5000}
                    value={downPayment}
                    onChange={(event) => setDownPayment(Number(event.target.value))}
                    aria-label="Valor da entrada"
                    className="range mt-6"
                    style={{ '--range-progress': `${progress}%` } as CSSProperties}
                  />
                  <div className="mt-1 flex items-center justify-between font-mono text-[8.5px] tracking-[0.1em] text-muted uppercase">
                    <span>{formatPrice(bounds.min)} · 20%</span>
                    <span>{formatPrice(bounds.max)} · 80%</span>
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {DOWN_PAYMENT_PRESETS.map((percent) => {
                      const value = Math.round((price * percent) / 100)
                      const active = Math.abs(result.downPayment - value) < 5000
                      return (
                        <button
                          key={percent}
                          type="button"
                          onClick={() => setDownPayment(value)}
                          aria-pressed={active}
                          className={cn(
                            'h-9 border font-mono text-[10px] transition-colors',
                            active
                              ? 'border-ink bg-ink text-bone'
                              : 'border-line text-muted hover:border-ink hover:text-ink',
                          )}
                        >
                          {percent}%
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="label text-muted">Passo 03</p>
                      <h2 className="mt-1.5 text-[20px] font-semibold tracking-[-0.03em]">
                        Escolha o prazo
                      </h2>
                    </div>
                    <p className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                      {formatRate(result.monthlyRate)}
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-5 gap-2">
                    {FINANCE_TERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setMonths(term)}
                        aria-pressed={months === term}
                        className={cn(
                          'flex h-14 flex-col items-center justify-center border font-mono transition-colors',
                          months === term
                            ? 'border-ink bg-ink text-bone'
                            : 'border-line text-muted hover:border-ink hover:text-ink',
                        )}
                      >
                        <span className="text-[15px] font-medium tracking-[-0.03em]">{term}</span>
                        <span className="mt-0.5 text-[7.5px] tracking-[0.12em] uppercase opacity-60">
                          meses
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Análise consultiva',
                    text: 'A gente compara bancos e apresenta a melhor condição para o seu perfil.',
                  },
                  {
                    icon: FileText,
                    title: 'Documentação guiada',
                    text: 'Contrato conferido e explicado antes da assinatura, sem letras miúdas.',
                  },
                  {
                    icon: Wallet,
                    title: 'Troca como entrada',
                    text: 'Avaliamos seu carro atual e usamos o valor como parte do pagamento.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-bone p-5">
                    <item.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    <p className="mt-3 text-[13px] font-semibold">{item.title}</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="bg-ink p-6 text-bone sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="label text-bone/40">Sua simulação</p>
                    <Percent className="h-4 w-4 text-accent" aria-hidden="true" />
                  </div>

                  {selected ? (
                    <div className="mt-4 border-b border-line-dark pb-4">
                      <p className="text-[15px] font-medium">
                        {selected.brand} {selected.model}
                      </p>
                      <p className="mt-1 font-mono text-[9px] tracking-[0.1em] text-bone/40 uppercase">
                        {selected.year} · {selected.version}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-6">
                    <p className="font-mono text-[8px] tracking-[0.16em] text-bone/40 uppercase">
                      Parcela estimada
                    </p>
                    <p className="mt-2 font-mono text-[clamp(2.4rem,4vw,3.4rem)] leading-none font-medium tracking-[-0.06em]">
                      {formatPrice(result.monthlyPayment)}
                    </p>
                    <p className="mt-2 text-[10.5px] text-bone/45">
                      por mês, durante {months} meses
                    </p>
                  </div>

                  <dl className="mt-7 space-y-3 border-t border-line-dark pt-5">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="font-mono text-[8.5px] tracking-[0.12em] text-bone/40 uppercase">
                        Entrada
                      </dt>
                      <dd className="font-mono text-[12px]">{formatPrice(result.downPayment)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="font-mono text-[8.5px] tracking-[0.12em] text-bone/40 uppercase">
                        Valor financiado
                      </dt>
                      <dd className="font-mono text-[12px]">
                        {formatPrice(result.financedAmount)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="font-mono text-[8.5px] tracking-[0.12em] text-bone/40 uppercase">
                        Total em juros
                      </dt>
                      <dd className="font-mono text-[12px]">
                        {formatCurrency(result.totalInterest)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-line-dark pt-3">
                      <dt className="font-mono text-[8.5px] tracking-[0.12em] text-bone/40 uppercase">
                        Total do financiamento
                      </dt>
                      <dd className="font-mono text-[13px] text-accent">
                        {formatCurrency(result.total)}
                      </dd>
                    </div>
                  </dl>

                  <ExternalButtonLink
                    href={buildWhatsAppUrl(message)}
                    variant="accent"
                    className="mt-6 w-full"
                  >
                    Receber proposta oficial
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ExternalButtonLink>

                  <p className="mt-3 text-[9.5px] leading-relaxed text-bone/35">
                    Simulação pela Tabela Price com taxa de {formatRate(result.monthlyRate)}.
                    Valores aproximados, sujeitos a análise de crédito e condições do banco.
                  </p>
                </div>

                <div className="mt-4 border border-line bg-bone-deep/35 p-5">
                  <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-moss" aria-hidden="true" />
                    Sem compromisso e sem consulta ao SPC/Serasa nesta etapa. A análise só acontece
                    quando você decide avançar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-5">
              <SectionHeading
                label="Transparência"
                title={
                  <>
                    Cada parcela, <span className="serif-accent text-accent">explicada.</span>
                  </>
                }
                description="A tabela abaixo mostra a composição do financiamento mês a mês. Os primeiros meses têm mais juros; com o tempo, a amortização do principal cresce."
              />
              <div className="mt-6 flex items-center gap-2 font-mono text-[9px] tracking-[0.1em] text-muted uppercase">
                <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {schedule.length} parcelas · Tabela Price
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="border border-line">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[34rem] border-collapse text-left">
                    <thead className="bg-bone-deep/50">
                      <tr>
                        {['Parcela', 'Pagamento', 'Juros', 'Amortização', 'Saldo'].map((label) => (
                          <th
                            key={label}
                            scope="col"
                            className="border-b border-line px-4 py-3 font-mono text-[8px] font-medium tracking-[0.12em] text-muted uppercase"
                          >
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {visibleRows.map((row) => (
                        <tr key={row.installment} className="border-b border-line last:border-b-0">
                          <td className="px-4 py-2.5 font-mono text-[10.5px] text-muted">
                            {String(row.installment).padStart(2, '0')}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[10.5px]">
                            {formatCurrency(row.payment)}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[10.5px] text-accent-deep">
                            {formatCurrency(row.interest)}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[10.5px]">
                            {formatCurrency(row.principal)}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[10.5px] text-muted">
                            {formatCurrency(row.balance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {schedule.length > 6 ? (
                  <button
                    type="button"
                    onClick={() => setShowFullTable((previous) => !previous)}
                    className="flex w-full items-center justify-center gap-2 border-t border-line py-3 font-mono text-[9px] tracking-[0.14em] text-muted uppercase transition-colors hover:bg-bone-deep/30 hover:text-ink"
                  >
                    {showFullTable ? 'Mostrar menos' : `Ver todas as ${schedule.length} parcelas`}
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform',
                        showFullTable && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone-deep/30 py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                label="Perguntas frequentes"
                title={
                  <>
                    Antes de assinar, <span className="serif-accent text-accent">pergunte.</span>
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
