"use client";

import Image from "next/image";
import {
  Bell,
  CalendarDays,
  Cat,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Dog,
  Download,
  FileText,
  HeartPulse,
  Home,
  Menu,
  MoreHorizontal,
  PawPrint,
  Plus,
  QrCode,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Syringe,
  UserRound,
  X,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type Vaccine = {
  name: string;
  date: string;
  next: string;
  clinic: string;
  status: "Em dia" | "Próxima";
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type PetId = "Bento" | "Nina";

type PetProfile = {
  id: PetId;
  species: "dog" | "cat";
  image: string;
  imageAlt: string;
  breedAndSex: string;
  age: string;
  weight: string;
  microchip: string;
  cardId: string;
  healthScore: number;
  nextCare: {
    title: string;
    month: string;
    day: string;
    countdown: string;
    detail: string;
  };
  vaccines: Vaccine[];
  history: Array<{
    title: string;
    meta: string;
    color: string;
    icon: "vaccine" | "health" | "shield";
  }>;
};

const pets: Record<PetId, PetProfile> = {
  Bento: {
    id: "Bento",
    species: "dog",
    image: `${basePath}/bento-profile.png`,
    imageAlt: "Bento, um golden retriever sorridente",
    breedAndSex: "Golden Retriever • Macho",
    age: "3 anos",
    weight: "29,4 kg",
    microchip: "✓ Ativo",
    cardId: "WP-003184",
    healthScore: 92,
    nextCare: {
      title: "Gripe canina",
      month: "set",
      day: "12",
      countdown: "Faltam 46 dias",
      detail: "Dose anual • 09:30",
    },
    vaccines: [
      {
        name: "V10",
        date: "18 jun 2026",
        next: "18 jun 2027",
        clinic: "Vet Vila Madalena",
        status: "Em dia",
      },
      {
        name: "Antirrábica",
        date: "18 jun 2026",
        next: "18 jun 2027",
        clinic: "Vet Vila Madalena",
        status: "Em dia",
      },
      {
        name: "Gripe canina",
        date: "12 set 2025",
        next: "12 set 2026",
        clinic: "Clínica Pata & Cia",
        status: "Próxima",
      },
    ],
    history: [
      { icon: "vaccine", title: "Vacina V10 aplicada", meta: "18 jun • Vet Vila Madalena", color: "bg-mint" },
      { icon: "health", title: "Consulta de rotina", meta: "02 mai • Dra. Ana Reis", color: "bg-[#f5e2d4]" },
      { icon: "shield", title: "Antipulgas administrado", meta: "14 abr • Simparic 40–60 kg", color: "bg-[#fff1dc]" },
    ],
  },
  Nina: {
    id: "Nina",
    species: "cat",
    image: `${basePath}/nina-profile.png`,
    imageAlt: "Nina, uma gata tricolor de olhos verdes",
    breedAndSex: "SRD tricolor • Fêmea",
    age: "2 anos",
    weight: "4,6 kg",
    microchip: "✓ Ativo",
    cardId: "WP-006527",
    healthScore: 88,
    nextCare: {
      title: "Vermífugo",
      month: "ago",
      day: "22",
      countdown: "Faltam 25 dias",
      detail: "Dose semestral • 10:00",
    },
    vaccines: [
      {
        name: "V4 felina",
        date: "10 mar 2026",
        next: "10 mar 2027",
        clinic: "Clínica Pata & Cia",
        status: "Em dia",
      },
      {
        name: "Antirrábica",
        date: "10 mar 2026",
        next: "10 mar 2027",
        clinic: "Clínica Pata & Cia",
        status: "Em dia",
      },
      {
        name: "Vermifugação",
        date: "22 fev 2026",
        next: "22 ago 2026",
        clinic: "Vet Vila Madalena",
        status: "Próxima",
      },
    ],
    history: [
      { icon: "vaccine", title: "Vacina V4 aplicada", meta: "10 mar • Clínica Pata & Cia", color: "bg-mint" },
      { icon: "health", title: "Exame FIV/FELV", meta: "03 mar • Resultado negativo", color: "bg-[#f5e2d4]" },
      { icon: "shield", title: "Antipulgas administrado", meta: "20 fev • Revolution 6%", color: "bg-[#fff1dc]" },
    ],
  },
};

const nav = [
  { label: "Início", icon: Home },
  { label: "Carteira", icon: FileText },
  { label: "Agenda", icon: CalendarDays },
  { label: "Perfil", icon: UserRound },
];

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-10 place-items-center rounded-2xl bg-lime text-forest">
        <PawPrint size={21} strokeWidth={2.4} />
      </div>
      <span className="font-display text-[28px] leading-none tracking-tight">WePet</span>
    </div>
  );
}

