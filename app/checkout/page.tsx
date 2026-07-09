"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import { Icon } from "@/components/Icon";
import { formatPrice } from "@/lib/products";

type Errors = Partial<Record<"email" | "cpf" | "cep" | "cardNumber" | "cardExpiry" | "cardCvv", string>>;

export default function CheckoutPage() {
  const { items, subtotal, clearCart, hydrated } = useCart();
  const router = useRouter();
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [payment, setPayment] = useState<"pix" | "card">("card");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState({
    email: "",
    cpf: "",
    cep: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    installments: "10",
  });

  const total = payment === "pix" ? subtotal * 0.95 : subtotal;

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = (): boolean => {
    const next: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Informe um e-mail válido";
    if (form.cpf.replace(/\D/g, "").length !== 11) next.cpf = "CPF deve ter 11 dígitos";
    if (form.cep.replace(/\D/g, "").length !== 8) next.cep = "CEP deve ter 8 dígitos";
    if (payment === "card") {
      if (form.cardNumber.replace(/\D/g, "").length < 13) next.cardNumber = "Número de cartão inválido";
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) next.cardExpiry = "Use o formato MM/AA";
      if (!/^\d{3,4}$/.test(form.cardCvv)) next.cardCvv = "CVV inválido";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    if (items.length === 0 || !validate()) return;
    setSubmitting(true);
    const order = {
      number: `LME-${Math.floor(1000000 + Math.random() * 9000000)}`,
      total,
      payment,
      itemCount: items.reduce((acc, i) => acc + i.qty, 0),
      date: new Date().toISOString(),
    };
    sessionStorage.setItem("lume-last-order", JSON.stringify(order));
    clearCart();
    router.push("/pedido-confirmado");
  };

  if (hydrated && items.length === 0 && !submitting) {
    return (
      <main className="pt-32 pb-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen text-center flex flex-col items-center gap-md">
        <h1 className="font-display text-headline-md text-primary">Sua sacola está vazia</h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Adicione peças à sacola antes de finalizar a compra.
        </p>
        <Link
          href="/catalogo"
          className="px-lg py-4 bg-primary text-on-primary font-body text-label-md font-semibold uppercase tracking-widest rounded-lg hover:opacity-90 transition-all"
        >
          Explorar Coleção
        </Link>
      </main>
    );
  }

  const inputClass = (error?: string) =>
    `w-full bg-surface-container-low border-b py-3 px-2 font-body text-body-md outline-none transition-all ${
      error ? "border-error" : "border-primary focus:border-secondary"
    }`;

  return (
    <main className="pt-24 pb-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Etapas */}
        <div className="lg:col-span-7 space-y-lg">
          <div className="hidden md:flex items-center gap-md border-b border-outline-variant/30 pb-md">
            {["Identificação", "Entrega", "Pagamento"].map((step, i) => (
              <div key={step} className="flex items-center gap-md">
                {i > 0 && <div className="h-px w-8 bg-outline-variant/30" />}
                <div className="flex items-center gap-base text-primary font-semibold">
                  <span className="w-6 h-6 rounded-full border border-primary flex items-center justify-center text-[10px]">
                    {i + 1}
                  </span>
                  <span className="font-body text-label-md font-semibold uppercase tracking-widest">{step}</span>
                </div>
              </div>
            ))}
          </div>

          {/* 1. Identificação */}
          <section className="space-y-md">
            <h2 className="font-display text-headline-md text-primary">Identificação</h2>
            <p className="text-on-surface-variant font-body text-body-md">
              Solicitamos apenas o essencial para processar seu pedido com exclusividade.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md pt-sm">
              <div className="space-y-xs">
                <label className="font-body text-label-md font-semibold text-on-surface-variant uppercase">E-mail</label>
                <input
                  className={inputClass(errors.email)}
                  placeholder="exemplo@lume.com"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                />
                {errors.email && <p className="text-error text-caption font-body">{errors.email}</p>}
              </div>
              <div className="space-y-xs">
                <label className="font-body text-label-md font-semibold text-on-surface-variant uppercase">CPF</label>
                <input
                  className={inputClass(errors.cpf)}
                  placeholder="000.000.000-00"
                  type="text"
                  value={form.cpf}
                  onChange={set("cpf")}
                />
                {errors.cpf && <p className="text-error text-caption font-body">{errors.cpf}</p>}
              </div>
            </div>
          </section>

          {/* 2. Entrega */}
          <section className="space-y-md border-t border-outline-variant/20 pt-lg">
            <h2 className="font-display text-headline-md text-primary">Entrega</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="space-y-xs">
                <label className="font-body text-label-md font-semibold text-on-surface-variant uppercase">CEP</label>
                <input
                  className={inputClass(errors.cep)}
                  placeholder="00000-000"
                  type="text"
                  value={form.cep}
                  onChange={set("cep")}
                />
                {errors.cep && <p className="text-error text-caption font-body">{errors.cep}</p>}
              </div>
              <div className="flex items-end pb-2">
                <a
                  className="text-primary font-body text-label-md font-semibold underline underline-offset-4"
                  href="https://buscacepinter.correios.com.br/app/endereco/index.php"
                  target="_blank"
                  rel="noreferrer"
                >
                  Não sei meu CEP
                </a>
              </div>
            </div>
          </section>

          {/* 3. Pagamento */}
          <section className="space-y-md border-t border-outline-variant/20 pt-lg pb-md">
            <h2 className="font-display text-headline-md text-primary">Pagamento</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <button
                type="button"
                onClick={() => setPayment("pix")}
                className={`relative text-left cursor-pointer border p-md rounded-lg transition-all bg-surface-container-lowest ${
                  payment === "pix" ? "border-primary ring-1 ring-primary" : "border-outline-variant/30 hover:border-primary"
                }`}
              >
                <Icon name="qr_code_2" className="text-primary mb-2" />
                <p className="font-body text-title-lg text-primary">Pix</p>
                <p className="text-secondary font-semibold text-body-md mt-1 font-body">5% de desconto exclusivo</p>
                <p className="text-on-surface-variant text-caption mt-2 font-body">Aprovação instantânea</p>
              </button>
              <button
                type="button"
                onClick={() => setPayment("card")}
                className={`relative text-left cursor-pointer border p-md rounded-lg transition-all bg-surface-container-lowest ${
                  payment === "card" ? "border-primary ring-1 ring-primary" : "border-outline-variant/30 hover:border-primary"
                }`}
              >
                <Icon name="credit_card" className="text-primary mb-2" />
                <p className="font-body text-title-lg text-primary">Cartão de Crédito</p>
                <p className="text-on-surface-variant text-body-md mt-1 font-body">Em até 10x sem juros</p>
                <p className="text-on-surface-variant text-caption mt-2 font-body">Visa, Master, Amex, Elo</p>
              </button>
            </div>

            {payment === "card" && (
              <div className="mt-lg p-md md:p-lg bg-surface-container-low rounded-xl space-y-md">
                <div className="space-y-xs">
                  <label className="font-body text-label-md font-semibold text-on-surface-variant uppercase">
                    Número do Cartão
                  </label>
                  <input
                    className={inputClass(errors.cardNumber)}
                    placeholder="0000 0000 0000 0000"
                    type="text"
                    inputMode="numeric"
                    value={form.cardNumber}
                    onChange={set("cardNumber")}
                  />
                  {errors.cardNumber && <p className="text-error text-caption font-body">{errors.cardNumber}</p>}
                </div>
                <div className="grid grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-body text-label-md font-semibold text-on-surface-variant uppercase">Validade</label>
                    <input
                      className={inputClass(errors.cardExpiry)}
                      placeholder="MM/AA"
                      type="text"
                      value={form.cardExpiry}
                      onChange={set("cardExpiry")}
                    />
                    {errors.cardExpiry && <p className="text-error text-caption font-body">{errors.cardExpiry}</p>}
                  </div>
                  <div className="space-y-xs">
                    <label className="font-body text-label-md font-semibold text-on-surface-variant uppercase">CVV</label>
                    <input
                      className={inputClass(errors.cardCvv)}
                      placeholder="000"
                      type="text"
                      inputMode="numeric"
                      value={form.cardCvv}
                      onChange={set("cardCvv")}
                    />
                    {errors.cardCvv && <p className="text-error text-caption font-body">{errors.cardCvv}</p>}
                  </div>
                </div>
                <div className="space-y-xs">
                  <label className="font-body text-label-md font-semibold text-on-surface-variant uppercase">Parcelas</label>
                  <select
                    className="w-full bg-transparent border-b border-outline-variant py-3 px-2 appearance-none font-body text-body-md outline-none"
                    value={form.installments}
                    onChange={set("installments")}
                  >
                    {[1, 2, 5, 10].map((n) => (
                      <option key={n} value={n}>
                        {n}x de {formatPrice(total / n)} (Sem juros)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </section>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full bg-primary text-on-primary py-5 rounded-lg font-body text-label-md font-semibold uppercase tracking-[0.2em] shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-base disabled:opacity-60"
          >
            {submitting ? "Processando..." : "Finalizar Compra"}
            <Icon name="lock" />
          </button>
        </div>

        {/* Resumo */}
        <div className="lg:col-span-5">
          <aside className="lg:sticky lg:top-28 bg-white p-md md:p-lg rounded-xl shadow-sm border border-surface-variant/50">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-display text-headline-sm text-primary">Resumo</h3>
              <button
                className="lg:hidden text-primary flex items-center gap-xs font-body text-label-md font-semibold"
                onClick={() => setSummaryOpen((v) => !v)}
              >
                Ver itens
                <Icon name="expand_more" className={`transition-transform ${summaryOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
            <div className={`space-y-md mb-lg ${summaryOpen ? "" : "hidden lg:block"}`}>
              {items.map((item, i) => (
                <div
                  key={`${item.slug}-${item.size}-${item.color}`}
                  className={`flex gap-md ${i > 0 ? "pt-md border-t border-outline-variant/10" : ""}`}
                >
                  <div className="relative w-20 h-28 bg-surface-container overflow-hidden rounded shrink-0">
                    <Image src={item.product.image} alt={item.product.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h4 className="font-body text-body-lg font-semibold text-primary leading-tight">
                        {item.product.name}
                        {item.qty > 1 && <span className="text-on-surface-variant font-normal"> ×{item.qty}</span>}
                      </h4>
                      <p className="text-caption text-on-surface-variant mt-1 font-body">
                        Tam: {item.size} | Cor: {item.color}
                      </p>
                    </div>
                    <p className="font-semibold text-primary font-body">{formatPrice(item.product.price * item.qty)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-sm pt-md border-t border-primary/10">
              <div className="flex justify-between text-on-surface-variant font-body text-body-md">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {payment === "pix" && (
                <div className="flex justify-between text-secondary font-body text-body-md font-semibold">
                  <span>Desconto Pix (5%)</span>
                  <span>-{formatPrice(subtotal * 0.05)}</span>
                </div>
              )}
              <div className="flex justify-between text-on-surface-variant font-body text-body-md">
                <span>Entrega</span>
                <span className="text-secondary uppercase tracking-widest text-[10px] font-bold">Grátis</span>
              </div>
              <div className="flex justify-between items-center text-primary font-semibold pt-base">
                <span className="font-body text-title-lg">Total</span>
                <div className="text-right">
                  <span className="text-headline-sm block font-body">{formatPrice(total)}</span>
                  <span className="text-caption font-normal text-on-surface-variant font-body">
                    ou 10x de {formatPrice(total / 10)}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-lg p-md bg-surface-container-highest/50 rounded-lg flex items-start gap-base">
              <Icon name="verified_user" className="text-outline" />
              <p className="text-caption text-on-surface-variant leading-relaxed font-body">
                Sua compra na <strong>LUME</strong> é 100% segura. Utilizamos criptografia de ponta a ponta para
                proteger seus dados.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