function SideNav() {
  const [active, setActive] = useState("Início");
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-forest/10 bg-warm px-6 py-7 lg:flex">
      <Brand />
      <div className="mt-12 space-y-2">
        {nav.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setActive(label)}
            className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-bold transition ${
              active === label
                ? "bg-forest text-white shadow-card"
                : "text-ink/55 hover:bg-forest/5 hover:text-forest"
            }`}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </div>
      <div className="mt-auto rounded-3xl bg-mint p-5">
        <div className="mb-4 grid size-10 place-items-center rounded-2xl bg-white/70 text-forest">
          <CircleHelp size={20} />
        </div>
        <p className="text-sm font-extrabold text-forest">Precisa de ajuda?</p>
        <p className="mt-1 text-xs leading-relaxed text-forest/60">Fale com o time WePet.</p>
        <button className="mt-4 text-xs font-extrabold text-forest underline decoration-forest/30 underline-offset-4">
          Abrir suporte
        </button>
      </div>
      <button className="mt-5 flex items-center gap-3 rounded-2xl p-2 text-left hover:bg-forest/5">
        <div className="grid size-10 place-items-center rounded-full bg-[#f1c9a5] text-sm font-extrabold text-forest">MA</div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">Marina Alves</p>
          <p className="truncate text-xs text-ink/45">Minha conta</p>
        </div>
        <MoreHorizontal className="ml-auto text-ink/35" size={18} />
      </button>
    </aside>
  );
}

function Topbar({ petName, onNotifications }: { petName: PetId; onNotifications: () => void }) {
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="mb-7 flex items-center justify-between gap-4 md:mb-9">
      <div>
        <p className="mb-1 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-forest/50">
          <Sparkles size={14} className="text-coral" />
          Terça-feira, 28 de julho
        </p>
        <h1 className="font-display text-3xl leading-tight tracking-tight text-ink md:text-[42px]">
          Olá, Marina!
        </h1>
        <p className="mt-1 hidden text-sm text-ink/50 sm:block">{petName} está com os cuidados em dia.</p>
      </div>
      <div className="flex items-center gap-2">
        <div className={`relative hidden h-11 shrink-0 transition-all sm:block ${searchOpen ? "w-56" : "w-11"}`}>
          {searchOpen && (
            <input
              autoFocus
              placeholder="Buscar na carteira"
              className="h-11 w-full rounded-full border border-forest/10 bg-white pl-4 pr-11 text-sm outline-none ring-lime transition focus:ring-2"
            />
          )}
          <button
            onClick={() => setSearchOpen((value) => !value)}
            aria-label="Buscar"
            className="absolute right-0 top-0 grid size-11 place-items-center rounded-full border border-forest/10 bg-white text-forest transition hover:bg-mint"
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>
        </div>
        <button
          onClick={onNotifications}
          aria-label="Notificações"
          className="relative grid size-11 place-items-center rounded-full border border-forest/10 bg-white text-forest transition hover:bg-mint"
        >
          <Bell size={18} />
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-coral ring-2 ring-white" />
        </button>
        <button className="grid size-11 place-items-center rounded-full bg-forest text-white lg:hidden" aria-label="Abrir menu">
          <Menu size={19} />
        </button>
      </div>
    </header>
  );
}

function PetSwitcher({
  activePet,
  onSelect,
}: {
  activePet: PetId;
  onSelect: (pet: PetId) => void;
}) {
  return (
    <div className="hide-scrollbar mb-5 flex items-center gap-2 overflow-x-auto pb-1">
      {(Object.keys(pets) as PetId[]).map((petId) => {
        const pet = pets[petId];
        const PetIcon = pet.species === "cat" ? Cat : Dog;
        return (
          <button
            key={petId}
            onClick={() => onSelect(petId)}
            aria-pressed={activePet === petId}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-extrabold transition ${
              activePet === petId
                ? "border-forest bg-forest text-white"
                : "border-forest/10 bg-white text-ink/60 hover:border-forest/30"
            }`}
          >
            <span className={`grid size-6 place-items-center rounded-full ${activePet === petId ? "bg-white/15" : "bg-mint"}`}>
              <PetIcon size={14} />
            </span>
            {petId}
          </button>
        );
      })}
      <button className="flex shrink-0 items-center gap-1.5 rounded-full border border-dashed border-forest/25 px-4 py-2.5 text-xs font-extrabold text-forest hover:bg-white">
        <Plus size={14} /> Adicionar pet
      </button>
    </div>
  );
}

function PetCard({ pet, onQr }: { pet: PetProfile; onQr: () => void }) {
  return (
    <section className="noise relative overflow-hidden rounded-[30px] bg-forest p-5 text-white shadow-soft sm:p-7">
      <div className="absolute -right-16 -top-24 size-64 rounded-full border-[50px] border-white/[0.035]" />
      <div className="relative flex flex-col gap-5 sm:flex-row">
        <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-[24px] sm:h-auto sm:w-[190px]">
          <Image
            key={pet.id}
            src={pet.image}
            alt={pet.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 190px"
          />
          <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-extrabold text-forest backdrop-blur">
            <span className="size-1.5 rounded-full bg-emerald-500" /> Saudável
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime">Meu companheiro</p>
              <h2 className="mt-1 font-display text-[38px] leading-none">{pet.id}</h2>
              <p className="mt-2 text-sm text-white/60">{pet.breedAndSex}</p>
            </div>
            <button className="rounded-full border border-white/15 px-3 py-2 text-xs font-bold text-white/80 transition hover:bg-white/10">
              Editar
            </button>
          </div>
          <div className="my-5 h-px bg-white/10" />
          <dl className="grid grid-cols-3 gap-3">
            {[
              ["Idade", pet.age],
              ["Peso", pet.weight],
              ["Microchip", pet.microchip],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-white/40">{label}</dt>
                <dd className="mt-1 text-xs font-extrabold sm:text-sm">{value}</dd>
              </div>
            ))}
          </dl>
          <button
            onClick={onQr}
            className="mt-auto flex w-full items-center justify-center gap-2 rounded-2xl bg-lime px-4 py-3.5 text-sm font-extrabold text-forest transition hover:bg-white sm:w-max sm:px-5"
          >
            <QrCode size={18} /> Abrir cartão digital
          </button>
        </div>
      </div>
    </section>
  );
}

function HealthScore({ pet }: { pet: PetProfile }) {
  return (
    <section className="rounded-[30px] border border-forest/10 bg-[#e6f1df] p-6 shadow-card">
      <div className="flex items-start justify-between">
        <div className="grid size-12 place-items-center rounded-2xl bg-white/70 text-forest">
          <HeartPulse size={23} />
        </div>
        <span className="rounded-full bg-white/70 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-forest">
          Tudo certo
        </span>
      </div>
      <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-forest/50">Índice de cuidado</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <h3 className="font-display text-[46px] leading-none text-forest">{pet.healthScore}%</h3>
        <p className="max-w-[130px] text-right text-xs leading-relaxed text-forest/60">
          {pet.id} está muito bem {pet.species === "dog" ? "cuidado" : "cuidada"}.
        </p>
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/70">
        <div className="h-full rounded-full bg-forest transition-[width] duration-500" style={{ width: `${pet.healthScore}%` }} />
      </div>
      <div className="mt-5 flex items-center gap-2 border-t border-forest/10 pt-5 text-xs font-bold text-forest/70">
        <ShieldCheck size={16} />
        Vacinas e antiparasitários em dia
      </div>
    </section>
  );
}

function NextCare({ pet }: { pet: PetProfile }) {
  return (
    <section className="rounded-[30px] bg-[#f5e2d4] p-6 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#9a5a35]">Próximo cuidado</p>
          <h3 className="mt-2 font-display text-[28px] leading-tight">{pet.nextCare.title}</h3>
        </div>
        <div className="grid size-11 place-items-center rounded-2xl bg-white/60 text-[#9a5a35]">
          <Syringe size={21} />
        </div>
      </div>
      <div className="mt-7 flex items-center gap-3">
        <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#9a5a35] text-white">
          <span className="text-center text-[9px] font-bold uppercase leading-none">{pet.nextCare.month}<br/><b className="text-lg">{pet.nextCare.day}</b></span>
        </div>
        <div>
          <p className="text-sm font-extrabold">{pet.nextCare.countdown}</p>
          <p className="mt-0.5 text-xs text-ink/50">{pet.nextCare.detail}</p>
        </div>
      </div>
      <button className="mt-6 flex w-full items-center justify-between rounded-2xl bg-white/55 px-4 py-3 text-xs font-extrabold text-[#764324] transition hover:bg-white">
        Ver na agenda <ChevronRight size={15} />
      </button>
    </section>
  );
}

function Vaccines({
  vaccines,
  onAdd,
}: {
  vaccines: Vaccine[];
  onAdd: () => void;
}) {
  return (
    <section className="rounded-[30px] border border-forest/10 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest/45">Carteira de vacinação</p>
          <h3 className="mt-1 font-display text-2xl">Últimas vacinas</h3>
        </div>
        <button
          onClick={onAdd}
          className="flex shrink-0 items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-ink"
        >
          <Plus size={15} /> <span className="hidden sm:inline">Nova vacina</span>
        </button>
      </div>
      <div className="mt-5 divide-y divide-forest/10">
        {vaccines.map((vaccine) => (
          <div key={`${vaccine.name}-${vaccine.date}`} className="group flex items-center gap-3 py-4 first:pt-1">
            <div className={`grid size-10 shrink-0 place-items-center rounded-2xl ${
              vaccine.status === "Em dia" ? "bg-mint text-forest" : "bg-[#fff1dc] text-[#b67425]"
            }`}>
              {vaccine.status === "Em dia" ? <Check size={18} strokeWidth={2.7} /> : <Clock3 size={18} />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-extrabold">{vaccine.name}</p>
                <span className={`hidden rounded-full px-2 py-1 text-[9px] font-extrabold uppercase sm:inline ${
                  vaccine.status === "Em dia" ? "bg-mint text-forest" : "bg-[#fff1dc] text-[#a76314]"
                }`}>{vaccine.status}</span>
              </div>
              <p className="mt-1 truncate text-[11px] text-ink/45">{vaccine.clinic} • {vaccine.date}</p>
            </div>
            <div className="hidden text-right sm:block">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Próxima</p>
              <p className="mt-1 text-xs font-bold">{vaccine.next}</p>
            </div>
            <button aria-label={`Ver detalhes de ${vaccine.name}`} className="grid size-8 place-items-center rounded-full text-ink/30 transition group-hover:bg-canvas group-hover:text-forest">
              <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>
      <button className="mt-1 w-full rounded-2xl border border-forest/10 py-3 text-xs font-extrabold text-forest transition hover:bg-canvas">
        Ver carteira completa
      </button>
    </section>
  );
}

function History({ pet }: { pet: PetProfile }) {
  const historyIcons = {
    vaccine: Syringe,
    health: HeartPulse,
    shield: ShieldCheck,
  };

  return (
    <section className="rounded-[30px] border border-forest/10 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest/45">Histórico</p>
          <h3 className="mt-1 font-display text-2xl">Cuidados recentes</h3>
        </div>
        <button className="grid size-9 place-items-center rounded-full bg-canvas text-forest">
          <MoreHorizontal size={17} />
        </button>
      </div>
      <div className="relative mt-6 space-y-6 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-forest/10">
        {pet.history.map(({ icon, title, meta, color }) => {
          const Icon = historyIcons[icon];
          return (
          <div key={`${pet.id}-${title}`} className="relative flex items-center gap-3">
            <div className={`z-10 grid size-9 shrink-0 place-items-center rounded-xl ${color} text-forest ring-4 ring-white`}>
              <Icon size={15} />
            </div>
            <div>
              <p className="text-sm font-extrabold">{title}</p>
              <p className="mt-0.5 text-[11px] text-ink/45">{meta}</p>
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
}

function BottomNav() {
  const [active, setActive] = useState("Início");
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-[22px] border border-white/40 bg-forest/95 px-2 py-2 text-white shadow-2xl backdrop-blur lg:hidden">
      {nav.map(({ label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => setActive(label)}
          className={`flex min-w-[64px] flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[9px] font-bold transition ${
            active === label ? "bg-white/12 text-lime" : "text-white/55"
          }`}
        >
          <Icon size={18} />
          {label}
        </button>
      ))}
    </nav>
  );
}

function VaccineModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (vaccine: Vaccine) => void;
}) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSave({
      name: String(data.get("name") || "Nova vacina"),
      date: "28 jul 2026",
      next: "28 jul 2027",
      clinic: String(data.get("clinic") || "Clínica veterinária"),
      status: "Em dia",
    });
  };
  return (
    <div className="modal-backdrop fixed inset-0 z-50 grid place-items-end bg-ink/45 p-0 backdrop-blur-sm sm:place-items-center sm:p-4" onMouseDown={onClose}>
      <div className="modal-card w-full rounded-t-[30px] bg-warm p-6 shadow-2xl sm:max-w-md sm:rounded-[30px]" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-forest/45">Novo registro</p>
            <h3 className="mt-1 font-display text-3xl">Adicionar vacina</h3>
          </div>
          <button onClick={onClose} className="grid size-10 place-items-center rounded-full bg-canvas text-forest"><X size={18} /></button>
        </div>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-xs font-extrabold text-ink/60">
            Nome da vacina
            <input name="name" required placeholder="Ex.: V10" className="mt-2 h-12 w-full rounded-2xl border border-forest/10 bg-white px-4 text-sm font-semibold outline-none focus:border-forest focus:ring-2 focus:ring-lime" />
          </label>
          <label className="block text-xs font-extrabold text-ink/60">
            Clínica veterinária
            <input name="clinic" required placeholder="Onde foi aplicada?" className="mt-2 h-12 w-full rounded-2xl border border-forest/10 bg-white px-4 text-sm font-semibold outline-none focus:border-forest focus:ring-2 focus:ring-lime" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-extrabold text-ink/60">
              Data
              <input type="date" defaultValue="2026-07-28" className="mt-2 h-12 w-full rounded-2xl border border-forest/10 bg-white px-3 text-xs font-semibold outline-none" />
            </label>
            <label className="block text-xs font-extrabold text-ink/60">
              Retorno
              <input type="date" defaultValue="2027-07-28" className="mt-2 h-12 w-full rounded-2xl border border-forest/10 bg-white px-3 text-xs font-semibold outline-none" />
            </label>
          </div>
          <button type="submit" className="mt-2 flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-forest py-4 text-sm font-extrabold text-white transition hover:bg-ink">
            <Check size={18} /> Salvar na carteira
          </button>
        </form>
      </div>
    </div>
  );
}

function QrModal({ pet, onClose }: { pet: PetProfile; onClose: () => void }) {
  const qrCells = useMemo(() => Array.from({ length: 81 }, (_, i) => ((i * 7 + i * i + 3) % 5 < 2)), []);
  return (
    <div className="modal-backdrop fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="modal-card w-full max-w-sm overflow-hidden rounded-[32px] bg-white shadow-2xl" onMouseDown={(e) => e.stopPropagation()}>
        <div className="noise bg-forest p-6 text-white">
          <div className="flex items-center justify-between">
            <Brand />
            <button onClick={onClose} className="grid size-9 place-items-center rounded-full bg-white/10"><X size={17} /></button>
          </div>
          <div className="mt-7 flex items-center gap-4">
            <div className="relative size-16 overflow-hidden rounded-2xl">
              <Image src={pet.image} alt="" fill className="object-cover" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-lime">Cartão de saúde</p>
              <h3 className="font-display text-3xl">{pet.id}</h3>
              <p className="text-xs text-white/55">ID {pet.cardId}</p>
            </div>
          </div>
        </div>
        <div className="p-6 text-center">
          <div className="mx-auto grid size-40 grid-cols-9 gap-1 rounded-2xl border-[10px] border-white bg-white p-2 shadow-card ring-1 ring-forest/10">
            {qrCells.map((active, index) => (
              <span key={index} className={`rounded-[1px] ${active ? "bg-forest" : "bg-transparent"}`} />
            ))}
          </div>
          <p className="mt-5 text-sm font-extrabold">Compartilhe os dados com segurança</p>
          <p className="mx-auto mt-2 max-w-[260px] text-xs leading-relaxed text-ink/45">O acesso é temporário e mostra apenas as informações de saúde de {pet.id}.</p>
          <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-lime py-3.5 text-sm font-extrabold text-forest">
            <Download size={17} /> Salvar cartão
          </button>
        </div>
      </div>
    </div>
  );
}

function Notifications({ pet, onClose }: { pet: PetProfile; onClose: () => void }) {
  const notificationCare = pet.species === "dog" ? "gripe canina" : "vermífugo";
  const documentName = pet.species === "dog" ? "V10" : "V4 felina";

  return (
    <div className="modal-backdrop fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm" onMouseDown={onClose}>
      <aside className="modal-card absolute right-0 top-0 h-full w-full max-w-sm bg-warm p-6 shadow-2xl" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-forest/45">Central</p>
            <h3 className="mt-1 font-display text-3xl">Notificações</h3>
          </div>
          <button onClick={onClose} className="grid size-10 place-items-center rounded-full bg-canvas"><X size={18} /></button>
        </div>
        <div className="mt-7 space-y-3">
          {[
            ["Lembrete de cuidado", `O próximo cuidado de ${notificationCare} de ${pet.id} está chegando.`, "Agora"],
            ["Novo documento", `O comprovante da ${documentName} foi adicionado à carteira.`, "2h"],
            ["Tudo em dia!", `O antipulgas de ${pet.id} está protegido até 14 de agosto.`, "Ontem"],
          ].map(([title, text, time], index) => (
            <div key={title} className={`rounded-3xl border p-4 ${index === 0 ? "border-lime bg-[#f3f8d9]" : "border-forest/10 bg-white"}`}>
              <div className="flex items-start gap-3">
                <div className={`grid size-10 shrink-0 place-items-center rounded-2xl ${index === 0 ? "bg-lime" : "bg-mint"} text-forest`}>
                  {index === 0 ? <Bell size={17} /> : <PawPrint size={17} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-extrabold">{title}</p>
                    <span className="text-[10px] text-ink/35">{time}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink/50">{text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-6 w-full rounded-2xl border border-forest/10 py-3 text-xs font-extrabold text-forest">Marcar todas como lidas</button>
      </aside>
    </div>
  );
}

export function WePetDashboard() {
  const [activePetId, setActivePetId] = useState<PetId>("Bento");
  const [vaccinesByPet, setVaccinesByPet] = useState<Record<PetId, Vaccine[]>>({
    Bento: pets.Bento.vaccines,
    Nina: pets.Nina.vaccines,
  });
  const [modal, setModal] = useState<"vaccine" | "qr" | "notifications" | null>(null);
  const [toast, setToast] = useState(false);
  const activePet = pets[activePetId];

  const addVaccine = (vaccine: Vaccine) => {
    setVaccinesByPet((current) => ({
      ...current,
      [activePetId]: [vaccine, ...current[activePetId]],
    }));
    setModal(null);
    setToast(true);
    window.setTimeout(() => setToast(false), 2800);
  };

  return (
    <div className="min-h-screen">
      <SideNav />
      <main className="px-4 pb-28 pt-5 sm:px-6 lg:ml-[248px] lg:px-9 lg:pb-12 lg:pt-8 xl:px-12">
        <div className="mx-auto max-w-[1280px]">
          <Topbar petName={activePetId} onNotifications={() => setModal("notifications")} />
          <PetSwitcher activePet={activePetId} onSelect={setActivePetId} />
          <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.75fr)]">
            <PetCard pet={activePet} onQr={() => setModal("qr")} />
            <HealthScore pet={activePet} />
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,.7fr)]">
            <Vaccines vaccines={vaccinesByPet[activePetId]} onAdd={() => setModal("vaccine")} />
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1">
              <NextCare pet={activePet} />
              <History pet={activePet} />
            </div>
          </div>
        </div>
      </main>
      <BottomNav />

      {modal === "vaccine" && <VaccineModal onClose={() => setModal(null)} onSave={addVaccine} />}
      {modal === "qr" && <QrModal pet={activePet} onClose={() => setModal(null)} />}
      {modal === "notifications" && <Notifications pet={activePet} onClose={() => setModal(null)} />}

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-xs font-extrabold text-white shadow-2xl lg:bottom-8">
          <span className="grid size-5 place-items-center rounded-full bg-lime text-forest"><Check size={13} /></span>
          Vacina adicionada com sucesso
        </div>
      )}
    </div>
  );
}
